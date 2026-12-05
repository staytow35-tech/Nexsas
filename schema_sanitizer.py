"""
JSON Schema Sanitizer for strict tool-calling APIs (Google Gemini, Vertex, etc.).

Transforms standard JSON Schema / Pydantic / Zod tool parameter definitions
into clean subsets accepted by strict OpenAI-compatible and Gemini Native endpoints
without raising HTTP 400 Bad Request errors.
"""

from __future__ import annotations

import copy
from typing import Any


UNSUPPORTED_KEYWORDS = {
    "$schema",
    "$id",
    "$comment",
    "$vocabulary",
    "$dynamicRef",
    "$dynamicAnchor",
    "$defs",
    "definitions",
    "additionalProperties",
    "unevaluatedProperties",
    "unevaluatedItems",
    "patternProperties",
    "dependentRequired",
    "dependentSchemas",
    "dependencies",
    "propertyNames",
    "strict",
    "examples",
    "readOnly",
    "writeOnly",
    "deprecated",
    "contentMediaType",
    "contentEncoding",
    "if",
    "then",
    "else",
    "not",
    "allOf",
    "exclusiveMinimum",
    "exclusiveMaximum",
    "multipleOf",
    "minProperties",
    "maxProperties",
    "minContains",
    "maxContains",
    "uniqueItems",
}

GEMINI_SUPPORTED_STRING_FORMATS = {"enum", "date-time"}


def _resolve_ref(ref: str, defs: dict[str, Any]) -> dict[str, Any] | None:
    if not isinstance(ref, str) or not ref.startswith("#/"):
        return None
    parts = ref[2:].split("/")
    if len(parts) >= 2 and parts[0] in {"$defs", "definitions"}:
        target = defs.get(parts[1])
        if isinstance(target, dict):
            return copy.deepcopy(target)
    return None


def _collapse_nullable_union(branches: list[Any]) -> tuple[dict[str, Any] | None, bool]:
    """Collapse anyOf/oneOf containing null into a single primary schema + nullable flag."""
    non_null: list[dict[str, Any]] = []
    has_null = False
    for branch in branches:
        if not isinstance(branch, dict):
            continue
        if branch.get("type") == "null":
            has_null = True
        else:
            non_null.append(branch)

    if not non_null:
        return {"type": "string"}, True
    if len(non_null) == 1:
        return copy.deepcopy(non_null[0]), has_null

    # Multiple non-null branches: merge descriptions/enums or select first rich branch
    best = copy.deepcopy(non_null[0])
    for candidate in non_null[1:]:
        if candidate.get("type") == "object" and "properties" in candidate:
            best = copy.deepcopy(candidate)
            break
    return best, has_null


def _infer_type_from_value(value: Any) -> str:
    if isinstance(value, bool):
        return "boolean"
    if isinstance(value, int):
        return "integer"
    if isinstance(value, float):
        return "number"
    if isinstance(value, list):
        return "array"
    if isinstance(value, dict):
        return "object"
    return "string"


