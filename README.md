# NexusGate — Self-Hosted AI API Gateway & Smart Router

NexusGate is an original, self-hosted AI API Gateway and intelligent multi-provider router built from scratch with **Python (FastAPI)**, **Async SQLAlchemy**, **httpx**, and a zero-build **Tailwind + Alpine.js** Admin Console.

It exposes unified OpenAI (`/v1/chat/completions`, `/v1/models`) and Anthropic (`/v1/messages`) endpoints so coding agents like **Claude Code**, **OpenClaw**, **Cline**, **Roo Code**, and **Cursor** can transparently use pooled free and paid API keys across **Google Gemini**, **Groq**, **OpenRouter**, **Cerebras**, **SambaNova**, **NVIDIA NIM**, **Mistral**, **Anthropic**, and **Local Ollama**.

---

## Project Structure

```text
.
├── main.py                  # FastAPI server, auth, /v1/* gateway endpoints, /health, Admin API
├── database.py              # Hybrid async SQLAlchemy engine (local SQLite & Cloud Run PostgreSQL)
├── models.py                # ORM models & Pydantic v2 validation schemas
├── router_engine.py         # Key rotation, 429 cooldowns, token estimation, context routing & fallback
├── schema_sanitizer.py      # JSON Schema cleaner for strict tool-calling APIs (Gemini)
├── anthropic_adapter.py     # Bidirectional /v1/messages <-> OpenAI translator (text, tools, SSE)
├── templates/
│   └── index.html           # Dark-mode Single-Page Admin Console (Tailwind CDN + Alpine.js)
├── requirements.txt         # Pinned Python dependencies
├── Dockerfile               # Slim non-root container binding 0.0.0.0:${PORT:-8080}
├── .env.example             # Environment variable template
├── .gitignore
└── README.md
```

---

## 1. Run Locally (Python 3.11+)

```bash
# 1. Create and activate a virtual environment
python3 -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Configure environment variables
cp .env.example .env
# Edit .env and set ADMIN_PASSWORD (leave DATABASE_URL blank to use local gateway.db SQLite)

# 4. Start the gateway server
uvicorn main:app --host 0.0.0.0 --port 8080 --reload
```

Open the Admin Dashboard at **http://localhost:8080/**.

---

## 2. Run Locally with Docker

```bash
docker build -t nexusgate .
docker run -d \
  --name nexusgate \
  -p 8080:8080 \
  -e ADMIN_PASSWORD="your-strong-password" \
  -v $(pwd)/data:/app/data \
  -e DATABASE_URL="sqlite+aiosqlite:////app/data/gateway.db" \
  nexusgate
```

---

## 3. Deploy to Google Cloud Run (Direct Source Deploy — No GitHub Required)

Because Cloud Run instances are stateless, connect a managed serverless PostgreSQL database (such as **Neon**, **Supabase**, or **Cloud SQL**) via `DATABASE_URL`.

```bash
# Authenticate and select your GCP project
gcloud auth login
gcloud config set project YOUR_GCP_PROJECT_ID

# Deploy directly from the local directory using Cloud Build + Dockerfile
gcloud run deploy nexusgate \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --min-instances 0 \
  --max-instances 5 \
  --memory 512Mi \
  --set-env-vars "ADMIN_PASSWORD=your-strong-admin-password,DATABASE_URL=postgresql+asyncpg://USER:PASSWORD@HOST/DBNAME?sslmode=require"
```

Once deployed, Cloud Run prints your HTTPS service URL (e.g. `https://nexusgate-xxxxx-uc.a.run.app`).
Verify health at `https://YOUR_SERVICE_URL/health`.

---

## 4. Configuring Coding Agents

First, open the Admin Console (`/`):
1. **Providers & Key Pool:** Add **Groq** (`https://api.groq.com/openai/v1`) and/or **Google Gemini Native** (`https://generativelanguage.googleapis.com/v1beta`, protocol `gemini`, `Sanitize Tool Schema` checked). Add one or more API keys to each provider's pool.
2. **Model Aliases & Routing:** Create an alias such as `agent-smart`:
   - Set **Primary Max Context Threshold** to `6500` (ideal for Groq free tier limits).
   - Enable **Safe Context Trimming**.
   - Route `P1`: **Groq** -> `llama-3.3-70b-versatile`
   - Route `P2`: **Google Gemini (Native)** -> `gemini-2.5-flash` (set route max context to `1000000`)
3. **My Agent API Keys:** Generate a client key (`sk-agent-...`).

### Claude Code (`ANTHROPIC_BASE_URL`)
```bash
export ANTHROPIC_BASE_URL="https://YOUR_GATEWAY_URL"
export ANTHROPIC_AUTH_TOKEN="sk-agent-YOUR_GENERATED_KEY"
export ANTHROPIC_MODEL="agent-smart"
claude
```
*(Tip: Create an alias named `claude-sonnet-4-5` or set `ANTHROPIC_MODEL="agent-smart"` so Claude Code's requests route seamlessly through `/v1/messages`.)*

### OpenClaw / Cline / Roo Code / Cursor (OpenAI-Compatible)
- **API Provider:** `OpenAI Compatible`
- **Base URL:** `https://YOUR_GATEWAY_URL/v1`
- **API Key:** `sk-agent-YOUR_GENERATED_KEY`
- **Model ID:** `agent-smart`