def _sanitize_node(
    node: Any,
    defs: dict[str, Any],
    *,
    gemini_native: bool = False,
    seen_refs: set[str] | None = None,
) -> dict[str, Any]:
    if not isinstance(node, dict):
        return {"type": "string"}

    seen = set(seen_refs) if seen_refs else set()
    working = copy.deepcopy(node)

    # 1. Resolve $ref pointers inline (preventing infinite recursion)
    if "$ref" in working:
        ref = working.pop("$ref")
        if isinstance(ref, str) and ref not in seen:
            resolved = _resolve_ref(ref, defs)
            if resolved:
                seen.add(ref)
                # Preserve sibling description if present
                sibling_desc = working.get("description")
                working = {**resolved, **working}
                if sibling_desc:
                    working["description"] = sibling_desc

    # 2. Merge allOf if present before stripping
    if isinstance(working.get("allOf"), list):
        merged_props: dict[str, Any] = {}
        merged_req: list[str] = []
        for sub in working["allOf"]:
            if isinstance(sub, dict):
                resolved_sub = _sanitize_node(sub, defs, gemini_native=gemini_native, seen_refs=seen)
                if isinstance(resolved_sub.get("properties"), dict):
                    merged_props.update(resolved_sub["properties"])
                if isinstance(resolved_sub.get("required"), list):
                    merged_req.extend(resolved_sub["required"])
                for k in ("type", "description"):
                    if k in resolved_sub and k not in working:
                        working[k] = resolved_sub[k]
        if merged_props:
            working.setdefault("type", "object")
            existing_props = working.get("properties") if isinstance(working.get("properties"), dict) else {}
            working["properties"] = {**merged_props, **existing_props}
        if merged_req:
            existing_req = working.get("required") if isinstance(working.get("required"), list) else []
            working["required"] = list(dict.fromkeys([*existing_req, *merged_req]))

    # 3. Collapse anyOf / oneOf
    nullable_flag = False
    for union_key in ("anyOf", "oneOf"):
        if isinstance(working.get(union_key), list):
            collapsed, has_null = _collapse_nullable_union(working.pop(union_key))
            if has_null:
                nullable_flag = True
            if collapsed:
                desc = working.get("description")
                working = {**collapsed, **working}
                if desc:
                    working["description"] = desc

    # 4. Handle `const` -> single-element `enum`
    if "const" in working:
        const_val = working.pop("const")
        if const_val is not None:
            working["enum"] = [const_val]
            working.setdefault("type", _infer_type_from_value(const_val))

    # 5. Normalize `type` arrays (e.g. ["string", "null"])
    raw_type = working.get("type")
    if isinstance(raw_type, list):
        non_null_types = [t for t in raw_type if t != "null"]
        if "null" in raw_type:
            nullable_flag = True
        working["type"] = non_null_types[0] if non_null_types else "string"

    # 6. Preserve `default` hint in description, then strip `default` for strict APIs
    if "default" in working:
        default_val = working.pop("default")
        if default_val is not None and not isinstance(default_val, (dict, list)):
            desc = str(working.get("description") or "").strip()
            hint = f"(default: {default_val})"
            if hint not in desc:
                working["description"] = f"{desc} {hint}".strip()

    # 7. Strip unsupported keywords
    for bad_key in UNSUPPORTED_KEYWORDS:
        working.pop(bad_key, None)

    # 8. Infer missing type when properties/items/enum are present
    if "type" not in working:
        if "properties" in working:
            working["type"] = "object"
        elif "items" in working:
            working["type"] = "array"
        elif isinstance(working.get("enum"), list) and working["enum"]:
            working["type"] = _infer_type_from_value(working["enum"][0])
        else:
            working["type"] = "string"

    # 9. String format & enum normalization
    if working.get("type") == "string":
        fmt = working.get("format")
        if fmt and fmt not in GEMINI_SUPPORTED_STRING_FORMATS:
            working.pop("format", None)
    else:
        working.pop("format", None)

    if isinstance(working.get("enum"), list):
        # Gemini expects enum items to be strings when type is string
        if working.get("type") == "string":
            working["enum"] = [str(x) for x in working["enum"] if x is not None]
        if not working["enum"]:
            working.pop("enum", None)

    # 10. Recursively sanitize object properties
    if working.get("type") == "object":
        raw_props = working.get("properties")
        if isinstance(raw_props, dict) and raw_props:
            sanitized_props: dict[str, Any] = {}
            for prop_name, prop_schema in raw_props.items():
                sanitized_props[prop_name] = _sanitize_node(
                    prop_schema,
                    defs,
                    gemini_native=gemini_native,
                    seen_refs=seen,
                )
            working["properties"] = sanitized_props
            if isinstance(working.get("required"), list):
                valid_req = [
                    req for req in working["required"] if req in sanitized_props
                ]
                if valid_req:
                    working["required"] = valid_req
                else:
                    working.pop("required", None)
        else:
            # Strict Gemini API rejects empty `properties: {}` on OBJECT types
            working.pop("properties", None)
            working.pop("required", None)
            if gemini_native:
                # Nested empty objects are converted to generic string or omitted at top level
                working["type"] = "string"

    # 11. Recursively sanitize array items
    if working.get("type") == "array":
        raw_items = working.get("items")
        if isinstance(raw_items, list):
            raw_items = raw_items[0] if raw_items else {"type": "string"}
        if isinstance(raw_items, dict):
            working["items"] = _sanitize_node(
                raw_items,
                defs,
                gemini_native=gemini_native,
                seen_refs=seen,
            )
        else:
            working["items"] = {"type": "string"}

    # 12. Apply nullable flag cleanly
    if nullable_flag:
        if gemini_native:
            working["nullable"] = True
    else:
        working.pop("nullable", None)

    # 13. Gemini Native rejects title / minLength / maxLength / pattern / minItems / maxItems
    if gemini_native:
        for extra_strip in (
            "title",
            "minLength",
            "maxLength",
            "pattern",
            "minimum",
            "maximum",
            "minItems",
            "maxItems",
        ):
            working.pop(extra_strip, None)

    return working


def sanitize_json_schema(
    schema: dict[str, Any] | None, *, gemini_native: bool = False
) -> dict[str, Any] | None:
    """
    Sanitize a JSON Schema object for strict tool-calling APIs.
    Returns None if top-level schema represents an empty parameter object for Gemini Native.
    """
    if not schema or not isinstance(schema, dict):
        return None if gemini_native else {"type": "object", "properties": {}}

    defs: dict[str, Any] = {}
    for def_key in ("$defs", "definitions"):
        if isinstance(schema.get(def_key), dict):
            defs.update(schema[def_key])

    # Top-level zero-arg tool handling
    if (
        schema.get("type") == "object"
        and not schema.get("properties")
        and not schema.get("allOf")
        and not schema.get("$ref")
    ):
        if gemini_native:
            return None
        return {"type": "object", "properties": {}}

    cleaned = _sanitize_node(schema, defs, gemini_native=gemini_native)
    if cleaned.get("type") != "object":
        cleaned = {"type": "object", "properties": {}}

    if gemini_native and not cleaned.get("properties"):
        return None
    return cleaned


def sanitize_openai_tools(
    tools: list[dict[str, Any]] | None, *, gemini_native: bool = False
) -> list[dict[str, Any]] | None:
    """Sanitize all tool parameter schemas inside an OpenAI `tools` payload."""
    if not tools:
        return tools

    sanitized_tools: list[dict[str, Any]] = []
    for tool in tools:
        if not isinstance(tool, dict):
            continue
        tool_copy = copy.deepcopy(tool)
        if tool_copy.get("type") == "function" and isinstance(
            tool_copy.get("function"), dict
        ):
            fn = tool_copy["function"]
            fn.pop("strict", None)
            params = fn.get("parameters")
            cleaned_params = sanitize_json_schema(params, gemini_native=gemini_native)
            if cleaned_params is None:
                fn.pop("parameters", None)
            else:
                fn["parameters"] = cleaned_params
        sanitized_tools.append(tool_copy)
    return sanitized_tools
