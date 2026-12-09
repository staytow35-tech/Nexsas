// Auto-generated from official & community plugins catalog (727 skills/plugins)
export interface MarketplaceSkillItem {
  id: string;
  name: string;
  description: string;
  instructions: string;
  enabled: boolean;
}

export interface MarketplaceDirectoryEntry {
  key: string;
  kind: "skill";
  name: string;
  vendor: string;
  description: string;
  brandId: string;
  instantAttach: boolean;
  skillTemplate: MarketplaceSkillItem;
}

export const MARKETPLACE_PLUGINS: MarketplaceDirectoryEntry[] = [
  {
    "key": "mp-superpowers",
    "kind": "skill",
    "name": "Superpowers",
    "vendor": "Hook & skills · obra/superpowers",
    "description": "Core skills library for Claude Code: TDD, debugging, collaboration patterns, and proven techniques",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-superpowers",
      "name": "Superpowers",
      "description": "Core skills library for Claude Code: TDD, debugging, collaboration patterns, and proven techniques",
      "instructions": "Apply the \"Superpowers\" plugin skill (obra/superpowers · Hook & skills): Core skills library for Claude Code: TDD, debugging, collaboration patterns, and proven techniques",
      "enabled": true
    }
  },
  {
    "key": "mp-frontend-design",
    "kind": "skill",
    "name": "frontend-design",
    "vendor": "Skill · anthropics/claude-plugins-official",
    "description": "Frontend design skill for UI/UX implementation",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-frontend-design",
      "name": "frontend-design",
      "description": "Frontend design skill for UI/UX implementation",
      "instructions": "Apply the \"frontend-design\" plugin skill (anthropics/claude-plugins-official · Skill): Frontend design skill for UI/UX implementation",
      "enabled": true
    }
  },
  {
    "key": "mp-design",
    "kind": "skill",
    "name": "Design",
    "vendor": "Connectors & skills · anthropics/knowledge-work-plugins",
    "description": "Accelerate design workflows — critique, design system management, UX writing, accessibility audits, research synthesis, and dev handoff. From exploration to pixel-perfect specs.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-design",
      "name": "Design",
      "description": "Accelerate design workflows — critique, design system management, UX writing, accessibility audits, research synthesis, and dev handoff. From exploration to pixel-perfect specs.",
      "instructions": "Apply the \"Design\" plugin skill (anthropics/knowledge-work-plugins · Connectors & skills): Accelerate design workflows — critique, design system management, UX writing, accessibility audits, research synthesis, and dev handoff. From exploration to pixel-perfect specs.",
      "enabled": true
    }
  },
  {
    "key": "mp-marketing",
    "kind": "skill",
    "name": "Marketing",
    "vendor": "Connectors & skills · anthropics/knowledge-work-plugins",
    "description": "Create content, plan campaigns, and analyze performance across marketing channels. Maintain brand voice consistency, track competitors, and report on what's working.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-marketing",
      "name": "Marketing",
      "description": "Create content, plan campaigns, and analyze performance across marketing channels. Maintain brand voice consistency, track competitors, and report on what's working.",
      "instructions": "Apply the \"Marketing\" plugin skill (anthropics/knowledge-work-plugins · Connectors & skills): Create content, plan campaigns, and analyze performance across marketing channels. Maintain brand voice consistency, track competitors, and report on what's working.",
      "enabled": true
    }
  },
  {
    "key": "mp-engineering",
    "kind": "skill",
    "name": "Engineering",
    "vendor": "Connectors & skills · anthropics/knowledge-work-plugins",
    "description": "Streamline engineering workflows — standups, code review, architecture decisions, incident response, and technical documentation. Works with your existing tools or standalone.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-engineering",
      "name": "Engineering",
      "description": "Streamline engineering workflows — standups, code review, architecture decisions, incident response, and technical documentation. Works with your existing tools or standalone.",
      "instructions": "Apply the \"Engineering\" plugin skill (anthropics/knowledge-work-plugins · Connectors & skills): Streamline engineering workflows — standups, code review, architecture decisions, incident response, and technical documentation. Works with your existing tools or standalone.",
      "enabled": true
    }
  },
  {
    "key": "mp-vercel",
    "kind": "skill",
    "name": "Vercel",
    "vendor": "Skill · blader/humanizer",
    "description": "Build and deploy web apps and agents Hooks, agents, commands, connector & skills vercel/vercel-plugin Humanizer Community Rewrite AI-sounding text so it reads like the writer without changing what it says.",
    "brandId": "vercel",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-vercel",
      "name": "Vercel",
      "description": "Build and deploy web apps and agents Hooks, agents, commands, connector & skills vercel/vercel-plugin Humanizer Community Rewrite AI-sounding text so it reads like the writer without changing what it says.",
      "instructions": "Apply the \"Vercel\" plugin skill (blader/humanizer · Skill): Build and deploy web apps and agents Hooks, agents, commands, connector & skills vercel/vercel-plugin Humanizer Community Rewrite AI-sounding text so it reads like the writer without changing what it says.",
      "enabled": true
    }
  },
  {
    "key": "mp-remotion",
    "kind": "skill",
    "name": "Remotion",
    "vendor": "Community · Skills · remotion-dev/claude-code-plugin",
    "description": "Remotion video creation skills — best practices, animations, audio, captions, 3D, and more for building programmatic videos with React.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-remotion",
      "name": "Remotion",
      "description": "Remotion video creation skills — best practices, animations, audio, captions, 3D, and more for building programmatic videos with React.",
      "instructions": "Apply the \"Remotion\" plugin skill (remotion-dev/claude-code-plugin · Skills): Remotion video creation skills — best practices, animations, audio, captions, 3D, and more for building programmatic videos with React.",
      "enabled": true
    }
  },
  {
    "key": "mp-social-media-skills",
    "kind": "skill",
    "name": "Social Media Skills",
    "vendor": "Community · Skills · social-media-skills/skills",
    "description": "106 social media skills for AI agents — strategy, writing, video, design, platform growth, publishing, and analytics.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-social-media-skills",
      "name": "Social Media Skills",
      "description": "106 social media skills for AI agents — strategy, writing, video, design, platform growth, publishing, and analytics.",
      "instructions": "Apply the \"Social Media Skills\" plugin skill (social-media-skills/skills · Skills): 106 social media skills for AI agents — strategy, writing, video, design, platform growth, publishing, and analytics.",
      "enabled": true
    }
  },
  {
    "key": "mp-telegram",
    "kind": "skill",
    "name": "telegram",
    "vendor": "Local MCP server & skills · anthropics/claude-plugins-official",
    "description": "Telegram channel for Claude Code — messaging bridge with built-in access control. Manage pairing, allowlists, and policy via /telegram:access.",
    "brandId": "telegram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-telegram",
      "name": "telegram",
      "description": "Telegram channel for Claude Code — messaging bridge with built-in access control. Manage pairing, allowlists, and policy via /telegram:access.",
      "instructions": "Apply the \"telegram\" plugin skill (anthropics/claude-plugins-official · Local MCP server & skills): Telegram channel for Claude Code — messaging bridge with built-in access control. Manage pairing, allowlists, and policy via /telegram:access.",
      "enabled": true
    }
  },
  {
    "key": "mp-slack",
    "kind": "skill",
    "name": "slack",
    "vendor": "Commands, connector & skills · slackapi/slack-mcp-plugin",
    "description": "Slack AI tools for users and developers: interact with your workspace via the Slack MCP server and use skills to develop Slack apps.",
    "brandId": "slack",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-slack",
      "name": "slack",
      "description": "Slack AI tools for users and developers: interact with your workspace via the Slack MCP server and use skills to develop Slack apps.",
      "instructions": "Apply the \"slack\" plugin skill (slackapi/slack-mcp-plugin · Commands, connector & skills): Slack AI tools for users and developers: interact with your workspace via the Slack MCP server and use skills to develop Slack apps.",
      "enabled": true
    }
  },
  {
    "key": "mp-canva",
    "kind": "skill",
    "name": "Canva",
    "vendor": "Connector & skills · canva-sdks/canva-skills",
    "description": "Create, edit, review, resize, and brand-check Canva designs with the Canva MCP server.",
    "brandId": "canva",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-canva",
      "name": "Canva",
      "description": "Create, edit, review, resize, and brand-check Canva designs with the Canva MCP server.",
      "instructions": "Apply the \"Canva\" plugin skill (canva-sdks/canva-skills · Connector & skills): Create, edit, review, resize, and brand-check Canva designs with the Canva MCP server.",
      "enabled": true
    }
  },
  {
    "key": "mp-product-management",
    "kind": "skill",
    "name": "Product Management",
    "vendor": "Command, connectors & skills · anthropics/knowledge-work-plugins",
    "description": "Write feature specs, plan roadmaps, and synthesize user research faster. Keep stakeholders updated and stay ahead of the competitive landscape.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-product-management",
      "name": "Product Management",
      "description": "Write feature specs, plan roadmaps, and synthesize user research faster. Keep stakeholders updated and stay ahead of the competitive landscape.",
      "instructions": "Apply the \"Product Management\" plugin skill (anthropics/knowledge-work-plugins · Command, connectors & skills): Write feature specs, plan roadmaps, and synthesize user research faster. Keep stakeholders updated and stay ahead of the competitive landscape.",
      "enabled": true
    }
  },
  {
    "key": "mp-productivity",
    "kind": "skill",
    "name": "Productivity",
    "vendor": "Connectors & skills · anthropics/knowledge-work-plugins",
    "description": "Manage tasks, plan your day, and build up memory of important context about your work. Syncs with your calendar, email, and chat to keep everything organized and on track.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-productivity",
      "name": "Productivity",
      "description": "Manage tasks, plan your day, and build up memory of important context about your work. Syncs with your calendar, email, and chat to keep everything organized and on track.",
      "instructions": "Apply the \"Productivity\" plugin skill (anthropics/knowledge-work-plugins · Connectors & skills): Manage tasks, plan your day, and build up memory of important context about your work. Syncs with your calendar, email, and chat to keep everything organized and on track.",
      "enabled": true
    }
  },
  {
    "key": "mp-legal",
    "kind": "skill",
    "name": "Legal",
    "vendor": "Connectors & skills · anthropics/knowledge-work-plugins",
    "description": "Speed up contract review, NDA triage, and compliance workflows for in-house legal teams. Draft legal briefs, organize precedent research, and manage institutional knowledge.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-legal",
      "name": "Legal",
      "description": "Speed up contract review, NDA triage, and compliance workflows for in-house legal teams. Draft legal briefs, organize precedent research, and manage institutional knowledge.",
      "instructions": "Apply the \"Legal\" plugin skill (anthropics/knowledge-work-plugins · Connectors & skills): Speed up contract review, NDA triage, and compliance workflows for in-house legal teams. Draft legal briefs, organize precedent research, and manage institutional knowledge.",
      "enabled": true
    }
  },
  {
    "key": "mp-adobe",
    "kind": "skill",
    "name": "Adobe",
    "vendor": "Connector & skills · adobe/skills",
    "description": "Brings together Adobe Creative Cloud tools for images, vectors, design, and video. Edit multiple assets at once, adapt for different platforms, and complete multi-step creative workflows for polished results.",
    "brandId": "adobe",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-adobe",
      "name": "Adobe",
      "description": "Brings together Adobe Creative Cloud tools for images, vectors, design, and video. Edit multiple assets at once, adapt for different platforms, and complete multi-step creative workflows for polished results.",
      "instructions": "Apply the \"Adobe\" plugin skill (adobe/skills · Connector & skills): Brings together Adobe Creative Cloud tools for images, vectors, design, and video. Edit multiple assets at once, adapt for different platforms, and complete multi-step creative workflows for polished results.",
      "enabled": true
    }
  },
  {
    "key": "mp-unity",
    "kind": "skill",
    "name": "Unity",
    "vendor": "Skill · unity-technologies/unity-agent-plugin",
    "description": "Unity's official plugin for Claude Code, with curated skills for game development, monetization, and performance optimization.",
    "brandId": "unity",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-unity",
      "name": "Unity",
      "description": "Unity's official plugin for Claude Code, with curated skills for game development, monetization, and performance optimization.",
      "instructions": "Apply the \"Unity\" plugin skill (unity-technologies/unity-agent-plugin · Skill): Unity's official plugin for Claude Code, with curated skills for game development, monetization, and performance optimization.",
      "enabled": true
    }
  },
  {
    "key": "mp-atlassian-mcp",
    "kind": "skill",
    "name": "Atlassian MCP",
    "vendor": "Connector & skills · atlassian/atlassian-mcp-server",
    "description": "Connect to Atlassian products including Jira and Confluence. Search and create issues, access documentation, manage sprints, and integrate your development workflow with Atlassian's collaboration tools.",
    "brandId": "atlassian",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-atlassian-mcp",
      "name": "Atlassian MCP",
      "description": "Connect to Atlassian products including Jira and Confluence. Search and create issues, access documentation, manage sprints, and integrate your development workflow with Atlassian's collaboration tools.",
      "instructions": "Apply the \"Atlassian MCP\" plugin skill (atlassian/atlassian-mcp-server · Connector & skills): Connect to Atlassian products including Jira and Confluence. Search and create issues, access documentation, manage sprints, and integrate your development workflow with Atlassian's collaboration tools.",
      "enabled": true
    }
  },
  {
    "key": "mp-sales",
    "kind": "skill",
    "name": "Sales",
    "vendor": "Connectors & skills · anthropics/knowledge-work-plugins",
    "description": "Prep calls, summarize and follow up, research accounts, review deals and pipeline, and write the forecast, using the CRM, email, calendar and chat tools your team already uses, or uploaded files. Updates records, drafts or sends email, posts to chat and books meetings when you ask.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-sales",
      "name": "Sales",
      "description": "Prep calls, summarize and follow up, research accounts, review deals and pipeline, and write the forecast, using the CRM, email, calendar and chat tools your team already uses, or uploaded files. Updates records, drafts or sends email, post",
      "instructions": "Apply the \"Sales\" plugin skill (anthropics/knowledge-work-plugins · Connectors & skills): Prep calls, summarize and follow up, research accounts, review deals and pipeline, and write the forecast, using the CRM, email, calendar and chat tools your team already uses, or uploaded files. Updates records, drafts or sends email, posts to chat and books meetings when you ask.",
      "enabled": true
    }
  },
  {
    "key": "mp-watch-video",
    "kind": "skill",
    "name": "watch-video",
    "vendor": "Community · Skill · marcinsufa/claude-watch-video",
    "description": "Make Claude watch any video. Local file, public URL (yt-dlp), or Jira attachment (fully automated). Extracts keyframes with ffmpeg, transcribes with local faster-whisper or hosted Groq/OpenAI Whisper, and produces a paste-ready evidence-bundle Markdown report.",
    "brandId": "atlassian",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-watch-video",
      "name": "watch-video",
      "description": "Make Claude watch any video. Local file, public URL (yt-dlp), or Jira attachment (fully automated). Extracts keyframes with ffmpeg, transcribes with local faster-whisper or hosted Groq/OpenAI Whisper, and produces a paste-ready evidence-bun",
      "instructions": "Apply the \"watch-video\" plugin skill (marcinsufa/claude-watch-video · Skill): Make Claude watch any video. Local file, public URL (yt-dlp), or Jira attachment (fully automated). Extracts keyframes with ffmpeg, transcribes with local faster-whisper or hosted Groq/OpenAI Whisper, and produces a paste-ready evidence-bundle Markdown report.",
      "enabled": true
    }
  },
  {
    "key": "mp-skill-creator",
    "kind": "skill",
    "name": "skill-creator",
    "vendor": "Skill · anthropics/claude-plugins-official",
    "description": "Create new skills, improve existing skills, and measure skill performance. Use when users want to create a skill from scratch, update or optimize an existing skill, run evals to test a skill, or benchmark skill performance with variance analysis.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-skill-creator",
      "name": "skill-creator",
      "description": "Create new skills, improve existing skills, and measure skill performance. Use when users want to create a skill from scratch, update or optimize an existing skill, run evals to test a skill, or benchmark skill performance with variance ana",
      "instructions": "Apply the \"skill-creator\" plugin skill (anthropics/claude-plugins-official · Skill): Create new skills, improve existing skills, and measure skill performance. Use when users want to create a skill from scratch, update or optimize an existing skill, run evals to test a skill, or benchmark skill performance with variance analysis.",
      "enabled": true
    }
  },
  {
    "key": "mp-desktop-commander",
    "kind": "skill",
    "name": "Desktop Commander",
    "vendor": "Local MCP server & skills · wonderwhy-er/desktopcommandermcp",
    "description": "MCP server for terminal commands, process management, and file operations across text, code, PDF, DOCX, Excel, images, and structured data.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-desktop-commander",
      "name": "Desktop Commander",
      "description": "MCP server for terminal commands, process management, and file operations across text, code, PDF, DOCX, Excel, images, and structured data.",
      "instructions": "Apply the \"Desktop Commander\" plugin skill (wonderwhy-er/desktopcommandermcp · Local MCP server & skills): MCP server for terminal commands, process management, and file operations across text, code, PDF, DOCX, Excel, images, and structured data.",
      "enabled": true
    }
  },
  {
    "key": "mp-supabase",
    "kind": "skill",
    "name": "supabase",
    "vendor": "Connector & skills · supabase-community/supabase-plugin",
    "description": "Official Supabase plugin for Claude Code with bundled Supabase skills and MCP access for project management, database work, auth, storage, and Postgres best practices.",
    "brandId": "supabase",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-supabase",
      "name": "supabase",
      "description": "Official Supabase plugin for Claude Code with bundled Supabase skills and MCP access for project management, database work, auth, storage, and Postgres best practices.",
      "instructions": "Apply the \"supabase\" plugin skill (supabase-community/supabase-plugin · Connector & skills): Official Supabase plugin for Claude Code with bundled Supabase skills and MCP access for project management, database work, auth, storage, and Postgres best practices.",
      "enabled": true
    }
  },
  {
    "key": "mp-image-generation",
    "kind": "skill",
    "name": "image-generation",
    "vendor": "Community · Skill · ahmedraza28/image-generation-skill",
    "description": "Model-agnostic prompting guide for modern text-to-image models. Distilled from public guides for Imagen, Gemini Image, GPT Image, DALL-E, Stable Diffusion, Flux, Ideogram, Leonardo, and Midjourney.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-image-generation",
      "name": "image-generation",
      "description": "Model-agnostic prompting guide for modern text-to-image models. Distilled from public guides for Imagen, Gemini Image, GPT Image, DALL-E, Stable Diffusion, Flux, Ideogram, Leonardo, and Midjourney.",
      "instructions": "Apply the \"image-generation\" plugin skill (ahmedraza28/image-generation-skill · Skill): Model-agnostic prompting guide for modern text-to-image models. Distilled from public guides for Imagen, Gemini Image, GPT Image, DALL-E, Stable Diffusion, Flux, Ideogram, Leonardo, and Midjourney.",
      "enabled": true
    }
  },
  {
    "key": "mp-skills-for-real-engineers",
    "kind": "skill",
    "name": "Skills For Real Engineers",
    "vendor": "Community · Skills · mattpocock/skills",
    "description": "Matt Pocock's agent skills for real engineering: grilling, spec/ticket flows, TDD, code review, domain modelling and more. Plug-and-play, not vibe coding.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-skills-for-real-engineers",
      "name": "Skills For Real Engineers",
      "description": "Matt Pocock's agent skills for real engineering: grilling, spec/ticket flows, TDD, code review, domain modelling and more. Plug-and-play, not vibe coding.",
      "instructions": "Apply the \"Skills For Real Engineers\" plugin skill (mattpocock/skills · Skills): Matt Pocock's agent skills for real engineering: grilling, spec/ticket flows, TDD, code review, domain modelling and more. Plug-and-play, not vibe coding.",
      "enabled": true
    }
  },
  {
    "key": "mp-finance",
    "kind": "skill",
    "name": "Finance",
    "vendor": "Connectors & skills · anthropics/knowledge-work-plugins",
    "description": "Streamline finance and accounting workflows, from journal entries and reconciliation to financial statements and variance analysis. Speed up audit prep, month-end close, and keeping your books clean.",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-finance",
      "name": "Finance",
      "description": "Streamline finance and accounting workflows, from journal entries and reconciliation to financial statements and variance analysis. Speed up audit prep, month-end close, and keeping your books clean.",
      "instructions": "Apply the \"Finance\" plugin skill (anthropics/knowledge-work-plugins · Connectors & skills): Streamline finance and accounting workflows, from journal entries and reconciliation to financial statements and variance analysis. Speed up audit prep, month-end close, and keeping your books clean.",
      "enabled": true
    }
  },
  {
    "key": "mp-caveman",
    "kind": "skill",
    "name": "caveman",
    "vendor": "Community · Skill · akramsystems/caveman",
    "description": "Talk like caveman. Short words, short sentences, no fluff.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-caveman",
      "name": "caveman",
      "description": "Talk like caveman. Short words, short sentences, no fluff.",
      "instructions": "Apply the \"caveman\" plugin skill (akramsystems/caveman · Skill): Talk like caveman. Short words, short sentences, no fluff.",
      "enabled": true
    }
  },
  {
    "key": "mp-animation-studio",
    "kind": "skill",
    "name": "animation-studio",
    "vendor": "Community · Skill · i-afaqrashid/claude-animation-studio",
    "description": "Make hand-drawn animated short films where every frame is drawn in code and the soundtrack is synthesized in code, perfectly synced from one shared score. Outputs a finished 1080p MP4: 16:9, or vertical 9:16 for Reels / TikTok / Shorts.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-animation-studio",
      "name": "animation-studio",
      "description": "Make hand-drawn animated short films where every frame is drawn in code and the soundtrack is synthesized in code, perfectly synced from one shared score. Outputs a finished 1080p MP4: 16:9, or vertical 9:16 for Reels / TikTok / Shorts.",
      "instructions": "Apply the \"animation-studio\" plugin skill (i-afaqrashid/claude-animation-studio · Skill): Make hand-drawn animated short films where every frame is drawn in code and the soundtrack is synthesized in code, perfectly synced from one shared score. Outputs a finished 1080p MP4: 16:9, or vertical 9:16 for Reels / TikTok / Shorts.",
      "enabled": true
    }
  },
  {
    "key": "mp-roblox-dev",
    "kind": "skill",
    "name": "roblox-dev",
    "vendor": "Community · Agent & skills · ivar-anon/roblox-dev",
    "description": "Roblox/Luau game development toolkit: exploit-proof remotes, safe DataStores, strict typing, performance, architecture, UI and testing patterns from real production game development. Skills auto-activate when you work on Luau code; commands scaffold projects and systems.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-roblox-dev",
      "name": "roblox-dev",
      "description": "Roblox/Luau game development toolkit: exploit-proof remotes, safe DataStores, strict typing, performance, architecture, UI and testing patterns from real production game development. Skills auto-activate when you work on Luau code; commands",
      "instructions": "Apply the \"roblox-dev\" plugin skill (ivar-anon/roblox-dev · Agent & skills): Roblox/Luau game development toolkit: exploit-proof remotes, safe DataStores, strict typing, performance, architecture, UI and testing patterns from real production game development. Skills auto-activate when you work on Luau code; commands scaffold projects and systems.",
      "enabled": true
    }
  },
  {
    "key": "mp-design-skills",
    "kind": "skill",
    "name": "design-skills",
    "vendor": "Community · Skills · cuellarfr/design-skills",
    "description": "Ten UX and design skills that give coding agents deep knowledge of established design frameworks: research, critique, accessibility, journey mapping, design systems, strategy, interaction design, design ops, UX writing, and visual elevation.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-design-skills",
      "name": "design-skills",
      "description": "Ten UX and design skills that give coding agents deep knowledge of established design frameworks: research, critique, accessibility, journey mapping, design systems, strategy, interaction design, design ops, UX writing, and visual elevation",
      "instructions": "Apply the \"design-skills\" plugin skill (cuellarfr/design-skills · Skills): Ten UX and design skills that give coding agents deep knowledge of established design frameworks: research, critique, accessibility, journey mapping, design systems, strategy, interaction design, design ops, UX writing, and visual elevation.",
      "enabled": true
    }
  },
  {
    "key": "mp-bio-research",
    "kind": "skill",
    "name": "Bio Research",
    "vendor": "Connectors & skills · anthropics/knowledge-work-plugins",
    "description": "Connect to preclinical research tools and databases (literature search, genomics analysis, target prioritization) to accelerate early-stage life sciences R&D",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-bio-research",
      "name": "Bio Research",
      "description": "Connect to preclinical research tools and databases (literature search, genomics analysis, target prioritization) to accelerate early-stage life sciences R&D",
      "instructions": "Apply the \"Bio Research\" plugin skill (anthropics/knowledge-work-plugins · Connectors & skills): Connect to preclinical research tools and databases (literature search, genomics analysis, target prioritization) to accelerate early-stage life sciences R&D",
      "enabled": true
    }
  },
  {
    "key": "mp-claude-security-plugin",
    "kind": "skill",
    "name": "Claude Security plugin",
    "vendor": "Hooks, agents & skills · anthropics/claude-plugins-official",
    "description": "Find and fix vulnerabilities before attackers exploit them. A team of agents maps your code, hunts for exploitable flaws and challenges every finding, so you spend your time on real bugs. Get patches analyzed by a panel of agents, and apply them when you choose. Triage other scanners' results, build a threat model, review pull requests with a GitHub Action, and see your hosted Claude Security findings.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-claude-security-plugin",
      "name": "Claude Security plugin",
      "description": "Find and fix vulnerabilities before attackers exploit them. A team of agents maps your code, hunts for exploitable flaws and challenges every finding, so you spend your time on real bugs. Get patches analyzed by a panel of agents, and apply",
      "instructions": "Apply the \"Claude Security plugin\" plugin skill (anthropics/claude-plugins-official · Hooks, agents & skills): Find and fix vulnerabilities before attackers exploit them. A team of agents maps your code, hunts for exploitable flaws and challenges every finding, so you spend your time on real bugs. Get patches analyzed by a panel of agents, and apply them when you choose. Triage other scanners' results, build a threat model, review pull requests with a GitHub Action, and see your hosted Claude Security findings.",
      "enabled": true
    }
  },
  {
    "key": "mp-claude-code-setup",
    "kind": "skill",
    "name": "claude-code-setup",
    "vendor": "Skill · anthropics/claude-plugins-official",
    "description": "Analyze codebases and recommend tailored Claude Code automations such as hooks, skills, MCP servers, and subagents.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-claude-code-setup",
      "name": "claude-code-setup",
      "description": "Analyze codebases and recommend tailored Claude Code automations such as hooks, skills, MCP servers, and subagents.",
      "instructions": "Apply the \"claude-code-setup\" plugin skill (anthropics/claude-plugins-official · Skill): Analyze codebases and recommend tailored Claude Code automations such as hooks, skills, MCP servers, and subagents.",
      "enabled": true
    }
  },
  {
    "key": "mp-figma",
    "kind": "skill",
    "name": "Figma",
    "vendor": "Community · Connector & skills · figma/mcp-server-guide",
    "description": "Figma design platform integration. Access design files, extract component information, read design tokens, and translate designs into code. Bridge the gap between design and development workflows.",
    "brandId": "figma",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-figma",
      "name": "Figma",
      "description": "Figma design platform integration. Access design files, extract component information, read design tokens, and translate designs into code. Bridge the gap between design and development workflows.",
      "instructions": "Apply the \"Figma\" plugin skill (figma/mcp-server-guide · Connector & skills): Figma design platform integration. Access design files, extract component information, read design tokens, and translate designs into code. Bridge the gap between design and development workflows.",
      "enabled": true
    }
  },
  {
    "key": "mp-unreal-engine-skills",
    "kind": "skill",
    "name": "Unreal Engine Skills",
    "vendor": "Hook & skills · epicgames/unreal-engine-skills-for-claude-code-plugin",
    "description": "Control Unreal Editor directly from Claude Code via MCP. Hundreds of tools exposed via Unreal's ToolsetRegistry across 30+ toolsets: actors, blueprints, materials, Niagara, Control Rigs, Sequencer, State Trees, widgets, Gameplay Ability System, automation testing, and more.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-unreal-engine-skills",
      "name": "Unreal Engine Skills",
      "description": "Control Unreal Editor directly from Claude Code via MCP. Hundreds of tools exposed via Unreal's ToolsetRegistry across 30+ toolsets: actors, blueprints, materials, Niagara, Control Rigs, Sequencer, State Trees, widgets, Gameplay Ability Sys",
      "instructions": "Apply the \"Unreal Engine Skills\" plugin skill (epicgames/unreal-engine-skills-for-claude-code-plugin · Hook & skills): Control Unreal Editor directly from Claude Code via MCP. Hundreds of tools exposed via Unreal's ToolsetRegistry across 30+ toolsets: actors, blueprints, materials, Niagara, Control Rigs, Sequencer, State Trees, widgets, Gameplay Ability System, automation testing, and more.",
      "enabled": true
    }
  },
  {
    "key": "mp-stripe",
    "kind": "skill",
    "name": "Stripe",
    "vendor": "Commands, connector & skills · uxkin/agent",
    "description": "Stripe development plugin for Claude Hooks, commands, connector & skills stripe/ai Website Design Community Design and build websites and landing pages that look like a real product, not AI output: pick a design direction from real websites, write it down as a DESIGN.md, build pages that work on phone and desktop, and review what you have. Optional: the UXKIN MCP server for 15k+ design systems taken from real websites, each with a DESIGN.md.",
    "brandId": "stripe",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-stripe",
      "name": "Stripe",
      "description": "Stripe development plugin for Claude Hooks, commands, connector & skills stripe/ai Website Design Community Design and build websites and landing pages that look like a real product, not AI output: pick a design direction from real websites",
      "instructions": "Apply the \"Stripe\" plugin skill (uxkin/agent · Commands, connector & skills): Stripe development plugin for Claude Hooks, commands, connector & skills stripe/ai Website Design Community Design and build websites and landing pages that look like a real product, not AI output: pick a design direction from real websites, write it down as a DESIGN.md, build pages that work on phone and desktop, and review what you have. Optional: the UXKIN MCP server for 15k+ design systems taken from real websites, each with a DESIGN.md.",
      "enabled": true
    }
  },
  {
    "key": "mp-plugin-management",
    "kind": "skill",
    "name": "Plugin Management",
    "vendor": "Skills · anthropics/knowledge-work-plugins",
    "description": "Create, customize, and manage plugins tailored to your organization's tools and workflows. Configure MCP servers, adjust plugin behavior, and adapt templates to match how your team works.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-plugin-management",
      "name": "Plugin Management",
      "description": "Create, customize, and manage plugins tailored to your organization's tools and workflows. Configure MCP servers, adjust plugin behavior, and adapt templates to match how your team works.",
      "instructions": "Apply the \"Plugin Management\" plugin skill (anthropics/knowledge-work-plugins · Skills): Create, customize, and manage plugins tailored to your organization's tools and workflows. Configure MCP servers, adjust plugin behavior, and adapt templates to match how your team works.",
      "enabled": true
    }
  },
  {
    "key": "mp-hostinger-connector",
    "kind": "skill",
    "name": "Hostinger Connector",
    "vendor": "Connector & skills · hostinger/claude-plugin",
    "description": "Deploy, manage and monitor Hostinger services — Websites, Domains & DNS, Ecommerce, Email, Email Marketing, WordPress, Subscriptions & Payments, and VPS. Runs as a remote MCP server with browser (OAuth) sign-in — nothing to install locally.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-hostinger-connector",
      "name": "Hostinger Connector",
      "description": "Deploy, manage and monitor Hostinger services — Websites, Domains & DNS, Ecommerce, Email, Email Marketing, WordPress, Subscriptions & Payments, and VPS. Runs as a remote MCP server with browser (OAuth) sign-in — nothing to install locally.",
      "instructions": "Apply the \"Hostinger Connector\" plugin skill (hostinger/claude-plugin · Connector & skills): Deploy, manage and monitor Hostinger services — Websites, Domains & DNS, Ecommerce, Email, Email Marketing, WordPress, Subscriptions & Payments, and VPS. Runs as a remote MCP server with browser (OAuth) sign-in — nothing to install locally.",
      "enabled": true
    }
  },
  {
    "key": "mp-operations",
    "kind": "skill",
    "name": "Operations",
    "vendor": "Connectors & skills · anthropics/knowledge-work-plugins",
    "description": "Optimize business operations — vendor management, process documentation, change management, capacity planning, and compliance tracking. Keep your organization running efficiently.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-operations",
      "name": "Operations",
      "description": "Optimize business operations — vendor management, process documentation, change management, capacity planning, and compliance tracking. Keep your organization running efficiently.",
      "instructions": "Apply the \"Operations\" plugin skill (anthropics/knowledge-work-plugins · Connectors & skills): Optimize business operations — vendor management, process documentation, change management, capacity planning, and compliance tracking. Keep your organization running efficiently.",
      "enabled": true
    }
  },
  {
    "key": "mp-creative-claw",
    "kind": "skill",
    "name": "Creative Claw",
    "vendor": "Community · Connector & skills · creativeclawco/creative-claw-marketplace",
    "description": "Turn product photos into video ads and ad variations for TikTok, Instagram Reels and YouTube Shorts. AI image and video generation with Nano Banana, Seedance and Gemini Omni, voiceover and text to speech with ElevenLabs, and music with Mureka. Image to video, text to video, voice cloning, sound effects, UGC ads, product photoshoots, consistent characters and multi-shot films for social media and marketing. After adding, open the plugin's Connectors tab and sign in to Creative Claw.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-creative-claw",
      "name": "Creative Claw",
      "description": "Turn product photos into video ads and ad variations for TikTok, Instagram Reels and YouTube Shorts. AI image and video generation with Nano Banana, Seedance and Gemini Omni, voiceover and text to speech with ElevenLabs, and music with Mure",
      "instructions": "Apply the \"Creative Claw\" plugin skill (creativeclawco/creative-claw-marketplace · Connector & skills): Turn product photos into video ads and ad variations for TikTok, Instagram Reels and YouTube Shorts. AI image and video generation with Nano Banana, Seedance and Gemini Omni, voiceover and text to speech with ElevenLabs, and music with Mureka. Image to video, text to video, voice cloning, sound effects, UGC ads, product photoshoots, consistent characters and multi-shot films for social media and marketing. After adding, open the plugin's Connectors tab and sign in to Creative Claw.",
      "enabled": true
    }
  },
  {
    "key": "mp-discord",
    "kind": "skill",
    "name": "discord",
    "vendor": "Local MCP server & skills · anthropics/claude-plugins-official",
    "description": "Discord channel for Claude Code — messaging bridge with built-in access control. Manage pairing, allowlists, and policy via /discord:access.",
    "brandId": "discord",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-discord",
      "name": "discord",
      "description": "Discord channel for Claude Code — messaging bridge with built-in access control. Manage pairing, allowlists, and policy via /discord:access.",
      "instructions": "Apply the \"discord\" plugin skill (anthropics/claude-plugins-official · Local MCP server & skills): Discord channel for Claude Code — messaging bridge with built-in access control. Manage pairing, allowlists, and policy via /discord:access.",
      "enabled": true
    }
  },
  {
    "key": "mp-expo",
    "kind": "skill",
    "name": "expo",
    "vendor": "Hooks, connector & skills · expo/skills",
    "description": "Official Expo skills for building, deploying, upgrading, and debugging Expo apps",
    "brandId": "expo",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-expo",
      "name": "expo",
      "description": "Official Expo skills for building, deploying, upgrading, and debugging Expo apps",
      "instructions": "Apply the \"expo\" plugin skill (expo/skills · Hooks, connector & skills): Official Expo skills for building, deploying, upgrading, and debugging Expo apps",
      "enabled": true
    }
  },
  {
    "key": "mp-kling-ai",
    "kind": "skill",
    "name": "Kling AI",
    "vendor": "Community · Connector & skills · klingai-tech/claude-plugin",
    "description": "Turn ideas into images and videos with Kling AI in Claude. Create from text or reference images, apply motion control, reuse subjects from your Elements library, and track generation progress—all through natural language.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-kling-ai",
      "name": "Kling AI",
      "description": "Turn ideas into images and videos with Kling AI in Claude. Create from text or reference images, apply motion control, reuse subjects from your Elements library, and track generation progress—all through natural language.",
      "instructions": "Apply the \"Kling AI\" plugin skill (klingai-tech/claude-plugin · Connector & skills): Turn ideas into images and videos with Kling AI in Claude. Create from text or reference images, apply motion control, reuse subjects from your Elements library, and track generation progress—all through natural language.",
      "enabled": true
    }
  },
  {
    "key": "mp-instagram",
    "kind": "skill",
    "name": "instagram",
    "vendor": "Connector & skills · riasistemas/claude-channel-instagram",
    "description": "Answer Instagram DMs and comments from Claude: sign in with Instagram to see your conversations and comments and send the replies you approve, or paste a conversation to get a reply drafted in your voice, a quick read of the lead and a suggested next step.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-instagram",
      "name": "instagram",
      "description": "Answer Instagram DMs and comments from Claude: sign in with Instagram to see your conversations and comments and send the replies you approve, or paste a conversation to get a reply drafted in your voice, a quick read of the lead and a sugg",
      "instructions": "Apply the \"instagram\" plugin skill (riasistemas/claude-channel-instagram · Connector & skills): Answer Instagram DMs and comments from Claude: sign in with Instagram to see your conversations and comments and send the replies you approve, or paste a conversation to get a reply drafted in your voice, a quick read of the lead and a suggested next step.",
      "enabled": true
    }
  },
  {
    "key": "mp-youtube-transcriber",
    "kind": "skill",
    "name": "YouTube Transcriber",
    "vendor": "Community · Skill · msapps-mobile/claude-plugins",
    "description": "Transcribe YouTube videos and playlists using browser-based caption extraction — free, no API key needed",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-youtube-transcriber",
      "name": "YouTube Transcriber",
      "description": "Transcribe YouTube videos and playlists using browser-based caption extraction — free, no API key needed",
      "instructions": "Apply the \"YouTube Transcriber\" plugin skill (msapps-mobile/claude-plugins · Skill): Transcribe YouTube videos and playlists using browser-based caption extraction — free, no API key needed",
      "enabled": true
    }
  },
  {
    "key": "mp-motion-reel",
    "kind": "skill",
    "name": "Motion Reel",
    "vendor": "Community · Skill · aries-spring/motion-reel",
    "description": "Showreel-grade motion videos rendered from code: real product assets, a measured beat grid, a signed-off shot list, 2-D canvas and three.js 3-D on the GPU, synthesized score and SFX, a critique loop on contact sheets, and frame-exact 16:9 / 9:16 / 1:1 delivery at -14 LUFS. Music and lyric videos for a supplied song, with word-aligned lyrics and a singer lip-synced to the vocal. No accounts or API keys needed; add motion-reel-voice for ElevenLabs voice-over.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-motion-reel",
      "name": "Motion Reel",
      "description": "Showreel-grade motion videos rendered from code: real product assets, a measured beat grid, a signed-off shot list, 2-D canvas and three.js 3-D on the GPU, synthesized score and SFX, a critique loop on contact sheets, and frame-exact 16:9 /",
      "instructions": "Apply the \"Motion Reel\" plugin skill (aries-spring/motion-reel · Skill): Showreel-grade motion videos rendered from code: real product assets, a measured beat grid, a signed-off shot list, 2-D canvas and three.js 3-D on the GPU, synthesized score and SFX, a critique loop on contact sheets, and frame-exact 16:9 / 9:16 / 1:1 delivery at -14 LUFS. Music and lyric videos for a supplied song, with word-aligned lyrics and a singer lip-synced to the vocal. No accounts or API keys needed; add motion-reel-voice for ElevenLabs voice-over.",
      "enabled": true
    }
  },
  {
    "key": "mp-databricks",
    "kind": "skill",
    "name": "databricks",
    "vendor": "Hooks, commands & skills · databricks/databricks-agent-skills",
    "description": "Databricks skills for the CLI, Apps, Lakebase, Model Serving, Lakeflow Jobs, Spark Declarative Pipelines, Declarative Automation Bundles (DABs), and classic-to-serverless migration.",
    "brandId": "databricks",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-databricks",
      "name": "databricks",
      "description": "Databricks skills for the CLI, Apps, Lakebase, Model Serving, Lakeflow Jobs, Spark Declarative Pipelines, Declarative Automation Bundles (DABs), and classic-to-serverless migration.",
      "instructions": "Apply the \"databricks\" plugin skill (databricks/databricks-agent-skills · Hooks, commands & skills): Databricks skills for the CLI, Apps, Lakebase, Model Serving, Lakeflow Jobs, Spark Declarative Pipelines, Declarative Automation Bundles (DABs), and classic-to-serverless migration.",
      "enabled": true
    }
  },
  {
    "key": "mp-obsidian",
    "kind": "skill",
    "name": "obsidian",
    "vendor": "Community · New · Skills · obsidianmd/obsidian-skills",
    "description": "Work with local Obsidian vaults using the Obsidian CLI and skills for Markdown, Bases, Canvas, Sync and Publish, web extraction, and templates.",
    "brandId": "obsidian",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-obsidian",
      "name": "obsidian",
      "description": "Work with local Obsidian vaults using the Obsidian CLI and skills for Markdown, Bases, Canvas, Sync and Publish, web extraction, and templates.",
      "instructions": "Apply the \"obsidian\" plugin skill (obsidianmd/obsidian-skills · Skills): Work with local Obsidian vaults using the Obsidian CLI and skills for Markdown, Bases, Canvas, Sync and Publish, web extraction, and templates.",
      "enabled": true
    }
  },
  {
    "key": "mp-pdf-viewer",
    "kind": "skill",
    "name": "PDF Viewer",
    "vendor": "Commands, local MCP server & skill · anthropics/knowledge-work-plugins",
    "description": "View, annotate, and sign PDFs in a live interactive viewer. Mark up contracts, fill forms with visual feedback, stamp approvals, and place signatures — then download the annotated copy.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-pdf-viewer",
      "name": "PDF Viewer",
      "description": "View, annotate, and sign PDFs in a live interactive viewer. Mark up contracts, fill forms with visual feedback, stamp approvals, and place signatures — then download the annotated copy.",
      "instructions": "Apply the \"PDF Viewer\" plugin skill (anthropics/knowledge-work-plugins · Commands, local MCP server & skill): View, annotate, and sign PDFs in a live interactive viewer. Mark up contracts, fill forms with visual feedback, stamp approvals, and place signatures — then download the annotated copy.",
      "enabled": true
    }
  },
  {
    "key": "mp-cloudflare",
    "kind": "skill",
    "name": "Cloudflare",
    "vendor": "Connector & skills · cloudflare/skills",
    "description": "Build, test, and deploy applications on Cloudflare with platform guidance Skills and the Cloudflare MCP server.",
    "brandId": "cloudflare",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cloudflare",
      "name": "Cloudflare",
      "description": "Build, test, and deploy applications on Cloudflare with platform guidance Skills and the Cloudflare MCP server.",
      "instructions": "Apply the \"Cloudflare\" plugin skill (cloudflare/skills · Connector & skills): Build, test, and deploy applications on Cloudflare with platform guidance Skills and the Cloudflare MCP server.",
      "enabled": true
    }
  },
  {
    "key": "mp-microsoft-docs",
    "kind": "skill",
    "name": "microsoft-docs",
    "vendor": "Connector & skills · microsoftdocs/mcp",
    "description": "Access official Microsoft documentation, API references, and code samples for Azure, .NET, Windows, and more.",
    "brandId": "microsoft-365",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-microsoft-docs",
      "name": "microsoft-docs",
      "description": "Access official Microsoft documentation, API references, and code samples for Azure, .NET, Windows, and more.",
      "instructions": "Apply the \"microsoft-docs\" plugin skill (microsoftdocs/mcp · Connector & skills): Access official Microsoft documentation, API references, and code samples for Azure, .NET, Windows, and more.",
      "enabled": true
    }
  },
  {
    "key": "mp-shopify-ai-toolkit",
    "kind": "skill",
    "name": "shopify-ai-toolkit",
    "vendor": "Hooks & skills · shopify/shopify-ai-toolkit",
    "description": "(No description)",
    "brandId": "shopify",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-shopify-ai-toolkit",
      "name": "shopify-ai-toolkit",
      "description": "(No description)",
      "instructions": "Apply the \"shopify-ai-toolkit\" plugin skill (shopify/shopify-ai-toolkit · Hooks & skills): (No description)",
      "enabled": true
    }
  },
  {
    "key": "mp-ui-design-review",
    "kind": "skill",
    "name": "UI Design Review",
    "vendor": "Community · Commands, connector & skills · uxkin/agent",
    "description": "Review any app or website screen the way a senior designer would: look at the rendered result on phone and desktop, list what to fix most important first, fix the issues you pick in your app's own style, and compare with how real products solve the same thing. Optional: the UXKIN MCP server for real iOS app screens and user journeys and design systems from real websites.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ui-design-review",
      "name": "UI Design Review",
      "description": "Review any app or website screen the way a senior designer would: look at the rendered result on phone and desktop, list what to fix most important first, fix the issues you pick in your app's own style, and compare with how real products s",
      "instructions": "Apply the \"UI Design Review\" plugin skill (uxkin/agent · Commands, connector & skills): Review any app or website screen the way a senior designer would: look at the rendered result on phone and desktop, list what to fix most important first, fix the issues you pick in your app's own style, and compare with how real products solve the same thing. Optional: the UXKIN MCP server for real iOS app screens and user journeys and design systems from real websites.",
      "enabled": true
    }
  },
  {
    "key": "mp-claude-md-management",
    "kind": "skill",
    "name": "claude-md-management",
    "vendor": "Command & skill · anthropics/claude-plugins-official",
    "description": "Tools to maintain and improve CLAUDE.md files - audit quality, capture session learnings, and keep project memory current.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-claude-md-management",
      "name": "claude-md-management",
      "description": "Tools to maintain and improve CLAUDE.md files - audit quality, capture session learnings, and keep project memory current.",
      "instructions": "Apply the \"claude-md-management\" plugin skill (anthropics/claude-plugins-official · Command & skill): Tools to maintain and improve CLAUDE.md files - audit quality, capture session learnings, and keep project memory current.",
      "enabled": true
    }
  },
  {
    "key": "mp-sentry",
    "kind": "skill",
    "name": "sentry",
    "vendor": "Connector & skills · getsentry/plugin-claude",
    "description": "Sentry Plugin for Claude Code to help with debugging including MCP and skill capabilities.",
    "brandId": "sentry",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-sentry",
      "name": "sentry",
      "description": "Sentry Plugin for Claude Code to help with debugging including MCP and skill capabilities.",
      "instructions": "Apply the \"sentry\" plugin skill (getsentry/plugin-claude · Connector & skills): Sentry Plugin for Claude Code to help with debugging including MCP and skill capabilities.",
      "enabled": true
    }
  },
  {
    "key": "mp-imessage",
    "kind": "skill",
    "name": "imessage",
    "vendor": "Local MCP server & skills · anthropics/claude-plugins-official",
    "description": "iMessage channel for Claude Code — reads chat.db directly, sends via AppleScript. Built-in access control; manage pairing, allowlists, and policy via /imessage:access.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-imessage",
      "name": "imessage",
      "description": "iMessage channel for Claude Code — reads chat.db directly, sends via AppleScript. Built-in access control; manage pairing, allowlists, and policy via /imessage:access.",
      "instructions": "Apply the \"imessage\" plugin skill (anthropics/claude-plugins-official · Local MCP server & skills): iMessage channel for Claude Code — reads chat.db directly, sends via AppleScript. Built-in access control; manage pairing, allowlists, and policy via /imessage:access.",
      "enabled": true
    }
  },
  {
    "key": "mp-human-resources",
    "kind": "skill",
    "name": "Human Resources",
    "vendor": "Connectors & skills · anthropics/knowledge-work-plugins",
    "description": "Streamline people operations — recruiting, onboarding, performance reviews, compensation analysis, and policy guidance. Maintain compliance and keep your team running smoothly.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-human-resources",
      "name": "Human Resources",
      "description": "Streamline people operations — recruiting, onboarding, performance reviews, compensation analysis, and policy guidance. Maintain compliance and keep your team running smoothly.",
      "instructions": "Apply the \"Human Resources\" plugin skill (anthropics/knowledge-work-plugins · Connectors & skills): Streamline people operations — recruiting, onboarding, performance reviews, compensation analysis, and policy guidance. Maintain compliance and keep your team running smoothly.",
      "enabled": true
    }
  },
  {
    "key": "mp-posthog",
    "kind": "skill",
    "name": "posthog",
    "vendor": "Skills · grayskripko/marketing-skills",
    "description": "Access PostHog analytics, feature flags, experiments, error tracking, and insights directly from your AI coding tool. Optionally capture Claude Code sessions to PostHog LLM Analytics. Hooks, agent, commands, connector & skills posthog/ai-plugin SEO Audit Community SEO audit, website audit, technical SEO, on-page SEO and ecommerce SEO for your own site, Shopify or online store, WordPress site or blog. Use it when pages are not indexed or not showing up on Google, organic traffic dropped after a relaunch or platform move, you have a Search Console or crawler export to read, you want to know what to fix first, or an agency or tool sent a list of SEO issues and you need to know which ones matter. Also checks one page's title and description, and a site's",
    "brandId": "posthog",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-posthog",
      "name": "posthog",
      "description": "Access PostHog analytics, feature flags, experiments, error tracking, and insights directly from your AI coding tool. Optionally capture Claude Code sessions to PostHog LLM Analytics. Hooks, agent, commands, connector & skills posthog/ai-pl",
      "instructions": "Apply the \"posthog\" plugin skill (grayskripko/marketing-skills · Skills): Access PostHog analytics, feature flags, experiments, error tracking, and insights directly from your AI coding tool. Optionally capture Claude Code sessions to PostHog LLM Analytics. Hooks, agent, commands, connector & skills posthog/ai-plugin SEO Audit Community SEO audit, website audit, technical SEO, on-page SEO and ecommerce SEO for your own site, Shopify or online store, WordPress site or blog. Use it when pages are not indexed or not showing up on Google, organic traffic dropped after a relaunch or platform move, you have a Search Console or crawler export to read, you want to know what to fix first, or an agency or tool sent a list of SEO issues and you need to know which ones matter. Also checks one page's title and description, and a site's",
      "enabled": true
    }
  },
  {
    "key": "mp-superdesign",
    "kind": "skill",
    "name": "Superdesign",
    "vendor": "Skill · superdesigndev/superdesign-skill",
    "description": "Design or redesign frontend UI, presentations, and marketing graphics on the Superdesign infinite canvas. Uses approved slide outlines, project context, and branchable drafts you refine.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-superdesign",
      "name": "Superdesign",
      "description": "Design or redesign frontend UI, presentations, and marketing graphics on the Superdesign infinite canvas. Uses approved slide outlines, project context, and branchable drafts you refine.",
      "instructions": "Apply the \"Superdesign\" plugin skill (superdesigndev/superdesign-skill · Skill): Design or redesign frontend UI, presentations, and marketing graphics on the Superdesign infinite canvas. Uses approved slide outlines, project context, and branchable drafts you refine.",
      "enabled": true
    }
  },
  {
    "key": "mp-vectorlab-ui-ux-skills",
    "kind": "skill",
    "name": "VectorLab UI/UX Skills",
    "vendor": "Community · Skills · vectorlabau/skills",
    "description": "VectorLab UI/UX, microcopy, and visual taste skills: low-friction, high-taste interfaces for any frontend stack.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-vectorlab-ui-ux-skills",
      "name": "VectorLab UI/UX Skills",
      "description": "VectorLab UI/UX, microcopy, and visual taste skills: low-friction, high-taste interfaces for any frontend stack.",
      "instructions": "Apply the \"VectorLab UI/UX Skills\" plugin skill (vectorlabau/skills · Skills): VectorLab UI/UX, microcopy, and visual taste skills: low-friction, high-taste interfaces for any frontend stack.",
      "enabled": true
    }
  },
  {
    "key": "mp-apify",
    "kind": "skill",
    "name": "Apify",
    "vendor": "Agent, connector & skills · apify/apify-claude-code-plugin",
    "description": "Run ready-made Actors from Apify, the largest marketplace of tools for AI, or build and publish your own.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-apify",
      "name": "Apify",
      "description": "Run ready-made Actors from Apify, the largest marketplace of tools for AI, or build and publish your own.",
      "instructions": "Apply the \"Apify\" plugin skill (apify/apify-claude-code-plugin · Agent, connector & skills): Run ready-made Actors from Apify, the largest marketplace of tools for AI, or build and publish your own.",
      "enabled": true
    }
  },
  {
    "key": "mp-video-shotcraft",
    "kind": "skill",
    "name": "video-shotcraft",
    "vendor": "Community · Skill · vincentwei1021/video-shotcraft",
    "description": "Craft cinematic product videos with Remotion using shot recipes, motion previews, reusable components, SFX, and a production-ready template.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-video-shotcraft",
      "name": "video-shotcraft",
      "description": "Craft cinematic product videos with Remotion using shot recipes, motion previews, reusable components, SFX, and a production-ready template.",
      "instructions": "Apply the \"video-shotcraft\" plugin skill (vincentwei1021/video-shotcraft · Skill): Craft cinematic product videos with Remotion using shot recipes, motion previews, reusable components, SFX, and a production-ready template.",
      "enabled": true
    }
  },
  {
    "key": "mp-ai-video-editor-timeline-by-manymotions",
    "kind": "skill",
    "name": "AI Video Editor & Timeline by ManyMotions",
    "vendor": "Community · Commands, connector & skills · clipwave-io/clipwave-plugins",
    "description": "AI video editor: generate shots and images, then cut them on a real multi-track timeline with trims, transitions and burned-in captions, and export an MP4, all driven by Claude in your ManyMotions account.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ai-video-editor-timeline-by-manymotions",
      "name": "AI Video Editor & Timeline by ManyMotions",
      "description": "AI video editor: generate shots and images, then cut them on a real multi-track timeline with trims, transitions and burned-in captions, and export an MP4, all driven by Claude in your ManyMotions account.",
      "instructions": "Apply the \"AI Video Editor & Timeline by ManyMotions\" plugin skill (clipwave-io/clipwave-plugins · Commands, connector & skills): AI video editor: generate shots and images, then cut them on a real multi-track timeline with trims, transitions and burned-in captions, and export an MP4, all driven by Claude in your ManyMotions account.",
      "enabled": true
    }
  },
  {
    "key": "mp-humanize-writing",
    "kind": "skill",
    "name": "Humanize Writing",
    "vendor": "Community · Skill · traction-ai-labs/skills",
    "description": "Rewrites a draft so it reads like a person wrote it for its reader, adding nothing the draft did not say: removes the templates current models write in, says each point in the writer's own voice, keeps technical text's steps and figures, and checks every edit against the draft.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-humanize-writing",
      "name": "Humanize Writing",
      "description": "Rewrites a draft so it reads like a person wrote it for its reader, adding nothing the draft did not say: removes the templates current models write in, says each point in the writer's own voice, keeps technical text's steps and figures, an",
      "instructions": "Apply the \"Humanize Writing\" plugin skill (traction-ai-labs/skills · Skill): Rewrites a draft so it reads like a person wrote it for its reader, adding nothing the draft did not say: removes the templates current models write in, says each point in the writer's own voice, keeps technical text's steps and figures, and checks every edit against the draft.",
      "enabled": true
    }
  },
  {
    "key": "mp-notion",
    "kind": "skill",
    "name": "Notion",
    "vendor": "Commands, connector & skills · makenotion/claude-code-notion-plugin",
    "description": "Notion Skills + Notion MCP server packaged as a Claude Code plugin.",
    "brandId": "notion",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-notion",
      "name": "Notion",
      "description": "Notion Skills + Notion MCP server packaged as a Claude Code plugin.",
      "instructions": "Apply the \"Notion\" plugin skill (makenotion/claude-code-notion-plugin · Commands, connector & skills): Notion Skills + Notion MCP server packaged as a Claude Code plugin.",
      "enabled": true
    }
  },
  {
    "key": "mp-ai-skills",
    "kind": "skill",
    "name": "AI Skills",
    "vendor": "Community · Skills · ziazon/ai-team-skills",
    "description": "A skill library for disciplined software work: planning, test-first implementation, code and security review, git hygiene, and session handoff. Invoked as zizi-skills:<skill> once installed.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ai-skills",
      "name": "AI Skills",
      "description": "A skill library for disciplined software work: planning, test-first implementation, code and security review, git hygiene, and session handoff. Invoked as zizi-skills:<skill> once installed.",
      "instructions": "Apply the \"AI Skills\" plugin skill (ziazon/ai-team-skills · Skills): A skill library for disciplined software work: planning, test-first implementation, code and security review, git hygiene, and session handoff. Invoked as zizi-skills:<skill> once installed.",
      "enabled": true
    }
  },
  {
    "key": "mp-equity-research",
    "kind": "skill",
    "name": "equity-research",
    "vendor": "Commands & skills · anthropics/financial-services",
    "description": "Equity research tools: earnings analysis, initiating coverage reports, and research workflows",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-equity-research",
      "name": "equity-research",
      "description": "Equity research tools: earnings analysis, initiating coverage reports, and research workflows",
      "instructions": "Apply the \"equity-research\" plugin skill (anthropics/financial-services · Commands & skills): Equity research tools: earnings analysis, initiating coverage reports, and research workflows",
      "enabled": true
    }
  },
  {
    "key": "mp-humanizer",
    "kind": "skill",
    "name": "humanizer",
    "vendor": "Community · Hook & skill · adelaidasofia/humanizer",
    "description": "Remove signs of AI-generated writing from text and rewrite in the author's actual voice. Based on Wikipedia's Signs of AI Writing guide plus a statistical voice fingerprint built from the author's own corpus.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-humanizer",
      "name": "humanizer",
      "description": "Remove signs of AI-generated writing from text and rewrite in the author's actual voice. Based on Wikipedia's Signs of AI Writing guide plus a statistical voice fingerprint built from the author's own corpus.",
      "instructions": "Apply the \"humanizer\" plugin skill (adelaidasofia/humanizer · Hook & skill): Remove signs of AI-generated writing from text and rewrite in the author's actual voice. Based on Wikipedia's Signs of AI Writing guide plus a statistical voice fingerprint built from the author's own corpus.",
      "enabled": true
    }
  },
  {
    "key": "mp-brand-voice",
    "kind": "skill",
    "name": "Brand Voice",
    "vendor": "Command & skills · firecrawl/firecrawl-claude-plugin",
    "description": "Discover your brand voice from existing documents and conversations, generate enforceable guidelines, and validate AI-generated content against your established tone and positioning. Agents, commands, connectors & skills anthropics/knowledge-work-plugins firecrawl icon firecrawl Scrape, search, crawl, and map the web with a single command.",
    "brandId": "firecrawl",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-brand-voice",
      "name": "Brand Voice",
      "description": "Discover your brand voice from existing documents and conversations, generate enforceable guidelines, and validate AI-generated content against your established tone and positioning. Agents, commands, connectors & skills anthropics/knowledg",
      "instructions": "Apply the \"Brand Voice\" plugin skill (firecrawl/firecrawl-claude-plugin · Command & skills): Discover your brand voice from existing documents and conversations, generate enforceable guidelines, and validate AI-generated content against your established tone and positioning. Agents, commands, connectors & skills anthropics/knowledge-work-plugins firecrawl icon firecrawl Scrape, search, crawl, and map the web with a single command.",
      "enabled": true
    }
  },
  {
    "key": "mp-design-superpowers",
    "kind": "skill",
    "name": "design-superpowers",
    "vendor": "Community · Skills · lsdimi/design-superpowers",
    "description": "Six Claude Code commands that make AI work like a design team: direction, design systems, product design, review, governance. Maturity-aware (L0 greenfield to L3 enterprise), Figma-optional via PluginOS, font-aware, behavior-validated.",
    "brandId": "figma",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-design-superpowers",
      "name": "design-superpowers",
      "description": "Six Claude Code commands that make AI work like a design team: direction, design systems, product design, review, governance. Maturity-aware (L0 greenfield to L3 enterprise), Figma-optional via PluginOS, font-aware, behavior-validated.",
      "instructions": "Apply the \"design-superpowers\" plugin skill (lsdimi/design-superpowers · Skills): Six Claude Code commands that make AI work like a design team: direction, design systems, product design, review, governance. Maturity-aware (L0 greenfield to L3 enterprise), Figma-optional via PluginOS, font-aware, behavior-validated.",
      "enabled": true
    }
  },
  {
    "key": "mp-it-reelsmaker",
    "kind": "skill",
    "name": "IT Reelsmaker",
    "vendor": "Community · Skill · itpartypattaya/reels-montage",
    "description": "Edit vertical short videos (Reels, Shorts, TikTok) from talking-head footage in Claude Code: cut pauses and retakes by audio, virtual camera and on-brand motion graphics in Remotion, designed scenes for hooks, quotes, numbers and calls to action, word-timed subtitles, face-aware layout, loudness mastering and a 1080×1920 render. Brand profiles with a brand tone. Runs locally with ffmpeg, Node.js and Python.",
    "brandId": "render",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-it-reelsmaker",
      "name": "IT Reelsmaker",
      "description": "Edit vertical short videos (Reels, Shorts, TikTok) from talking-head footage in Claude Code: cut pauses and retakes by audio, virtual camera and on-brand motion graphics in Remotion, designed scenes for hooks, quotes, numbers and calls to a",
      "instructions": "Apply the \"IT Reelsmaker\" plugin skill (itpartypattaya/reels-montage · Skill): Edit vertical short videos (Reels, Shorts, TikTok) from talking-head footage in Claude Code: cut pauses and retakes by audio, virtual camera and on-brand motion graphics in Remotion, designed scenes for hooks, quotes, numbers and calls to action, word-timed subtitles, face-aware layout, loudness mastering and a 1080×1920 render. Brand profiles with a brand tone. Runs locally with ffmpeg, Node.js and Python.",
      "enabled": true
    }
  },
  {
    "key": "mp-aws-core",
    "kind": "skill",
    "name": "aws-core",
    "vendor": "Hook, local MCP server & skills · aws/agent-toolkit-for-aws",
    "description": "Build, deploy, and operate applications on AWS. Skills to author infrastructure-as-code (CDK, CloudFormation), use core services (Lambda, API Gateway, Step Functions, ECS/Fargate, ECR, IAM, Amazon Bedrock with Knowledge Bases and Guardrails, AWS Blocks, AWS Amplify), select and operate databases across relational, key-value, document, wide-column, graph, time-series, and in-memory engines (Aurora PostgreSQL/MySQL, Aurora DSQL, RDS, Oracle Database@AWS, DynamoDB, DocumentDB, Keyspaces, Neptune",
    "brandId": "aws",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-aws-core",
      "name": "aws-core",
      "description": "Build, deploy, and operate applications on AWS. Skills to author infrastructure-as-code (CDK, CloudFormation), use core services (Lambda, API Gateway, Step Functions, ECS/Fargate, ECR, IAM, Amazon Bedrock with Knowledge Bases and Guardrails",
      "instructions": "Apply the \"aws-core\" plugin skill (aws/agent-toolkit-for-aws · Hook, local MCP server & skills): Build, deploy, and operate applications on AWS. Skills to author infrastructure-as-code (CDK, CloudFormation), use core services (Lambda, API Gateway, Step Functions, ECS/Fargate, ECR, IAM, Amazon Bedrock with Knowledge Bases and Guardrails, AWS Blocks, AWS Amplify), select and operate databases across relational, key-value, document, wide-column, graph, time-series, and in-memory engines (Aurora PostgreSQL/MySQL, Aurora DSQL, RDS, Oracle Database@AWS, DynamoDB, DocumentDB, Keyspaces, Neptune",
      "enabled": true
    }
  },
  {
    "key": "mp-exa-deep-research",
    "kind": "skill",
    "name": "Exa Deep Research",
    "vendor": "Connector & skills · exa-labs/exa-mcp-server",
    "description": "Exa web search, content fetching, and multi-step research via MCP tools and skills.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-exa-deep-research",
      "name": "Exa Deep Research",
      "description": "Exa web search, content fetching, and multi-step research via MCP tools and skills.",
      "instructions": "Apply the \"Exa Deep Research\" plugin skill (exa-labs/exa-mcp-server · Connector & skills): Exa web search, content fetching, and multi-step research via MCP tools and skills.",
      "enabled": true
    }
  },
  {
    "key": "mp-obsidian-notes",
    "kind": "skill",
    "name": "Obsidian Notes",
    "vendor": "Community · Skill · m4bwav/obsidian-notes",
    "description": "Reads, writes and maintains markdown so it works as an Obsidian vault and still renders on GitHub and in VS Code: a lint for broken and ambiguous links, orphans, duplicate basenames, missing index files and bad frontmatter; an index (map of content) writer; a wikilink-to-relative-markdown-link converter; one command to set a folder up as a vault; and the official Obsidian CLI when it is enabled. Evergreen: the skill re-researches Obsidian, its CLI and the agent integrations around it on a",
    "brandId": "obsidian",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-obsidian-notes",
      "name": "Obsidian Notes",
      "description": "Reads, writes and maintains markdown so it works as an Obsidian vault and still renders on GitHub and in VS Code: a lint for broken and ambiguous links, orphans, duplicate basenames, missing index files and bad frontmatter; an index (map of",
      "instructions": "Apply the \"Obsidian Notes\" plugin skill (m4bwav/obsidian-notes · Skill): Reads, writes and maintains markdown so it works as an Obsidian vault and still renders on GitHub and in VS Code: a lint for broken and ambiguous links, orphans, duplicate basenames, missing index files and bad frontmatter; an index (map of content) writer; a wikilink-to-relative-markdown-link converter; one command to set a folder up as a vault; and the official Obsidian CLI when it is enabled. Evergreen: the skill re-researches Obsidian, its CLI and the agent integrations around it on a",
      "enabled": true
    }
  },
  {
    "key": "mp-study-desk",
    "kind": "skill",
    "name": "Study Desk",
    "vendor": "Community · Skills · najikay/claude-study-desk",
    "description": "Learn material you already have, honestly: flashcards, practice questions and mock exams drawn only from your notes, slides or textbook, each tied to its passage; grading that says what was right, missing and wrong; explanations in the material's own terms; a revision plan to your exam date.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-study-desk",
      "name": "Study Desk",
      "description": "Learn material you already have, honestly: flashcards, practice questions and mock exams drawn only from your notes, slides or textbook, each tied to its passage; grading that says what was right, missing and wrong; explanations in the mate",
      "instructions": "Apply the \"Study Desk\" plugin skill (najikay/claude-study-desk · Skills): Learn material you already have, honestly: flashcards, practice questions and mock exams drawn only from your notes, slides or textbook, each tied to its passage; grading that says what was right, missing and wrong; explanations in the material's own terms; a revision plan to your exam date.",
      "enabled": true
    }
  },
  {
    "key": "mp-seo-aeo-geo-ultimate",
    "kind": "skill",
    "name": "SEO-AEO-GEO Ultimate",
    "vendor": "Community · Skills · oegeyilmaz9/seo-aeo-geo-ultimate",
    "description": "An autonomous SEO, AEO, GEO, and AI-search router that screens 27 evidence-first skills, executes every applicable specialist workflow, and returns one consolidated result.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-seo-aeo-geo-ultimate",
      "name": "SEO-AEO-GEO Ultimate",
      "description": "An autonomous SEO, AEO, GEO, and AI-search router that screens 27 evidence-first skills, executes every applicable specialist workflow, and returns one consolidated result.",
      "instructions": "Apply the \"SEO-AEO-GEO Ultimate\" plugin skill (oegeyilmaz9/seo-aeo-geo-ultimate · Skills): An autonomous SEO, AEO, GEO, and AI-search router that screens 27 evidence-first skills, executes every applicable specialist workflow, and returns one consolidated result.",
      "enabled": true
    }
  },
  {
    "key": "mp-active-memory",
    "kind": "skill",
    "name": "Active Memory",
    "vendor": "Community · Hooks & skills · klopyy/active-memory",
    "description": "Switch to a fresh Claude chat without losing a single rule, correction or number. /amhandoff writes a complete handoff file, and a code word plus checkpoints warn you when it is time to switch.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-active-memory",
      "name": "Active Memory",
      "description": "Switch to a fresh Claude chat without losing a single rule, correction or number. /amhandoff writes a complete handoff file, and a code word plus checkpoints warn you when it is time to switch.",
      "instructions": "Apply the \"Active Memory\" plugin skill (klopyy/active-memory · Hooks & skills): Switch to a fresh Claude chat without losing a single rule, correction or number. /amhandoff writes a complete handoff file, and a code word plus checkpoints warn you when it is time to switch.",
      "enabled": true
    }
  },
  {
    "key": "mp-claude-for-financial-advisors",
    "kind": "skill",
    "name": "Claude for Financial Advisors",
    "vendor": "Agents, connectors & skills · anthropics/claude-for-financial-advisors",
    "description": "Ready-to-run workflows for financial advisors in Claude Cowork, drawing live data from the tools their firm already uses through third-party connectors. The plugin holds no client data, and the advisor approves any write back to an external system. Claude gathers, organizes, summarizes, compares and presents information, while the advisor exercises judgment, makes the recommendation and gives the advice. For financial professional use only; not investment, legal, or tax advice.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-claude-for-financial-advisors",
      "name": "Claude for Financial Advisors",
      "description": "Ready-to-run workflows for financial advisors in Claude Cowork, drawing live data from the tools their firm already uses through third-party connectors. The plugin holds no client data, and the advisor approves any write back to an external",
      "instructions": "Apply the \"Claude for Financial Advisors\" plugin skill (anthropics/claude-for-financial-advisors · Agents, connectors & skills): Ready-to-run workflows for financial advisors in Claude Cowork, drawing live data from the tools their firm already uses through third-party connectors. The plugin holds no client data, and the advisor approves any write back to an external system. Claude gathers, organizes, summarizes, compares and presents information, while the advisor exercises judgment, makes the recommendation and gives the advice. For financial professional use only; not investment, legal, or tax advice.",
      "enabled": true
    }
  },
  {
    "key": "mp-research-desk",
    "kind": "skill",
    "name": "Research Desk",
    "vendor": "Community · Local MCP server, connector & skills · najikay/claude-research-skills",
    "description": "Research work you can stand behind: check that references are real, take faithful notes on a paper, compare papers, draft related work from your own sources, review a draft like a referee, decide between options with a weighted matrix, and get a judged second opinion. Says plainly what it could not verify.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-research-desk",
      "name": "Research Desk",
      "description": "Research work you can stand behind: check that references are real, take faithful notes on a paper, compare papers, draft related work from your own sources, review a draft like a referee, decide between options with a weighted matrix, and ",
      "instructions": "Apply the \"Research Desk\" plugin skill (najikay/claude-research-skills · Local MCP server, connector & skills): Research work you can stand behind: check that references are real, take faithful notes on a paper, compare papers, draft related work from your own sources, review a draft like a referee, decide between options with a weighted matrix, and get a judged second opinion. Says plainly what it could not verify.",
      "enabled": true
    }
  },
  {
    "key": "mp-unslop",
    "kind": "skill",
    "name": "unslop",
    "vendor": "Community · Skill · jlwin/unslop_ai",
    "description": "Writing guardrail against AI slop in German and English: word, rhythm and structure level, four modes, register profiles.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-unslop",
      "name": "unslop",
      "description": "Writing guardrail against AI slop in German and English: word, rhythm and structure level, four modes, register profiles.",
      "instructions": "Apply the \"unslop\" plugin skill (jlwin/unslop_ai · Skill): Writing guardrail against AI slop in German and English: word, rhythm and structure level, four modes, register profiles.",
      "enabled": true
    }
  },
  {
    "key": "mp-mobbin",
    "kind": "skill",
    "name": "Mobbin",
    "vendor": "Connector & skills · By Mobbin",
    "description": "Give your AI agent 600,000+ real app screens, and the skills to use them. Includes the Mobbin MCP and a skill that redesigns your screen from patterns real apps ship, in your own design system, with the references behind every change.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-mobbin",
      "name": "Mobbin",
      "description": "Give your AI agent 600,000+ real app screens, and the skills to use them. Includes the Mobbin MCP and a skill that redesigns your screen from patterns real apps ship, in your own design system, with the references behind every change.",
      "instructions": "Apply the \"Mobbin\" plugin skill (By Mobbin · Connector & skills): Give your AI agent 600,000+ real app screens, and the skills to use them. Includes the Mobbin MCP and a skill that redesigns your screen from patterns real apps ship, in your own design system, with the references behind every change.",
      "enabled": true
    }
  },
  {
    "key": "mp-ffmpeg-llm",
    "kind": "skill",
    "name": "ffmpeg-llm",
    "vendor": "Community · Agent, command & skill · rendi-api/ffmpeg-llm",
    "description": "Helps Claude Code generate accurate, efficient FFmpeg commands from natural-language descriptions.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ffmpeg-llm",
      "name": "ffmpeg-llm",
      "description": "Helps Claude Code generate accurate, efficient FFmpeg commands from natural-language descriptions.",
      "instructions": "Apply the \"ffmpeg-llm\" plugin skill (rendi-api/ffmpeg-llm · Agent, command & skill): Helps Claude Code generate accurate, efficient FFmpeg commands from natural-language descriptions.",
      "enabled": true
    }
  },
  {
    "key": "mp-anti-ai-writing",
    "kind": "skill",
    "name": "anti-ai-writing",
    "vendor": "Community · Skill · avectats7/anti-ai-writing",
    "description": "Edits any piece of writing to remove AI tells. Strips banned words, banned phrases, and banned structures (em dashes, the default rule of three, bullet lists with bold titles, formulaic transitions) at the sentence level, plus discourse-level tells that survive a surface edit (stated takeaways, single-track structure, manufactured closure, atmospheric openers). Includes a strict review mode that audits a draft and returns a verdict instead of a rewrite. Returns a clean rewrite plus a diagnosis",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-anti-ai-writing",
      "name": "anti-ai-writing",
      "description": "Edits any piece of writing to remove AI tells. Strips banned words, banned phrases, and banned structures (em dashes, the default rule of three, bullet lists with bold titles, formulaic transitions) at the sentence level, plus discourse-lev",
      "instructions": "Apply the \"anti-ai-writing\" plugin skill (avectats7/anti-ai-writing · Skill): Edits any piece of writing to remove AI tells. Strips banned words, banned phrases, and banned structures (em dashes, the default rule of three, bullet lists with bold titles, formulaic transitions) at the sentence level, plus discourse-level tells that survive a surface edit (stated takeaways, single-track structure, manufactured closure, atmospheric openers). Includes a strict review mode that audits a draft and returns a verdict instead of a rewrite. Returns a clean rewrite plus a diagnosis",
      "enabled": true
    }
  },
  {
    "key": "mp-enterprise-search",
    "kind": "skill",
    "name": "Enterprise Search",
    "vendor": "Connectors & skills · anthropics/knowledge-work-plugins",
    "description": "Search across all of your company's tools in one place. Find anything across email, chat, documents, and wikis without switching between apps.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-enterprise-search",
      "name": "Enterprise Search",
      "description": "Search across all of your company's tools in one place. Find anything across email, chat, documents, and wikis without switching between apps.",
      "instructions": "Apply the \"Enterprise Search\" plugin skill (anthropics/knowledge-work-plugins · Connectors & skills): Search across all of your company's tools in one place. Find anything across email, chat, documents, and wikis without switching between apps.",
      "enabled": true
    }
  },
  {
    "key": "mp-tubealfred-youtube",
    "kind": "skill",
    "name": "TubeAlfred YouTube",
    "vendor": "Community · Connector & skills · tubealfred/youtube-skills",
    "description": "YouTube transcripts, comments, channels, playlists, and evidence-backed audits. Fifteen skills over TubeAlfred's read-only YouTube API, each labelling what it observed, calculated, inferred, or could not fetch.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-tubealfred-youtube",
      "name": "TubeAlfred YouTube",
      "description": "YouTube transcripts, comments, channels, playlists, and evidence-backed audits. Fifteen skills over TubeAlfred's read-only YouTube API, each labelling what it observed, calculated, inferred, or could not fetch.",
      "instructions": "Apply the \"TubeAlfred YouTube\" plugin skill (tubealfred/youtube-skills · Connector & skills): YouTube transcripts, comments, channels, playlists, and evidence-backed audits. Fifteen skills over TubeAlfred's read-only YouTube API, each labelling what it observed, calculated, inferred, or could not fetch.",
      "enabled": true
    }
  },
  {
    "key": "mp-intuit-quickbooks",
    "kind": "skill",
    "name": "Intuit QuickBooks",
    "vendor": "Connector & skills · By Intuit",
    "description": "Do your QuickBooks Online bookkeeping in Claude. New to QuickBooks? Create your company right in Claude and connect your bank to get started. Categorize and match transactions, reconcile accounts, and run reports like P&L, balance sheet, cash flow and A/R and A/P aging. Create and send invoices, estimates and payment links, and record bills, expenses and payments, always with a preview and your confirmation first. Switch between companies in one conversation.",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-intuit-quickbooks",
      "name": "Intuit QuickBooks",
      "description": "Do your QuickBooks Online bookkeeping in Claude. New to QuickBooks? Create your company right in Claude and connect your bank to get started. Categorize and match transactions, reconcile accounts, and run reports like P&L, balance sheet, ca",
      "instructions": "Apply the \"Intuit QuickBooks\" plugin skill (By Intuit · Connector & skills): Do your QuickBooks Online bookkeeping in Claude. New to QuickBooks? Create your company right in Claude and connect your bank to get started. Categorize and match transactions, reconcile accounts, and run reports like P&L, balance sheet, cash flow and A/R and A/P aging. Create and send invoices, estimates and payment links, and record bills, expenses and payments, always with a preview and your confirmation first. Switch between companies in one conversation.",
      "enabled": true
    }
  },
  {
    "key": "mp-codesign",
    "kind": "skill",
    "name": "Codesign",
    "vendor": "Community · Local MCP server & skills · imgly/codesign",
    "description": "CoDesign gives AI agents like Claude Code, Codex and PI a real design engine for genuine, editable designs, not flat images. Bring in what you have: InDesign, Photoshop, PowerPoint and PDF files stay editable. Exports print PDFs (CMYK, bleed) and videos. Every design opens in a built-in editor for manual fixes. Runs on your machine, no account.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-codesign",
      "name": "Codesign",
      "description": "CoDesign gives AI agents like Claude Code, Codex and PI a real design engine for genuine, editable designs, not flat images. Bring in what you have: InDesign, Photoshop, PowerPoint and PDF files stay editable. Exports print PDFs (CMYK, blee",
      "instructions": "Apply the \"Codesign\" plugin skill (imgly/codesign · Local MCP server & skills): CoDesign gives AI agents like Claude Code, Codex and PI a real design engine for genuine, editable designs, not flat images. Bring in what you have: InDesign, Photoshop, PowerPoint and PDF files stay editable. Exports print PDFs (CMYK, bleed) and videos. Every design opens in a built-in editor for manual fixes. Runs on your machine, no account.",
      "enabled": true
    }
  },
  {
    "key": "mp-transcribe-so",
    "kind": "skill",
    "name": "transcribe-so",
    "vendor": "Community · Command, connector & skills · shsunmoonlee/transcribe-so-claude-plugin",
    "description": "Transcribe audio and video (YouTube, podcasts, uploads) into speaker-labelled transcripts with chapters, cited Q&A, word timings, subtitles, and hosted captioned clips, via the transcribe.so remote MCP server.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-transcribe-so",
      "name": "transcribe-so",
      "description": "Transcribe audio and video (YouTube, podcasts, uploads) into speaker-labelled transcripts with chapters, cited Q&A, word timings, subtitles, and hosted captioned clips, via the transcribe.so remote MCP server.",
      "instructions": "Apply the \"transcribe-so\" plugin skill (shsunmoonlee/transcribe-so-claude-plugin · Command, connector & skills): Transcribe audio and video (YouTube, podcasts, uploads) into speaker-labelled transcripts with chapters, cited Q&A, word timings, subtitles, and hosted captioned clips, via the transcribe.so remote MCP server.",
      "enabled": true
    }
  },
  {
    "key": "mp-audit-suite",
    "kind": "skill",
    "name": "audit-suite",
    "vendor": "Community · Skills · recusive/orbit-plugin",
    "description": "16 skills: 10 expert audit lenses + full-audit orchestrator + 5 bundled reference skills. Review plans and code through the eyes of Design, UX, Frontend, Backend, Structural, Repo, Production, DX, Performance, and Accessibility engineers. Includes emil-design-engineering, vercel-react-best-practices, web-animation-design, web-design-guidelines, and make-interfaces-feel-better — zero external dependencies.",
    "brandId": "vercel",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-audit-suite",
      "name": "audit-suite",
      "description": "16 skills: 10 expert audit lenses + full-audit orchestrator + 5 bundled reference skills. Review plans and code through the eyes of Design, UX, Frontend, Backend, Structural, Repo, Production, DX, Performance, and Accessibility engineers. I",
      "instructions": "Apply the \"audit-suite\" plugin skill (recusive/orbit-plugin · Skills): 16 skills: 10 expert audit lenses + full-audit orchestrator + 5 bundled reference skills. Review plans and code through the eyes of Design, UX, Frontend, Backend, Structural, Repo, Production, DX, Performance, and Accessibility engineers. Includes emil-design-engineering, vercel-react-best-practices, web-animation-design, web-design-guidelines, and make-interfaces-feel-better — zero external dependencies.",
      "enabled": true
    }
  },
  {
    "key": "mp-ui-consistency",
    "kind": "skill",
    "name": "ui-consistency",
    "vendor": "Community · Hook & skills · kamenkurtev/ui-consistency",
    "description": "Keeps new UI consistent with a project's existing pages. Your coding agent reads how they are built and writes new ones the same way.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ui-consistency",
      "name": "ui-consistency",
      "description": "Keeps new UI consistent with a project's existing pages. Your coding agent reads how they are built and writes new ones the same way.",
      "instructions": "Apply the \"ui-consistency\" plugin skill (kamenkurtev/ui-consistency · Hook & skills): Keeps new UI consistent with a project's existing pages. Your coding agent reads how they are built and writes new ones the same way.",
      "enabled": true
    }
  },
  {
    "key": "mp-caveman-mode-short-answers",
    "kind": "skill",
    "name": "Caveman Mode: Short Answers",
    "vendor": "Community · Command & skill · petrovicistefan/claude-code-plugins",
    "description": "Make Claude answer short and to the point: answer or code first, no filler, no repeated questions. A concise mode that saves reading time and output tokens.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-caveman-mode-short-answers",
      "name": "Caveman Mode: Short Answers",
      "description": "Make Claude answer short and to the point: answer or code first, no filler, no repeated questions. A concise mode that saves reading time and output tokens.",
      "instructions": "Apply the \"Caveman Mode: Short Answers\" plugin skill (petrovicistefan/claude-code-plugins · Command & skill): Make Claude answer short and to the point: answer or code first, no filler, no repeated questions. A concise mode that saves reading time and output tokens.",
      "enabled": true
    }
  },
  {
    "key": "mp-website-copywriting-positioning",
    "kind": "skill",
    "name": "Website Copywriting & Positioning",
    "vendor": "Community · Skills · grayskripko/marketing-skills",
    "description": "Conversion copywriting for your own small-business or SaaS website: edit, diagnose and rewrite SaaS landing page copy, a sales page, homepage headline, pricing or about page. Edited text first with every number, name and claim kept, a plain diagnosis of what is broken (positioning, value proposition or messaging) before any rewrite, claims checked against your evidence, page drafts from your facts, and a brand voice guide from your own writing. Proof, testimonials and urgency are never invented.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-website-copywriting-positioning",
      "name": "Website Copywriting & Positioning",
      "description": "Conversion copywriting for your own small-business or SaaS website: edit, diagnose and rewrite SaaS landing page copy, a sales page, homepage headline, pricing or about page. Edited text first with every number, name and claim kept, a plain",
      "instructions": "Apply the \"Website Copywriting & Positioning\" plugin skill (grayskripko/marketing-skills · Skills): Conversion copywriting for your own small-business or SaaS website: edit, diagnose and rewrite SaaS landing page copy, a sales page, homepage headline, pricing or about page. Edited text first with every number, name and claim kept, a plain diagnosis of what is broken (positioning, value proposition or messaging) before any rewrite, claims checked against your evidence, page drafts from your facts, and a brand voice guide from your own writing. Proof, testimonials and urgency are never invented.",
      "enabled": true
    }
  },
  {
    "key": "mp-runway-dev",
    "kind": "skill",
    "name": "Runway Dev",
    "vendor": "Connector & skills · By Runway",
    "description": "Get guidance for integrating video, image and audio generation with the Runway API and official SDKs. Connect to your Runway Dev account to inspect available models and task errors, manage Model Routers and existing real-time avatars, and inspect recorded routing decisions.",
    "brandId": "runway",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-runway-dev",
      "name": "Runway Dev",
      "description": "Get guidance for integrating video, image and audio generation with the Runway API and official SDKs. Connect to your Runway Dev account to inspect available models and task errors, manage Model Routers and existing real-time avatars, and i",
      "instructions": "Apply the \"Runway Dev\" plugin skill (By Runway · Connector & skills): Get guidance for integrating video, image and audio generation with the Runway API and official SDKs. Connect to your Runway Dev account to inspect available models and task errors, manage Model Routers and existing real-time avatars, and inspect recorded routing decisions.",
      "enabled": true
    }
  },
  {
    "key": "mp-writing-skills",
    "kind": "skill",
    "name": "Writing Skills",
    "vendor": "Skills · surendranb/writing-skills",
    "description": "21 production writing-style skills for AI agents: 14 measurable frameworks (plain language, ASD-STE100, AP journalism, GOV.UK, Microsoft style, Google SRE postmortems, Amazon PR/FAQ, de-AI) and 7 character voices, as portable SKILL.md files.",
    "brandId": "microsoft-365",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-writing-skills",
      "name": "Writing Skills",
      "description": "21 production writing-style skills for AI agents: 14 measurable frameworks (plain language, ASD-STE100, AP journalism, GOV.UK, Microsoft style, Google SRE postmortems, Amazon PR/FAQ, de-AI) and 7 character voices, as portable SKILL.md files",
      "instructions": "Apply the \"Writing Skills\" plugin skill (surendranb/writing-skills · Skills): 21 production writing-style skills for AI agents: 14 measurable frameworks (plain language, ASD-STE100, AP journalism, GOV.UK, Microsoft style, Google SRE postmortems, Amazon PR/FAQ, de-AI) and 7 character voices, as portable SKILL.md files.",
      "enabled": true
    }
  },
  {
    "key": "mp-founder-os",
    "kind": "skill",
    "name": "Founder OS",
    "vendor": "Community · Agents, commands & skills · impactbrussels/founderos",
    "description": "The open operating system for first-time founders: AI skills, flows, loops, and advisor agents spanning the whole founder journey - idea, validation, MVP, launch, fundraising, and operations. Theme-agnostic.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-founder-os",
      "name": "Founder OS",
      "description": "The open operating system for first-time founders: AI skills, flows, loops, and advisor agents spanning the whole founder journey - idea, validation, MVP, launch, fundraising, and operations. Theme-agnostic.",
      "instructions": "Apply the \"Founder OS\" plugin skill (impactbrussels/founderos · Agents, commands & skills): The open operating system for first-time founders: AI skills, flows, loops, and advisor agents spanning the whole founder journey - idea, validation, MVP, launch, fundraising, and operations. Theme-agnostic.",
      "enabled": true
    }
  },
  {
    "key": "mp-cellcog",
    "kind": "skill",
    "name": "CellCog",
    "vendor": "Community · Command, connector & skills · cellcog/cellcog-plugin",
    "description": "Powered by CellCog. Generate images, videos, PDFs, presentations, research reports, music, spreadsheets, 3D models, memes, diagrams, prototypes, game assets, stickers, and more — from natural language prompts. Any input, any deliverable.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cellcog",
      "name": "CellCog",
      "description": "Powered by CellCog. Generate images, videos, PDFs, presentations, research reports, music, spreadsheets, 3D models, memes, diagrams, prototypes, game assets, stickers, and more — from natural language prompts. Any input, any deliverable.",
      "instructions": "Apply the \"CellCog\" plugin skill (cellcog/cellcog-plugin · Command, connector & skills): Powered by CellCog. Generate images, videos, PDFs, presentations, research reports, music, spreadsheets, 3D models, memes, diagrams, prototypes, game assets, stickers, and more — from natural language prompts. Any input, any deliverable.",
      "enabled": true
    }
  },
  {
    "key": "mp-reverse-engineering",
    "kind": "skill",
    "name": "Reverse Engineering",
    "vendor": "Community · Skill · encidxvii/claude-reverse-engineering-skill",
    "description": "Reverse engineering skill for Claude Code and other AI coding agents.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-reverse-engineering",
      "name": "Reverse Engineering",
      "description": "Reverse engineering skill for Claude Code and other AI coding agents.",
      "instructions": "Apply the \"Reverse Engineering\" plugin skill (encidxvii/claude-reverse-engineering-skill · Skill): Reverse engineering skill for Claude Code and other AI coding agents.",
      "enabled": true
    }
  },
  {
    "key": "mp-commercial-legal",
    "kind": "skill",
    "name": "commercial-legal",
    "vendor": "Agents, connectors & skills · anthropics/claude-for-legal",
    "description": "Reviews vendor agreements, NDAs, and SaaS subscriptions against your sales-side or purchasing-side playbook, tracks renewals and cancel-by deadlines before they're missed, routes escalations to the right approver, and translates reviews into summaries business stakeholders will actually read.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-commercial-legal",
      "name": "commercial-legal",
      "description": "Reviews vendor agreements, NDAs, and SaaS subscriptions against your sales-side or purchasing-side playbook, tracks renewals and cancel-by deadlines before they're missed, routes escalations to the right approver, and translates reviews int",
      "instructions": "Apply the \"commercial-legal\" plugin skill (anthropics/claude-for-legal · Agents, connectors & skills): Reviews vendor agreements, NDAs, and SaaS subscriptions against your sales-side or purchasing-side playbook, tracks renewals and cancel-by deadlines before they're missed, routes escalations to the right approver, and translates reviews into summaries business stakeholders will actually read.",
      "enabled": true
    }
  },
  {
    "key": "mp-windsor-ai-ads-and-marketing-data",
    "kind": "skill",
    "name": "Windsor.ai Ads and Marketing Data",
    "vendor": "Hook & skills · branded-mayhem-collective-llc/humanize-kit",
    "description": "Analyze Instagram, Meta Ads (Facebook Ads), Google Ads, Google Analytics 4, YouTube, Search Console, TikTok, Google Business Profile and Facebook Pages in Claude, Cowork and Claude Code through Windsor.ai, along with LinkedIn, Shopify, Google Merchant Center, Amazon, Threads, Microsoft Ads, GoHighLevel, HubSpot, Salesforce, Stripe and the rest of Windsor.ai's 350+ sources, and make changes on many of them. Report on campaigns, keywords, search terms, quality score, impression share, ROAS and Agents, commands, connector & skills windsor-ai/claude-windsor-ai-plugin Adspirer icon Adspirer Cross-platform ad management for Google Ads, Meta Ads, TikTok Ads, and LinkedIn Ads. 91 tools for keyword research, campaign creation, performance analysis, and budget optimization. Agent, commands, connector & skills amekala/adspirer-mcp-plugin Humanize Kit Community AI pattern interrupter for Claude. Three skills — humanize, humanize-ig, voice-profiler — that build a voice fingerprint from your real writing and rewrite AI output to match it. Free + MIT. The free gateway to the paid Branded Mayhem skill lineup (https://brandedmayhem.com).",
    "brandId": "stripe",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-windsor-ai-ads-and-marketing-data",
      "name": "Windsor.ai Ads and Marketing Data",
      "description": "Analyze Instagram, Meta Ads (Facebook Ads), Google Ads, Google Analytics 4, YouTube, Search Console, TikTok, Google Business Profile and Facebook Pages in Claude, Cowork and Claude Code through Windsor.ai, along with LinkedIn, Shopify, Goog",
      "instructions": "Apply the \"Windsor.ai Ads and Marketing Data\" plugin skill (branded-mayhem-collective-llc/humanize-kit · Hook & skills): Analyze Instagram, Meta Ads (Facebook Ads), Google Ads, Google Analytics 4, YouTube, Search Console, TikTok, Google Business Profile and Facebook Pages in Claude, Cowork and Claude Code through Windsor.ai, along with LinkedIn, Shopify, Google Merchant Center, Amazon, Threads, Microsoft Ads, GoHighLevel, HubSpot, Salesforce, Stripe and the rest of Windsor.ai's 350+ sources, and make changes on many of them. Report on campaigns, keywords, search terms, quality score, impression share, ROAS and Agents, commands, connector & skills windsor-ai/claude-windsor-ai-plugin Adspirer icon Adspirer Cross-platform ad management for Google Ads, Meta Ads, TikTok Ads, and LinkedIn Ads. 91 tools for keyword research, campaign creation, performance analysis, and budget optimization. Agent, commands, connector & skills amekala/adspirer-mcp-plugin Humanize Kit Community AI pattern interrupter for Claude. Three skills — humanize, humanize-ig, voice-profiler — that build a voice fingerprint from your real writing and rewrite AI output to match it. Free + MIT. The free gateway to the paid Branded Mayhem skill lineup (https://brandedmayhem.com).",
      "enabled": true
    }
  },
  {
    "key": "mp-customer-support",
    "kind": "skill",
    "name": "Customer Support",
    "vendor": "Connectors & skills · anthropics/knowledge-work-plugins",
    "description": "Triage tickets, draft responses, escalate issues, and build your knowledge base. Research customer context and turn resolved issues into self-service content.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-customer-support",
      "name": "Customer Support",
      "description": "Triage tickets, draft responses, escalate issues, and build your knowledge base. Research customer context and turn resolved issues into self-service content.",
      "instructions": "Apply the \"Customer Support\" plugin skill (anthropics/knowledge-work-plugins · Connectors & skills): Triage tickets, draft responses, escalate issues, and build your knowledge base. Research customer context and turn resolved issues into self-service content.",
      "enabled": true
    }
  },
  {
    "key": "mp-wix-ai-website-builder-custom-domains",
    "kind": "skill",
    "name": "Wix: AI website builder & custom domains",
    "vendor": "Connector & skills · wix/skills",
    "description": "Build your entire site and buy a domain right from the chat. Just ask Wix for the website you want, including all the functionality you need, and get a complete, business-ready site generated for you in minutes. You can also connect the perfect custom domain to your site and manage everything seamlessly in one place. If you like, you can edit your site with your AI agent or inside the Wix Harmony editor using tons more AI tools and smooth drag and drop. For developers: build and deploy Wix apps",
    "brandId": "wix",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-wix-ai-website-builder-custom-domains",
      "name": "Wix: AI website builder & custom domains",
      "description": "Build your entire site and buy a domain right from the chat. Just ask Wix for the website you want, including all the functionality you need, and get a complete, business-ready site generated for you in minutes. You can also connect the per",
      "instructions": "Apply the \"Wix: AI website builder & custom domains\" plugin skill (wix/skills · Connector & skills): Build your entire site and buy a domain right from the chat. Just ask Wix for the website you want, including all the functionality you need, and get a complete, business-ready site generated for you in minutes. You can also connect the perfect custom domain to your site and manage everything seamlessly in one place. If you like, you can edit your site with your AI agent or inside the Wix Harmony editor using tons more AI tools and smooth drag and drop. For developers: build and deploy Wix apps",
      "enabled": true
    }
  },
  {
    "key": "mp-plugin-dev",
    "kind": "skill",
    "name": "plugin-dev",
    "vendor": "Agents, command & skills · anthropics/claude-plugins-official",
    "description": "Plugin development toolkit with skills for creating agents, commands, hooks, MCP integrations, and comprehensive plugin structure guidance",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-plugin-dev",
      "name": "plugin-dev",
      "description": "Plugin development toolkit with skills for creating agents, commands, hooks, MCP integrations, and comprehensive plugin structure guidance",
      "instructions": "Apply the \"plugin-dev\" plugin skill (anthropics/claude-plugins-official · Agents, command & skills): Plugin development toolkit with skills for creating agents, commands, hooks, MCP integrations, and comprehensive plugin structure guidance",
      "enabled": true
    }
  },
  {
    "key": "mp-linkedin-career-intelligence-rankedin",
    "kind": "skill",
    "name": "LinkedIn Career Intelligence - rankedin",
    "vendor": "Community · Connector & skills · attainmax/rankedin-plugin",
    "description": "Understand where you stand professionally and decide what to do next. Get direction on your next career move, a job search that isn't working, changing careers, AI changing your job, or building your professional reputation — right away, with no upload. Add your own LinkedIn data export for personal profile scores, strengths and gaps, peer comparison, AI resilience and network insight.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-linkedin-career-intelligence-rankedin",
      "name": "LinkedIn Career Intelligence - rankedin",
      "description": "Understand where you stand professionally and decide what to do next. Get direction on your next career move, a job search that isn't working, changing careers, AI changing your job, or building your professional reputation — right away, wi",
      "instructions": "Apply the \"LinkedIn Career Intelligence - rankedin\" plugin skill (attainmax/rankedin-plugin · Connector & skills): Understand where you stand professionally and decide what to do next. Get direction on your next career move, a job search that isn't working, changing careers, AI changing your job, or building your professional reputation — right away, with no upload. Add your own LinkedIn data export for personal profile scores, strengths and gaps, peer comparison, AI resilience and network insight.",
      "enabled": true
    }
  },
  {
    "key": "mp-pptx-deck-plugin",
    "kind": "skill",
    "name": "pptx-deck-plugin",
    "vendor": "Community · Skill · atomic-man007/pptx-deck-plugin",
    "description": "Create polished PowerPoint (.pptx) presentations from plain text. Brand-agnostic — auto-detects colors from .potx templates or picks a palette. Includes 7 slide patterns: title, flow diagram, cards, metrics, timeline, summary.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-pptx-deck-plugin",
      "name": "pptx-deck-plugin",
      "description": "Create polished PowerPoint (.pptx) presentations from plain text. Brand-agnostic — auto-detects colors from .potx templates or picks a palette. Includes 7 slide patterns: title, flow diagram, cards, metrics, timeline, summary.",
      "instructions": "Apply the \"pptx-deck-plugin\" plugin skill (atomic-man007/pptx-deck-plugin · Skill): Create polished PowerPoint (.pptx) presentations from plain text. Brand-agnostic — auto-detects colors from .potx templates or picks a palette. Includes 7 slide patterns: title, flow diagram, cards, metrics, timeline, summary.",
      "enabled": true
    }
  },
  {
    "key": "mp-hookify",
    "kind": "skill",
    "name": "hookify",
    "vendor": "Connector & skills · flodirka/cv-builder-plugin",
    "description": "Easily create hooks to prevent unwanted behaviors by analyzing conversation patterns Hooks, agent, commands & skill anthropics/claude-plugins-official CV Builder Community Draft, tailor, review, and rewrite resume content as canonical cv-builder/v1 Markdown, then open it in the browser-based CV Builder through the public MCP server. No account is required; editing and PDF export stay in the browser.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-hookify",
      "name": "hookify",
      "description": "Easily create hooks to prevent unwanted behaviors by analyzing conversation patterns Hooks, agent, commands & skill anthropics/claude-plugins-official CV Builder Community Draft, tailor, review, and rewrite resume content as canonical cv-bu",
      "instructions": "Apply the \"hookify\" plugin skill (flodirka/cv-builder-plugin · Connector & skills): Easily create hooks to prevent unwanted behaviors by analyzing conversation patterns Hooks, agent, commands & skill anthropics/claude-plugins-official CV Builder Community Draft, tailor, review, and rewrite resume content as canonical cv-builder/v1 Markdown, then open it in the browser-based CV Builder through the public MCP server. No account is required; editing and PDF export stay in the browser.",
      "enabled": true
    }
  },
  {
    "key": "mp-video-cleanup",
    "kind": "skill",
    "name": "Video Cleanup",
    "vendor": "Community · Skill · mehdi-ks/video-cleanup",
    "description": "Clean up speech audio (AI noise removal, loudness, stereo fixes) and picture quality in talking-head and demo videos, and add a logo watermark, name lower third and end card. Runs locally in Claude Code; needs Python and ffmpeg (Windows, macOS, Linux).",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-video-cleanup",
      "name": "Video Cleanup",
      "description": "Clean up speech audio (AI noise removal, loudness, stereo fixes) and picture quality in talking-head and demo videos, and add a logo watermark, name lower third and end card. Runs locally in Claude Code; needs Python and ffmpeg (Windows, ma",
      "instructions": "Apply the \"Video Cleanup\" plugin skill (mehdi-ks/video-cleanup · Skill): Clean up speech audio (AI noise removal, loudness, stereo fixes) and picture quality in talking-head and demo videos, and add a logo watermark, name lower third and end card. Runs locally in Claude Code; needs Python and ffmpeg (Windows, macOS, Linux).",
      "enabled": true
    }
  },
  {
    "key": "mp-21st",
    "kind": "skill",
    "name": "21st",
    "vendor": "Community · Connector & skill · 21st-dev/magic-mcp",
    "description": "Find UI components and themes, retrieve their code, and use hosted 21st AI when enabled.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-21st",
      "name": "21st",
      "description": "Find UI components and themes, retrieve their code, and use hosted 21st AI when enabled.",
      "instructions": "Apply the \"21st\" plugin skill (21st-dev/magic-mcp · Connector & skill): Find UI components and themes, retrieve their code, and use hosted 21st AI when enabled.",
      "enabled": true
    }
  },
  {
    "key": "mp-market-researcher",
    "kind": "skill",
    "name": "market-researcher",
    "vendor": "Agent & skills · anthropics/financial-services",
    "description": "Sector or theme to industry overview, competitive landscape, peer comps, and ideas shortlist",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-market-researcher",
      "name": "market-researcher",
      "description": "Sector or theme to industry overview, competitive landscape, peer comps, and ideas shortlist",
      "instructions": "Apply the \"market-researcher\" plugin skill (anthropics/financial-services · Agent & skills): Sector or theme to industry overview, competitive landscape, peer comps, and ideas shortlist",
      "enabled": true
    }
  },
  {
    "key": "mp-spritecook",
    "kind": "skill",
    "name": "SpriteCook",
    "vendor": "Community · Connector & skills · spritecook/claude-plugin",
    "description": "Generate sprites, cohesive UI kits, textures, and short animations in Claude with SpriteCook's guided game-art workflows.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-spritecook",
      "name": "SpriteCook",
      "description": "Generate sprites, cohesive UI kits, textures, and short animations in Claude with SpriteCook's guided game-art workflows.",
      "instructions": "Apply the \"SpriteCook\" plugin skill (spritecook/claude-plugin · Connector & skills): Generate sprites, cohesive UI kits, textures, and short animations in Claude with SpriteCook's guided game-art workflows.",
      "enabled": true
    }
  },
  {
    "key": "mp-research-superpowers",
    "kind": "skill",
    "name": "research-superpowers",
    "vendor": "Community · Hook, agents & skills · leiverkus/research-superpowers",
    "description": "Skill-driven research workflow for Claude Code and Cowork: idea → literature → ingest → analysis → draft → peer-review → publication. Methodology-aware (hermeneutic / quantitative / mixed). Focus-driven ingest: source pages capture project-specific extraction (claims relevant to a research focus), not generic summaries. MCP-aware: optional dao-paper-search-mcp + dao-searxng-mcp integration for verified citations and source-class detection. Click-friendly install via the scaffold-research-project",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-research-superpowers",
      "name": "research-superpowers",
      "description": "Skill-driven research workflow for Claude Code and Cowork: idea → literature → ingest → analysis → draft → peer-review → publication. Methodology-aware (hermeneutic / quantitative / mixed). Focus-driven ingest: source pages capture project-",
      "instructions": "Apply the \"research-superpowers\" plugin skill (leiverkus/research-superpowers · Hook, agents & skills): Skill-driven research workflow for Claude Code and Cowork: idea → literature → ingest → analysis → draft → peer-review → publication. Methodology-aware (hermeneutic / quantitative / mixed). Focus-driven ingest: source pages capture project-specific extraction (claims relevant to a research focus), not generic summaries. MCP-aware: optional dao-paper-search-mcp + dao-searxng-mcp integration for verified citations and source-class detection. Click-friendly install via the scaffold-research-project",
      "enabled": true
    }
  },
  {
    "key": "mp-claude-for-manufacturing",
    "kind": "skill",
    "name": "Claude for Manufacturing",
    "vendor": "Connector & skills · By Anthropic",
    "description": "The manufacturing plugin. Skills for the work a plant actually runs on: joining the exports and systems into one dataset, quoting make-to-order jobs from drawings, writing nonconformances and 8Ds, diagnosing breakdowns, and reporting the morning numbers. Works with Microsoft 365, Oracle NetSuite, Infor M3 and Autodesk Fusion once connected, connects anything else through custom-connector, and runs on scheduled file exports when a system has no connector at all. Install and then ask Claude to",
    "brandId": "microsoft-365",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-claude-for-manufacturing",
      "name": "Claude for Manufacturing",
      "description": "The manufacturing plugin. Skills for the work a plant actually runs on: joining the exports and systems into one dataset, quoting make-to-order jobs from drawings, writing nonconformances and 8Ds, diagnosing breakdowns, and reporting the mo",
      "instructions": "Apply the \"Claude for Manufacturing\" plugin skill (By Anthropic · Connector & skills): The manufacturing plugin. Skills for the work a plant actually runs on: joining the exports and systems into one dataset, quoting make-to-order jobs from drawings, writing nonconformances and 8Ds, diagnosing breakdowns, and reporting the morning numbers. Works with Microsoft 365, Oracle NetSuite, Infor M3 and Autodesk Fusion once connected, connects anything else through custom-connector, and runs on scheduled file exports when a system has no connector at all. Install and then ask Claude to",
      "enabled": true
    }
  },
  {
    "key": "mp-nimble",
    "kind": "skill",
    "name": "Nimble",
    "vendor": "Agents, connector & skills · hubspot/hubspot-mcp-plugins",
    "description": "Nimble web data toolkit — search, extract, map, crawl the web and work with structured data agents Agents, command, connector & skills nimbleway/agent-skills HubSpot Sales icon HubSpot Sales HubSpot sales workflows: contact import, call prep, daily brief, follow-up drafting, call logging, contact lookup, and pipeline overview",
    "brandId": "hubspot",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-nimble",
      "name": "Nimble",
      "description": "Nimble web data toolkit — search, extract, map, crawl the web and work with structured data agents Agents, command, connector & skills nimbleway/agent-skills HubSpot Sales icon HubSpot Sales HubSpot sales workflows: contact import, call pre",
      "instructions": "Apply the \"Nimble\" plugin skill (hubspot/hubspot-mcp-plugins · Agents, connector & skills): Nimble web data toolkit — search, extract, map, crawl the web and work with structured data agents Agents, command, connector & skills nimbleway/agent-skills HubSpot Sales icon HubSpot Sales HubSpot sales workflows: contact import, call prep, daily brief, follow-up drafting, call logging, contact lookup, and pipeline overview",
      "enabled": true
    }
  },
  {
    "key": "mp-resend",
    "kind": "skill",
    "name": "resend",
    "vendor": "Connector & skills · resend/resend-skills",
    "description": "Send and receive emails, build with React Email, follow deliverability best practices",
    "brandId": "resend",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-resend",
      "name": "resend",
      "description": "Send and receive emails, build with React Email, follow deliverability best practices",
      "instructions": "Apply the \"resend\" plugin skill (resend/resend-skills · Connector & skills): Send and receive emails, build with React Email, follow deliverability best practices",
      "enabled": true
    }
  },
  {
    "key": "mp-job-hunt-copilot-india",
    "kind": "skill",
    "name": "Job Hunt Copilot (India)",
    "vendor": "Community · Agent, commands & skills · chavan-omkar/job-hunt-copilot",
    "description": "Finds jobs posted in the last 48 hours at product companies across Indeed, LinkedIn, Naukri, Instahyre, Hirist and Workday career sites, then tailors an ATS-friendly resume (DOCX + PDF) for each role with a keyword match report, cover letter and recruiter messages. Never fabricates experience.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-job-hunt-copilot-india",
      "name": "Job Hunt Copilot (India)",
      "description": "Finds jobs posted in the last 48 hours at product companies across Indeed, LinkedIn, Naukri, Instahyre, Hirist and Workday career sites, then tailors an ATS-friendly resume (DOCX + PDF) for each role with a keyword match report, cover lette",
      "instructions": "Apply the \"Job Hunt Copilot (India)\" plugin skill (chavan-omkar/job-hunt-copilot · Agent, commands & skills): Finds jobs posted in the last 48 hours at product companies across Indeed, LinkedIn, Naukri, Instahyre, Hirist and Workday career sites, then tailors an ATS-friendly resume (DOCX + PDF) for each role with a keyword match report, cover letter and recruiter messages. Never fabricates experience.",
      "enabled": true
    }
  },
  {
    "key": "mp-superme",
    "kind": "skill",
    "name": "SuperMe",
    "vendor": "Connector & skills · By SuperMe",
    "description": "Think it through with the people who’ve done the work. SuperMe brings perspectives from top operator profiles across product, growth, and marketing. Ask for advice, ideas, or feedback, and you’ll see constructive pushback, key context, and relevant trade-offs debated in real time by the actual people who’ve done the work—not just a single, summarized chat response.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-superme",
      "name": "SuperMe",
      "description": "Think it through with the people who’ve done the work. SuperMe brings perspectives from top operator profiles across product, growth, and marketing. Ask for advice, ideas, or feedback, and you’ll see constructive pushback, key context, and ",
      "instructions": "Apply the \"SuperMe\" plugin skill (By SuperMe · Connector & skills): Think it through with the people who’ve done the work. SuperMe brings perspectives from top operator profiles across product, growth, and marketing. Ask for advice, ideas, or feedback, and you’ll see constructive pushback, key context, and relevant trade-offs debated in real time by the actual people who’ve done the work—not just a single, summarized chat response.",
      "enabled": true
    }
  },
  {
    "key": "mp-revit-bim",
    "kind": "skill",
    "name": "revit-bim",
    "vendor": "Community · Hooks, agents & skills · utopia5327/revit-bim",
    "description": "Connect Claude to Autodesk Revit and Dynamo. Generate ready-to-run Dynamo Python scripts, query model data, detect clashes, audit model health, manage parameters, create schedules, export IFC, and automate full BIM workflows — all from plain language.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-revit-bim",
      "name": "revit-bim",
      "description": "Connect Claude to Autodesk Revit and Dynamo. Generate ready-to-run Dynamo Python scripts, query model data, detect clashes, audit model health, manage parameters, create schedules, export IFC, and automate full BIM workflows — all from plai",
      "instructions": "Apply the \"revit-bim\" plugin skill (utopia5327/revit-bim · Hooks, agents & skills): Connect Claude to Autodesk Revit and Dynamo. Generate ready-to-run Dynamo Python scripts, query model data, detect clashes, audit model health, manage parameters, create schedules, export IFC, and automate full BIM workflows — all from plain language.",
      "enabled": true
    }
  },
  {
    "key": "mp-claude-education-skills-library",
    "kind": "skill",
    "name": "Claude Education Skills Library",
    "vendor": "Community · Skills · garethmanning/claude-education-skills",
    "description": "165 evidence-based pedagogical skills for educators. Curriculum design, assessment, learning science, wellbeing, professional learning, historical thinking, and more.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-claude-education-skills-library",
      "name": "Claude Education Skills Library",
      "description": "165 evidence-based pedagogical skills for educators. Curriculum design, assessment, learning science, wellbeing, professional learning, historical thinking, and more.",
      "instructions": "Apply the \"Claude Education Skills Library\" plugin skill (garethmanning/claude-education-skills · Skills): 165 evidence-based pedagogical skills for educators. Curriculum design, assessment, learning science, wellbeing, professional learning, historical thinking, and more.",
      "enabled": true
    }
  },
  {
    "key": "mp-supermatt",
    "kind": "skill",
    "name": "SuperMatt",
    "vendor": "Community · Skills · svyatov/supermatt",
    "description": "The best of Matt Pocock's Skills, Superpowers, and Compound Engineering. One complete, simple, supercharged SDLC system for your coding agent.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-supermatt",
      "name": "SuperMatt",
      "description": "The best of Matt Pocock's Skills, Superpowers, and Compound Engineering. One complete, simple, supercharged SDLC system for your coding agent.",
      "instructions": "Apply the \"SuperMatt\" plugin skill (svyatov/supermatt · Skills): The best of Matt Pocock's Skills, Superpowers, and Compound Engineering. One complete, simple, supercharged SDLC system for your coding agent.",
      "enabled": true
    }
  },
  {
    "key": "mp-brand-studio",
    "kind": "skill",
    "name": "brand-studio",
    "vendor": "Community · Skills · israelmusondaayliffe/plugins",
    "description": "Brand strategy, briefs, identity systems, and brand reviews for your current brand or a named brand, independent of image prompting.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-brand-studio",
      "name": "brand-studio",
      "description": "Brand strategy, briefs, identity systems, and brand reviews for your current brand or a named brand, independent of image prompting.",
      "instructions": "Apply the \"brand-studio\" plugin skill (israelmusondaayliffe/plugins · Skills): Brand strategy, briefs, identity systems, and brand reviews for your current brand or a named brand, independent of image prompting.",
      "enabled": true
    }
  },
  {
    "key": "mp-dashboard-design",
    "kind": "skill",
    "name": "Dashboard Design",
    "vendor": "Community · Commands, connector & skills · uxkin/agent",
    "description": "Design and build dashboards and admin panels people can actually read: a clear layout and navigation, the few numbers that matter on top, charts and tables that fit the data, filters, and loading, empty and error states, checked on desktop and phone. Optional: the UXKIN MCP server for real app screens and design systems from real SaaS websites.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-dashboard-design",
      "name": "Dashboard Design",
      "description": "Design and build dashboards and admin panels people can actually read: a clear layout and navigation, the few numbers that matter on top, charts and tables that fit the data, filters, and loading, empty and error states, checked on desktop ",
      "instructions": "Apply the \"Dashboard Design\" plugin skill (uxkin/agent · Commands, connector & skills): Design and build dashboards and admin panels people can actually read: a clear layout and navigation, the few numbers that matter on top, charts and tables that fit the data, filters, and loading, empty and error states, checked on desktop and phone. Optional: the UXKIN MCP server for real app screens and design systems from real SaaS websites.",
      "enabled": true
    }
  },
  {
    "key": "mp-lovable",
    "kind": "skill",
    "name": "Lovable",
    "vendor": "Commands, connector & skills · lovablelabs/mcp",
    "description": "Build, run and grow real apps from Claude with Lovable. Bundles the official Lovable MCP server (remote, OAuth 2.1) with 13 skills: launch pages, a CRM filled with lookalike customers, research and hiring trackers, plain-language answers from an app's live database, a workspace security review, root-cause fixes shipped live, and idea, spreadsheet or Claude Design to a working app. Every skill asks before spending credits and before publishing.",
    "brandId": "lovable",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-lovable",
      "name": "Lovable",
      "description": "Build, run and grow real apps from Claude with Lovable. Bundles the official Lovable MCP server (remote, OAuth 2.1) with 13 skills: launch pages, a CRM filled with lookalike customers, research and hiring trackers, plain-language answers fr",
      "instructions": "Apply the \"Lovable\" plugin skill (lovablelabs/mcp · Commands, connector & skills): Build, run and grow real apps from Claude with Lovable. Bundles the official Lovable MCP server (remote, OAuth 2.1) with 13 skills: launch pages, a CRM filled with lookalike customers, research and hiring trackers, plain-language answers from an app's live database, a workspace security review, root-cause fixes shipped live, and idea, spreadsheet or Claude Design to a working app. Every skill asks before spending credits and before publishing.",
      "enabled": true
    }
  },
  {
    "key": "mp-litigation-legal",
    "kind": "skill",
    "name": "litigation-legal",
    "vendor": "Agent, connectors & skills · anthropics/claude-for-legal",
    "description": "Manages the litigation portfolio — matters, deadlines, holds, demands, outside counsel — and does the work: claim charts (patent and civil), chronologies, depo prep, privilege logs, brief drafting. Adapts to how you work litigation: in-house, firm, or solo.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-litigation-legal",
      "name": "litigation-legal",
      "description": "Manages the litigation portfolio — matters, deadlines, holds, demands, outside counsel — and does the work: claim charts (patent and civil), chronologies, depo prep, privilege logs, brief drafting. Adapts to how you work litigation: in-hous",
      "instructions": "Apply the \"litigation-legal\" plugin skill (anthropics/claude-for-legal · Agent, connectors & skills): Manages the litigation portfolio — matters, deadlines, holds, demands, outside counsel — and does the work: claim charts (patent and civil), chronologies, depo prep, privilege logs, brief drafting. Adapts to how you work litigation: in-house, firm, or solo.",
      "enabled": true
    }
  },
  {
    "key": "mp-ip-legal",
    "kind": "skill",
    "name": "ip-legal",
    "vendor": "Agent, connectors & skills · anthropics/claude-for-legal",
    "description": "Runs first-pass trademark clearance and freedom-to-operate triage, screens invention disclosures for initial patentability, drafts and triages cease-and-desist letters and DMCA takedowns (send and respond), checks open source compliance, reviews IP clauses, and tracks registrations and renewal deadlines.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ip-legal",
      "name": "ip-legal",
      "description": "Runs first-pass trademark clearance and freedom-to-operate triage, screens invention disclosures for initial patentability, drafts and triages cease-and-desist letters and DMCA takedowns (send and respond), checks open source compliance, re",
      "instructions": "Apply the \"ip-legal\" plugin skill (anthropics/claude-for-legal · Agent, connectors & skills): Runs first-pass trademark clearance and freedom-to-operate triage, screens invention disclosures for initial patentability, drafts and triages cease-and-desist letters and DMCA takedowns (send and respond), checks open source compliance, reviews IP clauses, and tracks registrations and renewal deadlines.",
      "enabled": true
    }
  },
  {
    "key": "mp-agentic-council",
    "kind": "skill",
    "name": "agentic-council",
    "vendor": "Community · Agents, commands & skills · dtsong/agentic-council",
    "description": "Convene 20 agentic specialists on your hardest engineering problems. Distinct perspectives, unified design, actionable plans, every decision tracked. Ships sibling councils for finance, people, and revenue under their own slash commands.",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-agentic-council",
      "name": "agentic-council",
      "description": "Convene 20 agentic specialists on your hardest engineering problems. Distinct perspectives, unified design, actionable plans, every decision tracked. Ships sibling councils for finance, people, and revenue under their own slash commands.",
      "instructions": "Apply the \"agentic-council\" plugin skill (dtsong/agentic-council · Agents, commands & skills): Convene 20 agentic specialists on your hardest engineering problems. Distinct perspectives, unified design, actionable plans, every decision tracked. Ships sibling councils for finance, people, and revenue under their own slash commands.",
      "enabled": true
    }
  },
  {
    "key": "mp-vibe-prospecting",
    "kind": "skill",
    "name": "Vibe Prospecting",
    "vendor": "Command & skill · explorium-ai/vibeprospecting-plugin",
    "description": "Vibe Prospecting connects Claude to live B2B company and contact data so users can search, match, enrich, filter, and export prospects at scale. It turns natural-language requests into structured GTM workflows for lead generation, CRM enrichment, company research, executive discovery, and multi-step prospecting automation inside Claude Cowork and Claude Code.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-vibe-prospecting",
      "name": "Vibe Prospecting",
      "description": "Vibe Prospecting connects Claude to live B2B company and contact data so users can search, match, enrich, filter, and export prospects at scale. It turns natural-language requests into structured GTM workflows for lead generation, CRM enric",
      "instructions": "Apply the \"Vibe Prospecting\" plugin skill (explorium-ai/vibeprospecting-plugin · Command & skill): Vibe Prospecting connects Claude to live B2B company and contact data so users can search, match, enrich, filter, and export prospects at scale. It turns natural-language requests into structured GTM workflows for lead generation, CRM enrichment, company research, executive discovery, and multi-step prospecting automation inside Claude Cowork and Claude Code.",
      "enabled": true
    }
  },
  {
    "key": "mp-posty-social-media-scheduler",
    "kind": "skill",
    "name": "Posty: Social Media Scheduler",
    "vendor": "Community · Connector & skill · norbertlevente/posty-agent",
    "description": "Social media scheduler for Claude: write, schedule and publish posts to Facebook, Instagram, X (Twitter), LinkedIn, TikTok, YouTube, Threads, Bluesky, Pinterest, Telegram, Discord and Slack, with a content calendar and photo and video uploads in full quality. Browser sign-in, no key.",
    "brandId": "discord",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-posty-social-media-scheduler",
      "name": "Posty: Social Media Scheduler",
      "description": "Social media scheduler for Claude: write, schedule and publish posts to Facebook, Instagram, X (Twitter), LinkedIn, TikTok, YouTube, Threads, Bluesky, Pinterest, Telegram, Discord and Slack, with a content calendar and photo and video uploa",
      "instructions": "Apply the \"Posty: Social Media Scheduler\" plugin skill (norbertlevente/posty-agent · Connector & skill): Social media scheduler for Claude: write, schedule and publish posts to Facebook, Instagram, X (Twitter), LinkedIn, TikTok, YouTube, Threads, Bluesky, Pinterest, Telegram, Discord and Slack, with a content calendar and photo and video uploads in full quality. Browser sign-in, no key.",
      "enabled": true
    }
  },
  {
    "key": "mp-vidiq",
    "kind": "skill",
    "name": "vidIQ",
    "vendor": "Agent, connector & skills · vid-io/vidiq-mcp",
    "description": "Use live vidIQ creator intelligence to research YouTube and short-form video, analyze performance, and make stronger content decisions.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-vidiq",
      "name": "vidIQ",
      "description": "Use live vidIQ creator intelligence to research YouTube and short-form video, analyze performance, and make stronger content decisions.",
      "instructions": "Apply the \"vidIQ\" plugin skill (vid-io/vidiq-mcp · Agent, connector & skills): Use live vidIQ creator intelligence to research YouTube and short-form video, analyze performance, and make stronger content decisions.",
      "enabled": true
    }
  },
  {
    "key": "mp-omniout-llm-retries-and-model-fallback",
    "kind": "skill",
    "name": "Omniout: LLM Retries and Model Fallback",
    "vendor": "Community · Command & skill · petrovicistefan/claude-code-plugins",
    "description": "Make your app's AI calls reliable: timeouts, retries with backoff, rate limit handling and fallback across OpenAI, Anthropic, Google and other models.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-omniout-llm-retries-and-model-fallback",
      "name": "Omniout: LLM Retries and Model Fallback",
      "description": "Make your app's AI calls reliable: timeouts, retries with backoff, rate limit handling and fallback across OpenAI, Anthropic, Google and other models.",
      "instructions": "Apply the \"Omniout: LLM Retries and Model Fallback\" plugin skill (petrovicistefan/claude-code-plugins · Command & skill): Make your app's AI calls reliable: timeouts, retries with backoff, rate limit handling and fallback across OpenAI, Anthropic, Google and other models.",
      "enabled": true
    }
  },
  {
    "key": "mp-obsidian-sync",
    "kind": "skill",
    "name": "obsidian-sync",
    "vendor": "Community · Command & skill · chenlei1700/obsidian-sync",
    "description": "Sync project markdown files to Obsidian vault for unified knowledge management. Supports symlink and copy modes.",
    "brandId": "obsidian",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-obsidian-sync",
      "name": "obsidian-sync",
      "description": "Sync project markdown files to Obsidian vault for unified knowledge management. Supports symlink and copy modes.",
      "instructions": "Apply the \"obsidian-sync\" plugin skill (chenlei1700/obsidian-sync · Command & skill): Sync project markdown files to Obsidian vault for unified knowledge management. Supports symlink and copy modes.",
      "enabled": true
    }
  },
  {
    "key": "mp-airtable",
    "kind": "skill",
    "name": "airtable",
    "vendor": "Connector & skills · airtable/skills",
    "description": "Airtable is the database and operations layer for your agents — whether running product, marketing, sales, ops, HR, or a custom business app. It combines structured data with multiplayer visual surfaces (grid, kanban, calendar, gallery, timeline) humans and agents share — plus sync integrations to Jira, Salesforce, Zendesk, Google Drive, and Databricks. Makes Claude fluent in Airtable: bases and schema, records, and collaboration UI. Bundles the official Airtable MCP server.",
    "brandId": "airtable",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-airtable",
      "name": "airtable",
      "description": "Airtable is the database and operations layer for your agents — whether running product, marketing, sales, ops, HR, or a custom business app. It combines structured data with multiplayer visual surfaces (grid, kanban, calendar, gallery, tim",
      "instructions": "Apply the \"airtable\" plugin skill (airtable/skills · Connector & skills): Airtable is the database and operations layer for your agents — whether running product, marketing, sales, ops, HR, or a custom business app. It combines structured data with multiplayer visual surfaces (grid, kanban, calendar, gallery, timeline) humans and agents share — plus sync integrations to Jira, Salesforce, Zendesk, Google Drive, and Databricks. Makes Claude fluent in Airtable: bases and schema, records, and collaboration UI. Bundles the official Airtable MCP server.",
      "enabled": true
    }
  },
  {
    "key": "mp-animatedwebs",
    "kind": "skill",
    "name": "AnimatedWebs",
    "vendor": "Community · Commands, connector & skills · iboss21/animatedwebs-claude",
    "description": "Build cinematic, animated websites from Claude Code: 1,600+ AnimatedWebs templates with live demos, cinematic video backgrounds, live WebGL gradients, animated UI components, design systems and Design Studio, through a 15-tool MCP server.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-animatedwebs",
      "name": "AnimatedWebs",
      "description": "Build cinematic, animated websites from Claude Code: 1,600+ AnimatedWebs templates with live demos, cinematic video backgrounds, live WebGL gradients, animated UI components, design systems and Design Studio, through a 15-tool MCP server.",
      "instructions": "Apply the \"AnimatedWebs\" plugin skill (iboss21/animatedwebs-claude · Commands, connector & skills): Build cinematic, animated websites from Claude Code: 1,600+ AnimatedWebs templates with live demos, cinematic video backgrounds, live WebGL gradients, animated UI components, design systems and Design Studio, through a 15-tool MCP server.",
      "enabled": true
    }
  },
  {
    "key": "mp-coderabbit",
    "kind": "skill",
    "name": "CodeRabbit",
    "vendor": "Hook, connector & skill · railwayapp/railway-skills",
    "description": "CodeRabbit is the governance and control layer for agentic software development helping developers trust AI written code. Agents, command, connector & skills coderabbitai/skills railway icon railway Railway agent skills and hosted MCP server for deploying, configuring, monitoring, and troubleshooting apps and infrastructure on Railway from Claude Code. Manage services, environments, deployments, databases, object storage, networking, and observability.",
    "brandId": "railway",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-coderabbit",
      "name": "CodeRabbit",
      "description": "CodeRabbit is the governance and control layer for agentic software development helping developers trust AI written code. Agents, command, connector & skills coderabbitai/skills railway icon railway Railway agent skills and hosted MCP serve",
      "instructions": "Apply the \"CodeRabbit\" plugin skill (railwayapp/railway-skills · Hook, connector & skill): CodeRabbit is the governance and control layer for agentic software development helping developers trust AI written code. Agents, command, connector & skills coderabbitai/skills railway icon railway Railway agent skills and hosted MCP server for deploying, configuring, monitoring, and troubleshooting apps and infrastructure on Railway from Claude Code. Manage services, environments, deployments, databases, object storage, networking, and observability.",
      "enabled": true
    }
  },
  {
    "key": "mp-twilio-developer-kit",
    "kind": "skill",
    "name": "twilio-developer-kit",
    "vendor": "Connector & skills · twilio/ai",
    "description": "Twilio Skills provide procedural knowledge for AI coding agents — which APIs to use, in what order, and what to avoid. Covers SMS, Voice, WhatsApp, Verify, SendGrid, Compliance, and 30+ products.",
    "brandId": "twilio",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-twilio-developer-kit",
      "name": "twilio-developer-kit",
      "description": "Twilio Skills provide procedural knowledge for AI coding agents — which APIs to use, in what order, and what to avoid. Covers SMS, Voice, WhatsApp, Verify, SendGrid, Compliance, and 30+ products.",
      "instructions": "Apply the \"twilio-developer-kit\" plugin skill (twilio/ai · Connector & skills): Twilio Skills provide procedural knowledge for AI coding agents — which APIs to use, in what order, and what to avoid. Covers SMS, Voice, WhatsApp, Verify, SendGrid, Compliance, and 30+ products.",
      "enabled": true
    }
  },
  {
    "key": "mp-bigdata-com",
    "kind": "skill",
    "name": "Bigdata.com",
    "vendor": "Connector & skills · bigdata-com/bigdata-plugins-marketplace",
    "description": "Official Bigdata.com plugin providing financial research, analytics, and intelligence tools powered by Bigdata MCP.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-bigdata-com",
      "name": "Bigdata.com",
      "description": "Official Bigdata.com plugin providing financial research, analytics, and intelligence tools powered by Bigdata MCP.",
      "instructions": "Apply the \"Bigdata.com\" plugin skill (bigdata-com/bigdata-plugins-marketplace · Connector & skills): Official Bigdata.com plugin providing financial research, analytics, and intelligence tools powered by Bigdata MCP.",
      "enabled": true
    }
  },
  {
    "key": "mp-backend-design",
    "kind": "skill",
    "name": "Backend Design",
    "vendor": "Community · Commands & skills · lohbrandt/ui-ux-behaves",
    "description": "Teaches Claude the reflexes of a senior backend engineer. Workflows, disciplines, and opinionated defaults for data modeling, migrations, queries, idempotency, error handling, observability, performance, security, authentication and authorization, debugging, and testing. Covers APIs, workers, CLIs, ETL, consumers, and cron jobs as first-class citizens. Hook, agents, commands & skills sheitabrk/backend-design UI/UX Behaves Community A design-system-agnostic UI/UX rule suite for software people depend on: every screen state gets a behave key (table.noResults, field.invalid, action.undo) with rules for accessibility, responsiveness and copy, grounded in Norman, Nielsen, Gestalt and UX writing, and free of deceptive patterns.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-backend-design",
      "name": "Backend Design",
      "description": "Teaches Claude the reflexes of a senior backend engineer. Workflows, disciplines, and opinionated defaults for data modeling, migrations, queries, idempotency, error handling, observability, performance, security, authentication and authori",
      "instructions": "Apply the \"Backend Design\" plugin skill (lohbrandt/ui-ux-behaves · Commands & skills): Teaches Claude the reflexes of a senior backend engineer. Workflows, disciplines, and opinionated defaults for data modeling, migrations, queries, idempotency, error handling, observability, performance, security, authentication and authorization, debugging, and testing. Covers APIs, workers, CLIs, ETL, consumers, and cron jobs as first-class citizens. Hook, agents, commands & skills sheitabrk/backend-design UI/UX Behaves Community A design-system-agnostic UI/UX rule suite for software people depend on: every screen state gets a behave key (table.noResults, field.invalid, action.undo) with rules for accessibility, responsiveness and copy, grounded in Norman, Nielsen, Gestalt and UX writing, and free of deceptive patterns.",
      "enabled": true
    }
  },
  {
    "key": "mp-prompt-sharpener",
    "kind": "skill",
    "name": "Prompt Sharpener",
    "vendor": "Community · Hook & skill · deezlesince74/prompt-sharpener",
    "description": "Rewrites every request into a clear, complete prompt and shows it before Claude starts work, with the guesses it made listed underneath. Behind the scenes, it checks outside facts like versions, prices, commands and limits against current sources, and flags only the ones it couldn't confirm.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-prompt-sharpener",
      "name": "Prompt Sharpener",
      "description": "Rewrites every request into a clear, complete prompt and shows it before Claude starts work, with the guesses it made listed underneath. Behind the scenes, it checks outside facts like versions, prices, commands and limits against current s",
      "instructions": "Apply the \"Prompt Sharpener\" plugin skill (deezlesince74/prompt-sharpener · Hook & skill): Rewrites every request into a clear, complete prompt and shows it before Claude starts work, with the guesses it made listed underneath. Behind the scenes, it checks outside facts like versions, prices, commands and limits against current sources, and flags only the ones it couldn't confirm.",
      "enabled": true
    }
  },
  {
    "key": "mp-kordoc",
    "kind": "skill",
    "name": "kordoc",
    "vendor": "Community · Skill · chrisryugj/kordoc",
    "description": "Parse, generate, fill, patch, compare, validate, and render Korean official documents (HWP 3.x/5.x, HWPX, HWPML, PDF, DOCX, XLS/XLSX) in Claude — 공문서 프리셋 생성, 서식 보존 빈칸 채우기, 라운드트립 패치, 조판 SVG 렌더. Powered by the kordoc npm CLI/MCP — no Hancom Office required.",
    "brandId": "render",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-kordoc",
      "name": "kordoc",
      "description": "Parse, generate, fill, patch, compare, validate, and render Korean official documents (HWP 3.x/5.x, HWPX, HWPML, PDF, DOCX, XLS/XLSX) in Claude — 공문서 프리셋 생성, 서식 보존 빈칸 채우기, 라운드트립 패치, 조판 SVG 렌더. Powered by the kordoc npm CLI/MCP — no Hancom O",
      "instructions": "Apply the \"kordoc\" plugin skill (chrisryugj/kordoc · Skill): Parse, generate, fill, patch, compare, validate, and render Korean official documents (HWP 3.x/5.x, HWPX, HWPML, PDF, DOCX, XLS/XLSX) in Claude — 공문서 프리셋 생성, 서식 보존 빈칸 채우기, 라운드트립 패치, 조판 SVG 렌더. Powered by the kordoc npm CLI/MCP — no Hancom Office required.",
      "enabled": true
    }
  },
  {
    "key": "mp-krea",
    "kind": "skill",
    "name": "Krea",
    "vendor": "Connector & skills · krea-ai/skills",
    "description": "Krea AI skills: generation workflows, marketing creative, product motion, and packaging design.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-krea",
      "name": "Krea",
      "description": "Krea AI skills: generation workflows, marketing creative, product motion, and packaging design.",
      "instructions": "Apply the \"Krea\" plugin skill (krea-ai/skills · Connector & skills): Krea AI skills: generation workflows, marketing creative, product motion, and packaging design.",
      "enabled": true
    }
  },
  {
    "key": "mp-dropbox",
    "kind": "skill",
    "name": "Dropbox",
    "vendor": "Connector & skills · dropbox/dropbox-ai-plugins",
    "description": "The Dropbox plugin for Claude connects your Dropbox files directly to Claude, so you can search, organize, save generated content, and create sharing links without switching tools. It respects your existing Dropbox permissions, and Claude only works with files you already have access to.",
    "brandId": "dropbox",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-dropbox",
      "name": "Dropbox",
      "description": "The Dropbox plugin for Claude connects your Dropbox files directly to Claude, so you can search, organize, save generated content, and create sharing links without switching tools. It respects your existing Dropbox permissions, and Claude o",
      "instructions": "Apply the \"Dropbox\" plugin skill (dropbox/dropbox-ai-plugins · Connector & skills): The Dropbox plugin for Claude connects your Dropbox files directly to Claude, so you can search, organize, save generated content, and create sharing links without switching tools. It respects your existing Dropbox permissions, and Claude only works with files you already have access to.",
      "enabled": true
    }
  },
  {
    "key": "mp-local-whisper",
    "kind": "skill",
    "name": "Local Whisper",
    "vendor": "Community · Skill · orihuelaconde/local-whisper-mcp",
    "description": "Skill for the Local Whisper MCP server: tells Claude how to transcribe audio and video with Whisper on your computer, and how to connect the server when it isn't reachable",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-local-whisper",
      "name": "Local Whisper",
      "description": "Skill for the Local Whisper MCP server: tells Claude how to transcribe audio and video with Whisper on your computer, and how to connect the server when it isn't reachable",
      "instructions": "Apply the \"Local Whisper\" plugin skill (orihuelaconde/local-whisper-mcp · Skill): Skill for the Local Whisper MCP server: tells Claude how to transcribe audio and video with Whisper on your computer, and how to connect the server when it isn't reachable",
      "enabled": true
    }
  },
  {
    "key": "mp-teach-me",
    "kind": "skill",
    "name": "Teach Me",
    "vendor": "Community · Skill · ahmed3bead/teach-me",
    "description": "Adaptive, evidence-backed teaching in English and simplified Modern Standard Arabic.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-teach-me",
      "name": "Teach Me",
      "description": "Adaptive, evidence-backed teaching in English and simplified Modern Standard Arabic.",
      "instructions": "Apply the \"Teach Me\" plugin skill (ahmed3bead/teach-me · Skill): Adaptive, evidence-backed teaching in English and simplified Modern Standard Arabic.",
      "enabled": true
    }
  },
  {
    "key": "mp-render",
    "kind": "skill",
    "name": "Render",
    "vendor": "Commands, connector & skills · video-db/skills",
    "description": "Deploy, debug, and monitor applications on Render. Includes skills, an agent, slash commands, a render.yaml validation hook, and the Render MCP server preconfigured over OAuth. Hook, agent, commands, connector & skills render-oss/render-plugin-claude-code VideoDB icon VideoDB Edit, clip, subtitle and search videos. The VideoDB server uploads media, creates shareable playback/download links, switches collections between public and private, sends webhook alerts and feedback, and can permanently delete media, collections and analysis data. Processing and GPU sandbox compute use account credits. Desktop screen/audio capture requires a local desktop app on macOS or Windows; it is unavailable through web/mobile chat or the hosted connector. Live monitoring and capture",
    "brandId": "render",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-render",
      "name": "Render",
      "description": "Deploy, debug, and monitor applications on Render. Includes skills, an agent, slash commands, a render.yaml validation hook, and the Render MCP server preconfigured over OAuth. Hook, agent, commands, connector & skills render-oss/render-plu",
      "instructions": "Apply the \"Render\" plugin skill (video-db/skills · Commands, connector & skills): Deploy, debug, and monitor applications on Render. Includes skills, an agent, slash commands, a render.yaml validation hook, and the Render MCP server preconfigured over OAuth. Hook, agent, commands, connector & skills render-oss/render-plugin-claude-code VideoDB icon VideoDB Edit, clip, subtitle and search videos. The VideoDB server uploads media, creates shareable playback/download links, switches collections between public and private, sends webhook alerts and feedback, and can permanently delete media, collections and analysis data. Processing and GPU sandbox compute use account credits. Desktop screen/audio capture requires a local desktop app on macOS or Windows; it is unavailable through web/mobile chat or the hosted connector. Live monitoring and capture",
      "enabled": true
    }
  },
  {
    "key": "mp-zapier",
    "kind": "skill",
    "name": "Zapier",
    "vendor": "Connector & skills · zapier/zapier-mcp",
    "description": "Connect 8,000+ apps to your AI workflow. Discover, enable, and execute Zapier actions directly from your client.",
    "brandId": "zapier",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-zapier",
      "name": "Zapier",
      "description": "Connect 8,000+ apps to your AI workflow. Discover, enable, and execute Zapier actions directly from your client.",
      "instructions": "Apply the \"Zapier\" plugin skill (zapier/zapier-mcp · Connector & skills): Connect 8,000+ apps to your AI workflow. Discover, enable, and execute Zapier actions directly from your client.",
      "enabled": true
    }
  },
  {
    "key": "mp-mcp-server-dev",
    "kind": "skill",
    "name": "mcp-server-dev",
    "vendor": "Skills · anthropics/claude-plugins-official",
    "description": "Skills for designing and building MCP servers that work seamlessly with Claude — guides you through deployment models (remote HTTP, MCPB, local), tool design patterns, auth, and interactive MCP apps.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-mcp-server-dev",
      "name": "mcp-server-dev",
      "description": "Skills for designing and building MCP servers that work seamlessly with Claude — guides you through deployment models (remote HTTP, MCPB, local), tool design patterns, auth, and interactive MCP apps.",
      "instructions": "Apply the \"mcp-server-dev\" plugin skill (anthropics/claude-plugins-official · Skills): Skills for designing and building MCP servers that work seamlessly with Claude — guides you through deployment models (remote HTTP, MCPB, local), tool design patterns, auth, and interactive MCP apps.",
      "enabled": true
    }
  },
  {
    "key": "mp-supermetrics-ads-marketing-analytics",
    "kind": "skill",
    "name": "Supermetrics Ads & Marketing Analytics",
    "vendor": "Agent, connector & skills · supermetrics-public/claude-marketing-plugin",
    "description": "Google Ads, Meta Ads (Facebook, Instagram), GA4, TikTok Ads, LinkedIn Ads, Search Console, Shopify, HubSpot, 150+ more: advertising analytics, marketing reporting, PPC, paid social, SEO, organic social. Social media scheduling and posting: schedule social posts, reply to comments. Weekly reports, daily checks, audits and alerts: ROAS, search terms, wasted spend, budget pacing, ad fatigue. Agency client reports, dashboards, campaign management. Read-only analysis; changes need your OK.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-supermetrics-ads-marketing-analytics",
      "name": "Supermetrics Ads & Marketing Analytics",
      "description": "Google Ads, Meta Ads (Facebook, Instagram), GA4, TikTok Ads, LinkedIn Ads, Search Console, Shopify, HubSpot, 150+ more: advertising analytics, marketing reporting, PPC, paid social, SEO, organic social. Social media scheduling and posting: ",
      "instructions": "Apply the \"Supermetrics Ads & Marketing Analytics\" plugin skill (supermetrics-public/claude-marketing-plugin · Agent, connector & skills): Google Ads, Meta Ads (Facebook, Instagram), GA4, TikTok Ads, LinkedIn Ads, Search Console, Shopify, HubSpot, 150+ more: advertising analytics, marketing reporting, PPC, paid social, SEO, organic social. Social media scheduling and posting: schedule social posts, reply to comments. Weekly reports, daily checks, audits and alerts: ROAS, search terms, wasted spend, budget pacing, ad fatigue. Agency client reports, dashboards, campaign management. Read-only analysis; changes need your OK.",
      "enabled": true
    }
  },
  {
    "key": "mp-prompt-optimizer",
    "kind": "skill",
    "name": "Prompt Optimizer",
    "vendor": "Community · Skill · bitcompool/prompt-optimizer-claude-plugin",
    "description": "Turn a rough draft into a clear, ready-to-send prompt for any AI. Returns one improved prompt; never runs the task.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-prompt-optimizer",
      "name": "Prompt Optimizer",
      "description": "Turn a rough draft into a clear, ready-to-send prompt for any AI. Returns one improved prompt; never runs the task.",
      "instructions": "Apply the \"Prompt Optimizer\" plugin skill (bitcompool/prompt-optimizer-claude-plugin · Skill): Turn a rough draft into a clear, ready-to-send prompt for any AI. Returns one improved prompt; never runs the task.",
      "enabled": true
    }
  },
  {
    "key": "mp-management-consulting",
    "kind": "skill",
    "name": "management-consulting",
    "vendor": "Community · Skills · anotb/management-consulting-plugin",
    "description": "Analyze RFPs, develop proposals, apply strategic frameworks, and build implementation plans. Create executive deliverables for strategy, operations, and transformation engagements.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-management-consulting",
      "name": "management-consulting",
      "description": "Analyze RFPs, develop proposals, apply strategic frameworks, and build implementation plans. Create executive deliverables for strategy, operations, and transformation engagements.",
      "instructions": "Apply the \"management-consulting\" plugin skill (anotb/management-consulting-plugin · Skills): Analyze RFPs, develop proposals, apply strategic frameworks, and build implementation plans. Create executive deliverables for strategy, operations, and transformation engagements.",
      "enabled": true
    }
  },
  {
    "key": "mp-marketing-psychology-kit",
    "kind": "skill",
    "name": "Marketing Psychology Kit",
    "vendor": "Community · Skills · grayskripko/marketing-skills",
    "description": "Evidence grades and consumer-protection rule checks for the psychology in your marketing. Grade a claim such as 'losses hurt twice as much' against the original studies and their replications. Audit a page, email or paywall for the levers it uses: each one is quoted, graded and paired with the fact that makes it legitimate. Check countdowns, stock badges, reviews, 'was' prices, trials and cancellation paths against dated US, EU and UK rules. Read price tiers for anchors and decoys with the",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-marketing-psychology-kit",
      "name": "Marketing Psychology Kit",
      "description": "Evidence grades and consumer-protection rule checks for the psychology in your marketing. Grade a claim such as 'losses hurt twice as much' against the original studies and their replications. Audit a page, email or paywall for the levers i",
      "instructions": "Apply the \"Marketing Psychology Kit\" plugin skill (grayskripko/marketing-skills · Skills): Evidence grades and consumer-protection rule checks for the psychology in your marketing. Grade a claim such as 'losses hurt twice as much' against the original studies and their replications. Audit a page, email or paywall for the levers it uses: each one is quoted, graded and paired with the fact that makes it legitimate. Check countdowns, stock badges, reviews, 'was' prices, trials and cancellation paths against dated US, EU and UK rules. Read price tiers for anchors and decoys with the",
      "enabled": true
    }
  },
  {
    "key": "mp-minecraft-modding",
    "kind": "skill",
    "name": "Minecraft Modding",
    "vendor": "Community · Skill · wyatt-redmond/minecraft-modding",
    "description": "Port, write, or debug Minecraft mods across loader/version changes (Fabric/Forge/NeoForge); tuned for Minecraft 26.x+.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-minecraft-modding",
      "name": "Minecraft Modding",
      "description": "Port, write, or debug Minecraft mods across loader/version changes (Fabric/Forge/NeoForge); tuned for Minecraft 26.x+.",
      "instructions": "Apply the \"Minecraft Modding\" plugin skill (wyatt-redmond/minecraft-modding · Skill): Port, write, or debug Minecraft mods across loader/version changes (Fabric/Forge/NeoForge); tuned for Minecraft 26.x+.",
      "enabled": true
    }
  },
  {
    "key": "mp-privacy-legal",
    "kind": "skill",
    "name": "privacy-legal",
    "vendor": "Connectors & skills · anthropics/claude-for-legal",
    "description": "Triages processing activities, generates PIAs, reviews DPAs as controller or processor, drafts DSAR responses within statutory timelines, and monitors policy drift against practice.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-privacy-legal",
      "name": "privacy-legal",
      "description": "Triages processing activities, generates PIAs, reviews DPAs as controller or processor, drafts DSAR responses within statutory timelines, and monitors policy drift against practice.",
      "instructions": "Apply the \"privacy-legal\" plugin skill (anthropics/claude-for-legal · Connectors & skills): Triages processing activities, generates PIAs, reviews DPAs as controller or processor, drafts DSAR responses within statutory timelines, and monitors policy drift against practice.",
      "enabled": true
    }
  },
  {
    "key": "mp-research-integrity",
    "kind": "skill",
    "name": "Research integrity",
    "vendor": "Community · Skill · chasehendrick/research-integrity",
    "description": "Keeps a research claim inside the evidence that supports it. Labels how each claim is known, records sources that did not load, and requires a check that can fail. Instructions only: it sends nothing and fetches nothing.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-research-integrity",
      "name": "Research integrity",
      "description": "Keeps a research claim inside the evidence that supports it. Labels how each claim is known, records sources that did not load, and requires a check that can fail. Instructions only: it sends nothing and fetches nothing.",
      "instructions": "Apply the \"Research integrity\" plugin skill (chasehendrick/research-integrity · Skill): Keeps a research claim inside the evidence that supports it. Labels how each claim is known, records sources that did not load, and requires a check that can fail. Instructions only: it sends nothing and fetches nothing.",
      "enabled": true
    }
  },
  {
    "key": "mp-ai-producer-by-opusclip",
    "kind": "skill",
    "name": "AI Producer by OpusClip",
    "vendor": "New · Connector & skills · By OpusClip",
    "description": "Create an editable talking-head video in chat. Upload footage, direct cuts, captions, reframing, and motion graphics, then open the AI Producer preview to refine or export.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ai-producer-by-opusclip",
      "name": "AI Producer by OpusClip",
      "description": "Create an editable talking-head video in chat. Upload footage, direct cuts, captions, reframing, and motion graphics, then open the AI Producer preview to refine or export.",
      "instructions": "Apply the \"AI Producer by OpusClip\" plugin skill (By OpusClip · Connector & skills): Create an editable talking-head video in chat. Upload footage, direct cuts, captions, reframing, and motion graphics, then open the AI Producer preview to refine or export.",
      "enabled": true
    }
  },
  {
    "key": "mp-manifold",
    "kind": "skill",
    "name": "Manifold",
    "vendor": "Community · Connector & skills · manifoldmcp/marketing-skills",
    "description": "The free marketing data connector for AI agents, with marketing skills that run on it. One sign-in gives your agent live data from Google search, AI answers, Search Console, Google Analytics, Google Maps, Reddit, TikTok, Instagram, YouTube, Facebook, LinkedIn, the ad libraries, the app stores, Amazon, Google Shopping, and companies and people. No account with each platform, and no SEO subscription.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-manifold",
      "name": "Manifold",
      "description": "The free marketing data connector for AI agents, with marketing skills that run on it. One sign-in gives your agent live data from Google search, AI answers, Search Console, Google Analytics, Google Maps, Reddit, TikTok, Instagram, YouTube,",
      "instructions": "Apply the \"Manifold\" plugin skill (manifoldmcp/marketing-skills · Connector & skills): The free marketing data connector for AI agents, with marketing skills that run on it. One sign-in gives your agent live data from Google search, AI answers, Search Console, Google Analytics, Google Maps, Reddit, TikTok, Instagram, YouTube, Facebook, LinkedIn, the ad libraries, the app stores, Amazon, Google Shopping, and companies and people. No account with each platform, and no SEO subscription.",
      "enabled": true
    }
  },
  {
    "key": "mp-hwpx-plugin",
    "kind": "skill",
    "name": "hwpx-plugin",
    "vendor": "Community · Local MCP server & skill · airmang/hwpx-plugins",
    "description": "python-hwpx 프로젝트가 직접 유지보수하는 first-party HWPX 에이전트 스킬. 편집은 순수 Python이며 최종 시각 검증은 필요 시 한컴 오라클을 사용합니다.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-hwpx-plugin",
      "name": "hwpx-plugin",
      "description": "python-hwpx 프로젝트가 직접 유지보수하는 first-party HWPX 에이전트 스킬. 편집은 순수 Python이며 최종 시각 검증은 필요 시 한컴 오라클을 사용합니다.",
      "instructions": "Apply the \"hwpx-plugin\" plugin skill (airmang/hwpx-plugins · Local MCP server & skill): python-hwpx 프로젝트가 직접 유지보수하는 first-party HWPX 에이전트 스킬. 편집은 순수 Python이며 최종 시각 검증은 필요 시 한컴 오라클을 사용합니다.",
      "enabled": true
    }
  },
  {
    "key": "mp-mobile-app-design-ios",
    "kind": "skill",
    "name": "Mobile App Design (iOS)",
    "vendor": "Community · Commands, connector & skills · uxkin/agent",
    "description": "Design and build iPhone app screens and flows that feel native: onboarding, sign-up, paywalls, permissions, settings and more, checked against Apple's conventions and real iOS apps. Optional: the UXKIN MCP server for 300+ real iOS apps and their full user journeys.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-mobile-app-design-ios",
      "name": "Mobile App Design (iOS)",
      "description": "Design and build iPhone app screens and flows that feel native: onboarding, sign-up, paywalls, permissions, settings and more, checked against Apple's conventions and real iOS apps. Optional: the UXKIN MCP server for 300+ real iOS apps and ",
      "instructions": "Apply the \"Mobile App Design (iOS)\" plugin skill (uxkin/agent · Commands, connector & skills): Design and build iPhone app screens and flows that feel native: onboarding, sign-up, paywalls, permissions, settings and more, checked against Apple's conventions and real iOS apps. Optional: the UXKIN MCP server for 300+ real iOS apps and their full user journeys.",
      "enabled": true
    }
  },
  {
    "key": "mp-tableau",
    "kind": "skill",
    "name": "Tableau",
    "vendor": "Connector & skills · By Salesforce, Inc.",
    "description": "Explore Tableau content and generate/modify Tableau workbooks through the hosted Tableau MCP server.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-tableau",
      "name": "Tableau",
      "description": "Explore Tableau content and generate/modify Tableau workbooks through the hosted Tableau MCP server.",
      "instructions": "Apply the \"Tableau\" plugin skill (By Salesforce, Inc. · Connector & skills): Explore Tableau content and generate/modify Tableau workbooks through the hosted Tableau MCP server.",
      "enabled": true
    }
  },
  {
    "key": "mp-carta-cap-table",
    "kind": "skill",
    "name": "Carta Cap Table",
    "vendor": "Skills · carta/plugins",
    "description": "Carta Cap Table plugin — skills and hooks for querying cap tables, grants, SAFEs, 409A valuations, financing rounds, and more",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-carta-cap-table",
      "name": "Carta Cap Table",
      "description": "Carta Cap Table plugin — skills and hooks for querying cap tables, grants, SAFEs, 409A valuations, financing rounds, and more",
      "instructions": "Apply the \"Carta Cap Table\" plugin skill (carta/plugins · Skills): Carta Cap Table plugin — skills and hooks for querying cap tables, grants, SAFEs, 409A valuations, financing rounds, and more",
      "enabled": true
    }
  },
  {
    "key": "mp-career-desk",
    "kind": "skill",
    "name": "Career Desk",
    "vendor": "Community · Skills · najikay/claude-career-desk",
    "description": "A job search you can stand behind, built for entry-level applicants: review your CV like a recruiter, check your fit for a posting, tailor your CV and write a cover letter without inventing anything, prepare for the interview from your own experience, track your applications and compare offers.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-career-desk",
      "name": "Career Desk",
      "description": "A job search you can stand behind, built for entry-level applicants: review your CV like a recruiter, check your fit for a posting, tailor your CV and write a cover letter without inventing anything, prepare for the interview from your own ",
      "instructions": "Apply the \"Career Desk\" plugin skill (najikay/claude-career-desk · Skills): A job search you can stand behind, built for entry-level applicants: review your CV like a recruiter, check your fit for a posting, tailor your CV and write a cover letter without inventing anything, prepare for the interview from your own experience, track your applications and compare offers.",
      "enabled": true
    }
  },
  {
    "key": "mp-design-council",
    "kind": "skill",
    "name": "Design Council",
    "vendor": "Community · Skill · seevali/claude-skills",
    "description": "Channels five master designers — Jony Ive, Dieter Rams, Zaha Hadid, Bjarke Ingels, and Don Norman — as a consultative panel for any design work.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-design-council",
      "name": "Design Council",
      "description": "Channels five master designers — Jony Ive, Dieter Rams, Zaha Hadid, Bjarke Ingels, and Don Norman — as a consultative panel for any design work.",
      "instructions": "Apply the \"Design Council\" plugin skill (seevali/claude-skills · Skill): Channels five master designers — Jony Ive, Dieter Rams, Zaha Hadid, Bjarke Ingels, and Don Norman — as a consultative panel for any design work.",
      "enabled": true
    }
  },
  {
    "key": "mp-copy-that-sells",
    "kind": "skill",
    "name": "copy-that-sells",
    "vendor": "Community · Skill · avectats7/copy-that-sells",
    "description": "Copywriting skill for Claude. Write print ads, OOH/billboards, headlines, taglines, long-copy ads, landing pages, emails, social, product descriptions, manifestos. Combines D&AD Copy Book craft with Bly direct-response frameworks. Treats Cannes Lions and Clio Award print and OOH winners as the gold standard.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-copy-that-sells",
      "name": "copy-that-sells",
      "description": "Copywriting skill for Claude. Write print ads, OOH/billboards, headlines, taglines, long-copy ads, landing pages, emails, social, product descriptions, manifestos. Combines D&AD Copy Book craft with Bly direct-response frameworks. Treats Ca",
      "instructions": "Apply the \"copy-that-sells\" plugin skill (avectats7/copy-that-sells · Skill): Copywriting skill for Claude. Write print ads, OOH/billboards, headlines, taglines, long-copy ads, landing pages, emails, social, product descriptions, manifestos. Combines D&AD Copy Book craft with Bly direct-response frameworks. Treats Cannes Lions and Clio Award print and OOH winners as the gold standard.",
      "enabled": true
    }
  },
  {
    "key": "mp-monday-com",
    "kind": "skill",
    "name": "monday.com",
    "vendor": "Connector & skills · mondaycom/monday-claude-cowork-plugin",
    "description": "The official monday.com plugin for Claude Cowork. Manage boards, items, docs, and forms across work management, CRM, dev, service, and campaigns. Full read and write access via OAuth.",
    "brandId": "monday",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-monday-com",
      "name": "monday.com",
      "description": "The official monday.com plugin for Claude Cowork. Manage boards, items, docs, and forms across work management, CRM, dev, service, and campaigns. Full read and write access via OAuth.",
      "instructions": "Apply the \"monday.com\" plugin skill (mondaycom/monday-claude-cowork-plugin · Connector & skills): The official monday.com plugin for Claude Cowork. Manage boards, items, docs, and forms across work management, CRM, dev, service, and campaigns. Full read and write access via OAuth.",
      "enabled": true
    }
  },
  {
    "key": "mp-slop-stopper",
    "kind": "skill",
    "name": "Slop Stopper",
    "vendor": "Community · Skill · killclickie/happyinternet",
    "description": "Stop sounding like everyone else on the internet. We deserve better. Slop Stopper is a final review for anything you publish or send: it removes AI tells and formulaic writing, improves structure and headings, tightens the draft for its real reader, and checks facts, numbers and links. Works on LinkedIn posts, emails, blogs, webpages, reports and proposals. Never invents.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-slop-stopper",
      "name": "Slop Stopper",
      "description": "Stop sounding like everyone else on the internet. We deserve better. Slop Stopper is a final review for anything you publish or send: it removes AI tells and formulaic writing, improves structure and headings, tightens the draft for its rea",
      "instructions": "Apply the \"Slop Stopper\" plugin skill (killclickie/happyinternet · Skill): Stop sounding like everyone else on the internet. We deserve better. Slop Stopper is a final review for anything you publish or send: it removes AI tells and formulaic writing, improves structure and headings, tightens the draft for its real reader, and checks facts, numbers and links. Works on LinkedIn posts, emails, blogs, webpages, reports and proposals. Never invents.",
      "enabled": true
    }
  },
  {
    "key": "mp-odoo-tools",
    "kind": "skill",
    "name": "Odoo Tools",
    "vendor": "Community · Commands & skills · anthropics/financial-services",
    "description": "Unified Odoo tooling for Claude: an MCP server (primary) plus a CLI fallback, covering Community, Enterprise and online instances across Odoo versions 10-19 with an automatic cross-version compatibility layer. Hook, agents, commands, local MCP server & skills transgenia/mcp-odoo-tools-ce-ee-and-online private-equity icon private-equity Private equity deal sourcing and workflow tools: company discovery, CRM integration, and founder outreach",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-odoo-tools",
      "name": "Odoo Tools",
      "description": "Unified Odoo tooling for Claude: an MCP server (primary) plus a CLI fallback, covering Community, Enterprise and online instances across Odoo versions 10-19 with an automatic cross-version compatibility layer. Hook, agents, commands, local ",
      "instructions": "Apply the \"Odoo Tools\" plugin skill (anthropics/financial-services · Commands & skills): Unified Odoo tooling for Claude: an MCP server (primary) plus a CLI fallback, covering Community, Enterprise and online instances across Odoo versions 10-19 with an automatic cross-version compatibility layer. Hook, agents, commands, local MCP server & skills transgenia/mcp-odoo-tools-ce-ee-and-online private-equity icon private-equity Private equity deal sourcing and workflow tools: company discovery, CRM integration, and founder outreach",
      "enabled": true
    }
  },
  {
    "key": "mp-mongodb-self-managed-mcp",
    "kind": "skill",
    "name": "MongoDB (Self-Managed MCP)",
    "vendor": "Local MCP server & skills · mongodb/agent-skills",
    "description": "Connect to any MongoDB deployment (Community, Enterprise Advanced, local dev container via Atlas CLI or Atlas clusters) through a self-managed MongoDB MCP Server using your connection string. Explore data, manage collections, optimize queries, and generate reliable code with MongoDB best practices.",
    "brandId": "mongodb",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-mongodb-self-managed-mcp",
      "name": "MongoDB (Self-Managed MCP)",
      "description": "Connect to any MongoDB deployment (Community, Enterprise Advanced, local dev container via Atlas CLI or Atlas clusters) through a self-managed MongoDB MCP Server using your connection string. Explore data, manage collections, optimize queri",
      "instructions": "Apply the \"MongoDB (Self-Managed MCP)\" plugin skill (mongodb/agent-skills · Local MCP server & skills): Connect to any MongoDB deployment (Community, Enterprise Advanced, local dev container via Atlas CLI or Atlas clusters) through a self-managed MongoDB MCP Server using your connection string. Explore data, manage collections, optimize queries, and generate reliable code with MongoDB best practices.",
      "enabled": true
    }
  },
  {
    "key": "mp-strategy-frameworks",
    "kind": "skill",
    "name": "strategy-frameworks",
    "vendor": "Community · Skills · ironyjk/strategy-frameworks",
    "description": "Strategic Thinking Agent — meta-router for 47 business strategy frameworks (Porter Five Forces/Value Chain/Generic Strategies, Drucker MBO/5Q, BSC, Blue Ocean, Wardley Mapping, BCG Matrix, BMC, Lean Startup, OKR, Disruptive Innovation, Scenario Planning, Real Options, Game Theory, and more). Invoke /think to auto-select optimal frameworks.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-strategy-frameworks",
      "name": "strategy-frameworks",
      "description": "Strategic Thinking Agent — meta-router for 47 business strategy frameworks (Porter Five Forces/Value Chain/Generic Strategies, Drucker MBO/5Q, BSC, Blue Ocean, Wardley Mapping, BCG Matrix, BMC, Lean Startup, OKR, Disruptive Innovation, Scen",
      "instructions": "Apply the \"strategy-frameworks\" plugin skill (ironyjk/strategy-frameworks · Skills): Strategic Thinking Agent — meta-router for 47 business strategy frameworks (Porter Five Forces/Value Chain/Generic Strategies, Drucker MBO/5Q, BSC, Blue Ocean, Wardley Mapping, BCG Matrix, BMC, Lean Startup, OKR, Disruptive Innovation, Scenario Planning, Real Options, Game Theory, and more). Invoke /think to auto-select optimal frameworks.",
      "enabled": true
    }
  },
  {
    "key": "mp-mercado-pago",
    "kind": "skill",
    "name": "Mercado Pago",
    "vendor": "Agent, connectors & skills · By Parallel Web Systems",
    "description": "Mercado Pago integration toolkit for Claude Code. One agent routes to four skills: mp-integrate (wizard for Checkout Pro, Checkout API, Bricks, QR Code, Point, Subscriptions, Marketplace, Wallet Connect, Payouts, and SmartApps — plus migration of legacy Instore integrations to the Orders API), mp-webhooks (HMAC-validated receiver scaffold and diagnostics), mp-test-setup (test users, credentials, and test cards), and mp-review (quality and security checks). Scaffolding works offline where possibl Hooks, agent, commands, connector & skills mercadopago/mercadopago-claude-marketplace deploy-on-aws icon deploy-on-aws Deploy applications to AWS with architecture recommendations, cost estimates, and IaC deployment. Generate validated AWS architecture diagrams as draw.io XML. Hook, local MCP servers, connector & skills awslabs/agent-plugins Parallel icon Parallel Search the web, read pages, research questions, and assess claims through Parallel's MCP server. Search, Fetch, and Decisions work without an account; Research requires sign-in. Includes CLI skills for deep research, enrichment, FindAll, and monitoring.",
    "brandId": "aws",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-mercado-pago",
      "name": "Mercado Pago",
      "description": "Mercado Pago integration toolkit for Claude Code. One agent routes to four skills: mp-integrate (wizard for Checkout Pro, Checkout API, Bricks, QR Code, Point, Subscriptions, Marketplace, Wallet Connect, Payouts, and SmartApps — plus migrat",
      "instructions": "Apply the \"Mercado Pago\" plugin skill (By Parallel Web Systems · Agent, connectors & skills): Mercado Pago integration toolkit for Claude Code. One agent routes to four skills: mp-integrate (wizard for Checkout Pro, Checkout API, Bricks, QR Code, Point, Subscriptions, Marketplace, Wallet Connect, Payouts, and SmartApps — plus migration of legacy Instore integrations to the Orders API), mp-webhooks (HMAC-validated receiver scaffold and diagnostics), mp-test-setup (test users, credentials, and test cards), and mp-review (quality and security checks). Scaffolding works offline where possibl Hooks, agent, commands, connector & skills mercadopago/mercadopago-claude-marketplace deploy-on-aws icon deploy-on-aws Deploy applications to AWS with architecture recommendations, cost estimates, and IaC deployment. Generate validated AWS architecture diagrams as draw.io XML. Hook, local MCP servers, connector & skills awslabs/agent-plugins Parallel icon Parallel Search the web, read pages, research questions, and assess claims through Parallel's MCP server. Search, Fetch, and Decisions work without an account; Research requires sign-in. Includes CLI skills for deep research, enrichment, FindAll, and monitoring.",
      "enabled": true
    }
  },
  {
    "key": "mp-task-observer-learn-your-preferences",
    "kind": "skill",
    "name": "Task Observer: Learn Your Preferences",
    "vendor": "Community · Commands & skill · petrovicistefan/claude-code-plugins",
    "description": "Turn your corrections into lasting rules in CLAUDE.md, so Claude Code remembers your package manager, style and conventions in every session.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-task-observer-learn-your-preferences",
      "name": "Task Observer: Learn Your Preferences",
      "description": "Turn your corrections into lasting rules in CLAUDE.md, so Claude Code remembers your package manager, style and conventions in every session.",
      "instructions": "Apply the \"Task Observer: Learn Your Preferences\" plugin skill (petrovicistefan/claude-code-plugins · Commands & skill): Turn your corrections into lasting rules in CLAUDE.md, so Claude Code remembers your package manager, style and conventions in every session.",
      "enabled": true
    }
  },
  {
    "key": "mp-game-trend-skills",
    "kind": "skill",
    "name": "Game Trend Skills",
    "vendor": "Community · Skills · malicaki/game-trend-skills",
    "description": "Live mobile game trend scans, idea brainstorming and evaluation, KPI tracking, agent build briefs and zero-budget launch plans for solo game devs.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-game-trend-skills",
      "name": "Game Trend Skills",
      "description": "Live mobile game trend scans, idea brainstorming and evaluation, KPI tracking, agent build briefs and zero-budget launch plans for solo game devs.",
      "instructions": "Apply the \"Game Trend Skills\" plugin skill (malicaki/game-trend-skills · Skills): Live mobile game trend scans, idea brainstorming and evaluation, KPI tracking, agent build briefs and zero-budget launch plans for solo game devs.",
      "enabled": true
    }
  },
  {
    "key": "mp-snowflake-cortex-code",
    "kind": "skill",
    "name": "snowflake-cortex-code",
    "vendor": "Hooks & skills · snowflake-labs/snowflake-ai-kit",
    "description": "Automatically route Snowflake prompts from Claude Code to Cortex Code for execution.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-snowflake-cortex-code",
      "name": "snowflake-cortex-code",
      "description": "Automatically route Snowflake prompts from Claude Code to Cortex Code for execution.",
      "instructions": "Apply the \"snowflake-cortex-code\" plugin skill (snowflake-labs/snowflake-ai-kit · Hooks & skills): Automatically route Snowflake prompts from Claude Code to Cortex Code for execution.",
      "enabled": true
    }
  },
  {
    "key": "mp-session-report",
    "kind": "skill",
    "name": "session-report",
    "vendor": "Skill · anthropics/claude-plugins-official",
    "description": "Generate an explorable HTML report of Claude Code session usage — tokens, cache efficiency, subagents, skills, and the most expensive prompts — from local ~/.claude/projects transcripts.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-session-report",
      "name": "session-report",
      "description": "Generate an explorable HTML report of Claude Code session usage — tokens, cache efficiency, subagents, skills, and the most expensive prompts — from local ~/.claude/projects transcripts.",
      "instructions": "Apply the \"session-report\" plugin skill (anthropics/claude-plugins-official · Skill): Generate an explorable HTML report of Claude Code session usage — tokens, cache efficiency, subagents, skills, and the most expensive prompts — from local ~/.claude/projects transcripts.",
      "enabled": true
    }
  },
  {
    "key": "mp-investment-banking",
    "kind": "skill",
    "name": "investment-banking",
    "vendor": "Commands & skills · anthropics/financial-services",
    "description": "Investment banking productivity tools: client and market insights, deck creation, financial analysis, and transaction management",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-investment-banking",
      "name": "investment-banking",
      "description": "Investment banking productivity tools: client and market insights, deck creation, financial analysis, and transaction management",
      "instructions": "Apply the \"investment-banking\" plugin skill (anthropics/financial-services · Commands & skills): Investment banking productivity tools: client and market insights, deck creation, financial analysis, and transaction management",
      "enabled": true
    }
  },
  {
    "key": "mp-audiopod",
    "kind": "skill",
    "name": "AudioPod",
    "vendor": "Community · Commands, connector & skills · audiopodai/claude-plugin",
    "description": "AudioPod's audio-processing tools inside Claude: transcribe recordings with speaker labels and subtitles, split songs into stems, remove background noise, separate speakers, and convert formats.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-audiopod",
      "name": "AudioPod",
      "description": "AudioPod's audio-processing tools inside Claude: transcribe recordings with speaker labels and subtitles, split songs into stems, remove background noise, separate speakers, and convert formats.",
      "instructions": "Apply the \"AudioPod\" plugin skill (audiopodai/claude-plugin · Commands, connector & skills): AudioPod's audio-processing tools inside Claude: transcribe recordings with speaker labels and subtitles, split songs into stems, remove background noise, separate speakers, and convert formats.",
      "enabled": true
    }
  },
  {
    "key": "mp-model-builder",
    "kind": "skill",
    "name": "model-builder",
    "vendor": "Agent & skills · anthropics/financial-services",
    "description": "DCF, LBO, 3-statement, comps - live in Excel",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-model-builder",
      "name": "model-builder",
      "description": "DCF, LBO, 3-statement, comps - live in Excel",
      "instructions": "Apply the \"model-builder\" plugin skill (anthropics/financial-services · Agent & skills): DCF, LBO, 3-statement, comps - live in Excel",
      "enabled": true
    }
  },
  {
    "key": "mp-make",
    "kind": "skill",
    "name": "Make",
    "vendor": "New · Connector & skills · By Make",
    "description": "Turn recurring work you spot in Claude into Make automations and AI Agents that keep running in the cloud. Build, run, and manage them from Claude Chat, Cowork, or Claude Code, connected to the apps and data they need. Everything stays visible in Make's visual landscape, so you can inspect and change it anytime.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-make",
      "name": "Make",
      "description": "Turn recurring work you spot in Claude into Make automations and AI Agents that keep running in the cloud. Build, run, and manage them from Claude Chat, Cowork, or Claude Code, connected to the apps and data they need. Everything stays visi",
      "instructions": "Apply the \"Make\" plugin skill (By Make · Connector & skills): Turn recurring work you spot in Claude into Make automations and AI Agents that keep running in the cloud. Build, run, and manage them from Claude Chat, Cowork, or Claude Code, connected to the apps and data they need. Everything stays visible in Make's visual landscape, so you can inspect and change it anytime.",
      "enabled": true
    }
  },
  {
    "key": "mp-huggingface-skills",
    "kind": "skill",
    "name": "huggingface-skills",
    "vendor": "Connector & skills · huggingface/skills",
    "description": "Core Hugging Face Hub operations through the hf CLI, including skill installation, repo management, jobs, datasets, models, Spaces, and discovery.",
    "brandId": "huggingface",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-huggingface-skills",
      "name": "huggingface-skills",
      "description": "Core Hugging Face Hub operations through the hf CLI, including skill installation, repo management, jobs, datasets, models, Spaces, and discovery.",
      "instructions": "Apply the \"huggingface-skills\" plugin skill (huggingface/skills · Connector & skills): Core Hugging Face Hub operations through the hf CLI, including skill installation, repo management, jobs, datasets, models, Spaces, and discovery.",
      "enabled": true
    }
  },
  {
    "key": "mp-neon",
    "kind": "skill",
    "name": "neon",
    "vendor": "Connector & skills · neondatabase/agent-skills",
    "description": "Manage your Neon backend with the Neon agent skills and the Neon MCP Server: Lakebase Postgres, Managed Better Auth, Realtime, Object Storage, Functions, the Data API, and AI Gateway",
    "brandId": "neon",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-neon",
      "name": "neon",
      "description": "Manage your Neon backend with the Neon agent skills and the Neon MCP Server: Lakebase Postgres, Managed Better Auth, Realtime, Object Storage, Functions, the Data API, and AI Gateway",
      "instructions": "Apply the \"neon\" plugin skill (neondatabase/agent-skills · Connector & skills): Manage your Neon backend with the Neon agent skills and the Neon MCP Server: Lakebase Postgres, Managed Better Auth, Realtime, Object Storage, Functions, the Data API, and AI Gateway",
      "enabled": true
    }
  },
  {
    "key": "mp-headroom-large-file-and-log-reader",
    "kind": "skill",
    "name": "Headroom: Large File and Log Reader",
    "vendor": "Community · Command & skill · petrovicistefan/claude-code-plugins",
    "description": "Work with huge logs, long docs, big JSON and CSV files without filling the context: outline first, read only what matters, keep a digest with line references.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-headroom-large-file-and-log-reader",
      "name": "Headroom: Large File and Log Reader",
      "description": "Work with huge logs, long docs, big JSON and CSV files without filling the context: outline first, read only what matters, keep a digest with line references.",
      "instructions": "Apply the \"Headroom: Large File and Log Reader\" plugin skill (petrovicistefan/claude-code-plugins · Command & skill): Work with huge logs, long docs, big JSON and CSV files without filling the context: outline first, read only what matters, keep a digest with line references.",
      "enabled": true
    }
  },
  {
    "key": "mp-10x-team",
    "kind": "skill",
    "name": "10x-Team",
    "vendor": "Community · Commands & skills · jaan-mustafa/10x-team",
    "description": "10x-Team Skills plugin for Claude Code for building real world application like you build with a team",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-10x-team",
      "name": "10x-Team",
      "description": "10x-Team Skills plugin for Claude Code for building real world application like you build with a team",
      "instructions": "Apply the \"10x-Team\" plugin skill (jaan-mustafa/10x-team · Commands & skills): 10x-Team Skills plugin for Claude Code for building real world application like you build with a team",
      "enabled": true
    }
  },
  {
    "key": "mp-text-to-cad",
    "kind": "skill",
    "name": "Text To Cad",
    "vendor": "Community · New · Skills · earthtojake/text-to-cad",
    "description": "The text-to-cad plugin gives your agent local workflows for generating 3D models as STEP, GLB, STL or 3MF files. It also does design for manufacturing checks, generates engineering drawings, and connects to popular 3D printing, sheet metal and CNC fabrication services.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-text-to-cad",
      "name": "Text To Cad",
      "description": "The text-to-cad plugin gives your agent local workflows for generating 3D models as STEP, GLB, STL or 3MF files. It also does design for manufacturing checks, generates engineering drawings, and connects to popular 3D printing, sheet metal ",
      "instructions": "Apply the \"Text To Cad\" plugin skill (earthtojake/text-to-cad · Skills): The text-to-cad plugin gives your agent local workflows for generating 3D models as STEP, GLB, STL or 3MF files. It also does design for manufacturing checks, generates engineering drawings, and connects to popular 3D printing, sheet metal and CNC fabrication services.",
      "enabled": true
    }
  },
  {
    "key": "mp-product-marketing",
    "kind": "skill",
    "name": "Product Marketing",
    "vendor": "Community · Commands, connectors & skills · stefanoskarakasis/product-marketing-skills",
    "description": "Positioning and messaging skills for B2B SaaS PMMs: ICP, alternatives map, buyer personas, market context, brand voice, positioning statements, message house, proof points and messaging playbooks.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-product-marketing",
      "name": "Product Marketing",
      "description": "Positioning and messaging skills for B2B SaaS PMMs: ICP, alternatives map, buyer personas, market context, brand voice, positioning statements, message house, proof points and messaging playbooks.",
      "instructions": "Apply the \"Product Marketing\" plugin skill (stefanoskarakasis/product-marketing-skills · Commands, connectors & skills): Positioning and messaging skills for B2B SaaS PMMs: ICP, alternatives map, buyer personas, market context, brand voice, positioning statements, message house, proof points and messaging playbooks.",
      "enabled": true
    }
  },
  {
    "key": "mp-token-saver",
    "kind": "skill",
    "name": "token-saver",
    "vendor": "Community · Commands & skill · asdjasdsad/token-saver",
    "description": "Reduce input token consumption in long Claude Code / CodeBuddy sessions through compact output, layered conversation snapshots (detailed + distilled), selective export, and a concept-organized cross-session Q&A knowledge base",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-token-saver",
      "name": "token-saver",
      "description": "Reduce input token consumption in long Claude Code / CodeBuddy sessions through compact output, layered conversation snapshots (detailed + distilled), selective export, and a concept-organized cross-session Q&A knowledge base",
      "instructions": "Apply the \"token-saver\" plugin skill (asdjasdsad/token-saver · Commands & skill): Reduce input token consumption in long Claude Code / CodeBuddy sessions through compact output, layered conversation snapshots (detailed + distilled), selective export, and a concept-organized cross-session Q&A knowledge base",
      "enabled": true
    }
  },
  {
    "key": "mp-prompt-master",
    "kind": "skill",
    "name": "Prompt Master",
    "vendor": "Community · Skill · nishkarsh-shah/prompt-master",
    "description": "Rewrites rough prompts into clear ones and recommends which model and effort level to use for a task.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-prompt-master",
      "name": "Prompt Master",
      "description": "Rewrites rough prompts into clear ones and recommends which model and effort level to use for a task.",
      "instructions": "Apply the \"Prompt Master\" plugin skill (nishkarsh-shah/prompt-master · Skill): Rewrites rough prompts into clear ones and recommends which model and effort level to use for a task.",
      "enabled": true
    }
  },
  {
    "key": "mp-zoominfo",
    "kind": "skill",
    "name": "ZoomInfo",
    "vendor": "Connector & skills · zoominfo/zoominfo-mcp-plugin",
    "description": "Search companies and contacts, enrich leads, find lookalikes, and get AI-ranked contact recommendations. Pre-built skills chain multiple ZoomInfo tools into complete B2B sales workflows.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-zoominfo",
      "name": "ZoomInfo",
      "description": "Search companies and contacts, enrich leads, find lookalikes, and get AI-ranked contact recommendations. Pre-built skills chain multiple ZoomInfo tools into complete B2B sales workflows.",
      "instructions": "Apply the \"ZoomInfo\" plugin skill (zoominfo/zoominfo-mcp-plugin · Connector & skills): Search companies and contacts, enrich leads, find lookalikes, and get AI-ranked contact recommendations. Pre-built skills chain multiple ZoomInfo tools into complete B2B sales workflows.",
      "enabled": true
    }
  },
  {
    "key": "mp-tinyfish",
    "kind": "skill",
    "name": "TinyFish",
    "vendor": "Connector & skills · tinyfish-io/tinyfish-web-agent-integrations",
    "description": "The complete web toolkit for your agent. Search the web and get answers in milliseconds. Fetch any URL and get clean markdown content back. Send a browser agent to navigate sites, fill forms, and extract structured data. Spin up a headless browser for full programmatic control when you need it.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-tinyfish",
      "name": "TinyFish",
      "description": "The complete web toolkit for your agent. Search the web and get answers in milliseconds. Fetch any URL and get clean markdown content back. Send a browser agent to navigate sites, fill forms, and extract structured data. Spin up a headless ",
      "instructions": "Apply the \"TinyFish\" plugin skill (tinyfish-io/tinyfish-web-agent-integrations · Connector & skills): The complete web toolkit for your agent. Search the web and get answers in milliseconds. Fetch any URL and get clean markdown content back. Send a browser agent to navigate sites, fill forms, and extract structured data. Spin up a headless browser for full programmatic control when you need it.",
      "enabled": true
    }
  },
  {
    "key": "mp-openclip",
    "kind": "skill",
    "name": "OpenClip",
    "vendor": "Community · Connector & skills · openclip-app/claude-plugin",
    "description": "Find and preview clips from long videos and game streams, export chosen clips with captions, and reuse transcripts for posts. Search the GTA VI Library for gameplay moments and download them. Caption short videos and edit media.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-openclip",
      "name": "OpenClip",
      "description": "Find and preview clips from long videos and game streams, export chosen clips with captions, and reuse transcripts for posts. Search the GTA VI Library for gameplay moments and download them. Caption short videos and edit media.",
      "instructions": "Apply the \"OpenClip\" plugin skill (openclip-app/claude-plugin · Connector & skills): Find and preview clips from long videos and game streams, export chosen clips with captions, and reuse transcripts for posts. Search the GTA VI Library for gameplay moments and download them. Caption short videos and edit media.",
      "enabled": true
    }
  },
  {
    "key": "mp-paper-search",
    "kind": "skill",
    "name": "paper-search",
    "vendor": "Community · Skill · ykdojo/paper-search",
    "description": "Search academic papers via OpenAlex — find papers by keyword, look up details by DOI, with pagination and sorting",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-paper-search",
      "name": "paper-search",
      "description": "Search academic papers via OpenAlex — find papers by keyword, look up details by DOI, with pagination and sorting",
      "instructions": "Apply the \"paper-search\" plugin skill (ykdojo/paper-search · Skill): Search academic papers via OpenAlex — find papers by keyword, look up details by DOI, with pagination and sorting",
      "enabled": true
    }
  },
  {
    "key": "mp-geoai-skills",
    "kind": "skill",
    "name": "GeoAI Skills",
    "vendor": "Community · Skills · muend/geoai-skills",
    "description": "18 Agent Skills covering the full geospatial data science lifecycle: data engineering, remote sensing, Earth Engine, deep learning, spatial statistics, geostatistics, terrain, networks, LiDAR, trajectories, change detection, MCDA, PostGIS, cartography, and guarded ArcGIS Pro automation.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-geoai-skills",
      "name": "GeoAI Skills",
      "description": "18 Agent Skills covering the full geospatial data science lifecycle: data engineering, remote sensing, Earth Engine, deep learning, spatial statistics, geostatistics, terrain, networks, LiDAR, trajectories, change detection, MCDA, PostGIS, ",
      "instructions": "Apply the \"GeoAI Skills\" plugin skill (muend/geoai-skills · Skills): 18 Agent Skills covering the full geospatial data science lifecycle: data engineering, remote sensing, Earth Engine, deep learning, spatial statistics, geostatistics, terrain, networks, LiDAR, trajectories, change detection, MCDA, PostGIS, cartography, and guarded ArcGIS Pro automation.",
      "enabled": true
    }
  },
  {
    "key": "mp-hyper-marketing",
    "kind": "skill",
    "name": "Hyper Marketing",
    "vendor": "Community · Connector & skills · hyperfx-ai/marketing-skills",
    "description": "Connect the Hyper MCP to run marketing end-to-end from Claude — Google, Meta, TikTok, Pinterest, Amazon & LinkedIn ads, organic social, SEO & AI-search research, competitor intel, ad creative, email, and analytics. 30 skills wrapping 100+ integrations and 500+ marketing tools.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-hyper-marketing",
      "name": "Hyper Marketing",
      "description": "Connect the Hyper MCP to run marketing end-to-end from Claude — Google, Meta, TikTok, Pinterest, Amazon & LinkedIn ads, organic social, SEO & AI-search research, competitor intel, ad creative, email, and analytics. 30 skills wrapping 100+ i",
      "instructions": "Apply the \"Hyper Marketing\" plugin skill (hyperfx-ai/marketing-skills · Connector & skills): Connect the Hyper MCP to run marketing end-to-end from Claude — Google, Meta, TikTok, Pinterest, Amazon & LinkedIn ads, organic social, SEO & AI-search research, competitor intel, ad creative, email, and analytics. 30 skills wrapping 100+ integrations and 500+ marketing tools.",
      "enabled": true
    }
  },
  {
    "key": "mp-skills-for-real-react-react-native-engineers",
    "kind": "skill",
    "name": "Skills For Real React/React Native Engineers",
    "vendor": "Community · Agents, commands & skills · hzblj/skills",
    "description": "Skills for React/React Native Engineers. Straight from my .claude directory.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-skills-for-real-react-react-native-engineers",
      "name": "Skills For Real React/React Native Engineers",
      "description": "Skills for React/React Native Engineers. Straight from my .claude directory.",
      "instructions": "Apply the \"Skills For Real React/React Native Engineers\" plugin skill (hzblj/skills · Agents, commands & skills): Skills for React/React Native Engineers. Straight from my .claude directory.",
      "enabled": true
    }
  },
  {
    "key": "mp-playground",
    "kind": "skill",
    "name": "playground",
    "vendor": "Skill · anthropics/claude-plugins-official",
    "description": "Creates interactive HTML playgrounds — self-contained single-file explorers with visual controls, live preview, and prompt output with copy button",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-playground",
      "name": "playground",
      "description": "Creates interactive HTML playgrounds — self-contained single-file explorers with visual controls, live preview, and prompt output with copy button",
      "instructions": "Apply the \"playground\" plugin skill (anthropics/claude-plugins-official · Skill): Creates interactive HTML playgrounds — self-contained single-file explorers with visual controls, live preview, and prompt output with copy button",
      "enabled": true
    }
  },
  {
    "key": "mp-dataink",
    "kind": "skill",
    "name": "dataink",
    "vendor": "Community · Hook & skills · oh-da/dataink",
    "description": "AI skills for effective data communication — visualization, storytelling, infographic design, dashboard layout, table design, and visualization review based on Tufte, Few, and Knaflic methodologies",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-dataink",
      "name": "dataink",
      "description": "AI skills for effective data communication — visualization, storytelling, infographic design, dashboard layout, table design, and visualization review based on Tufte, Few, and Knaflic methodologies",
      "instructions": "Apply the \"dataink\" plugin skill (oh-da/dataink · Hook & skills): AI skills for effective data communication — visualization, storytelling, infographic design, dashboard layout, table design, and visualization review based on Tufte, Few, and Knaflic methodologies",
      "enabled": true
    }
  },
  {
    "key": "mp-runpod",
    "kind": "skill",
    "name": "Runpod",
    "vendor": "Command, connector & skills · runpod/runpod-plugins-official",
    "description": "Official Runpod agent skills and MCP server — run Runpod tasks (pods, serverless, templates, volumes) with runpodctl and flash, plus conceptual guidance and worked golden paths.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-runpod",
      "name": "Runpod",
      "description": "Official Runpod agent skills and MCP server — run Runpod tasks (pods, serverless, templates, volumes) with runpodctl and flash, plus conceptual guidance and worked golden paths.",
      "instructions": "Apply the \"Runpod\" plugin skill (runpod/runpod-plugins-official · Command, connector & skills): Official Runpod agent skills and MCP server — run Runpod tasks (pods, serverless, templates, volumes) with runpodctl and flash, plus conceptual guidance and worked golden paths.",
      "enabled": true
    }
  },
  {
    "key": "mp-law-student",
    "kind": "skill",
    "name": "law-student",
    "vendor": "Connectors & skills · anthropics/claude-for-legal",
    "description": "Drills Socratically, briefs cases, builds outlines, runs bar prep sessions tuned to your jurisdiction, grades IRAC practice, and plans the study schedule — without ever writing it for you.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-law-student",
      "name": "law-student",
      "description": "Drills Socratically, briefs cases, builds outlines, runs bar prep sessions tuned to your jurisdiction, grades IRAC practice, and plans the study schedule — without ever writing it for you.",
      "instructions": "Apply the \"law-student\" plugin skill (anthropics/claude-for-legal · Connectors & skills): Drills Socratically, briefs cases, builds outlines, runs bar prep sessions tuned to your jurisdiction, grades IRAC practice, and plans the study schedule — without ever writing it for you.",
      "enabled": true
    }
  },
  {
    "key": "mp-netsuite-ai-companion",
    "kind": "skill",
    "name": "NetSuite AI Companion",
    "vendor": "Skill · oracle/netsuite-suitecloud-sdk",
    "description": "Guide AI assistants using NetSuite AI Connector.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-netsuite-ai-companion",
      "name": "NetSuite AI Companion",
      "description": "Guide AI assistants using NetSuite AI Connector.",
      "instructions": "Apply the \"NetSuite AI Companion\" plugin skill (oracle/netsuite-suitecloud-sdk · Skill): Guide AI assistants using NetSuite AI Connector.",
      "enabled": true
    }
  },
  {
    "key": "mp-job-search-by-develop21",
    "kind": "skill",
    "name": "Job Search by Develop21",
    "vendor": "Community · Connector & skill · develop21-ai/claude-plugin",
    "description": "Job search & job tracker. Search Indeed, LinkedIn & company job sites. Your resume, questionnaires & career chat build your profile for honest fit reviews, resumes & cover letters in your own words.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-job-search-by-develop21",
      "name": "Job Search by Develop21",
      "description": "Job search & job tracker. Search Indeed, LinkedIn & company job sites. Your resume, questionnaires & career chat build your profile for honest fit reviews, resumes & cover letters in your own words.",
      "instructions": "Apply the \"Job Search by Develop21\" plugin skill (develop21-ai/claude-plugin · Connector & skill): Job search & job tracker. Search Indeed, LinkedIn & company job sites. Your resume, questionnaires & career chat build your profile for honest fit reviews, resumes & cover letters in your own words.",
      "enabled": true
    }
  },
  {
    "key": "mp-claude-memory",
    "kind": "skill",
    "name": "claude-memory",
    "vendor": "Community · Hook & skill · tars23364-bit/claude-memory",
    "description": "Structured memory system for Claude Code — categorized memories with recall/remember patterns, startup injection, and file templates",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-claude-memory",
      "name": "claude-memory",
      "description": "Structured memory system for Claude Code — categorized memories with recall/remember patterns, startup injection, and file templates",
      "instructions": "Apply the \"claude-memory\" plugin skill (tars23364-bit/claude-memory · Hook & skill): Structured memory system for Claude Code — categorized memories with recall/remember patterns, startup injection, and file templates",
      "enabled": true
    }
  },
  {
    "key": "mp-agent-protocols",
    "kind": "skill",
    "name": "Agent Protocols",
    "vendor": "Community · Skills · matematicsolutions/matematic-humanizer",
    "description": "Structured engineering protocols for AI coding agents, covering the full software development lifecycle from spec to ship. Hook, agents, commands & skills arneesh/agent-protocols Matematic Humanizer Community Strips AI-writing patterns from English, Polish and Portuguese text: inflated wording, filler, the rule of three, chatbot artefacts, calques, and flat, uniform sentence rhythm. Three language editions with native word lists and typography. Rewrites wording and keeps the facts. No connectors and no network calls of its own.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-agent-protocols",
      "name": "Agent Protocols",
      "description": "Structured engineering protocols for AI coding agents, covering the full software development lifecycle from spec to ship. Hook, agents, commands & skills arneesh/agent-protocols Matematic Humanizer Community Strips AI-writing patterns from",
      "instructions": "Apply the \"Agent Protocols\" plugin skill (matematicsolutions/matematic-humanizer · Skills): Structured engineering protocols for AI coding agents, covering the full software development lifecycle from spec to ship. Hook, agents, commands & skills arneesh/agent-protocols Matematic Humanizer Community Strips AI-writing patterns from English, Polish and Portuguese text: inflated wording, filler, the rule of three, chatbot artefacts, calques, and flat, uniform sentence rhythm. Three language editions with native word lists and typography. Rewrites wording and keeps the facts. No connectors and no network calls of its own.",
      "enabled": true
    }
  },
  {
    "key": "mp-prompt-design",
    "kind": "skill",
    "name": "Prompt Design",
    "vendor": "Community · Skill · bogheorghiu/prompt-design",
    "description": "Design, revise, evaluate and debug prompt artifacts - system prompts, agent and skill definitions, rule files, tool contracts, graders - for any model. Asks for the target model, delivery context and objective when they are missing, and repairs failing prompts from their actual outputs.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-prompt-design",
      "name": "Prompt Design",
      "description": "Design, revise, evaluate and debug prompt artifacts - system prompts, agent and skill definitions, rule files, tool contracts, graders - for any model. Asks for the target model, delivery context and objective when they are missing, and rep",
      "instructions": "Apply the \"Prompt Design\" plugin skill (bogheorghiu/prompt-design · Skill): Design, revise, evaluate and debug prompt artifacts - system prompts, agent and skill definitions, rule files, tool contracts, graders - for any model. Asks for the target model, delivery context and objective when they are missing, and repairs failing prompts from their actual outputs.",
      "enabled": true
    }
  },
  {
    "key": "mp-1password-developer-tools",
    "kind": "skill",
    "name": "1Password Developer Tools",
    "vendor": "Local MCP server & skill · 1password/1password-claude-plugin",
    "description": "Keep secrets, API keys, and tokens out of committed .env files by importing and mounting them as 1Password Developer Environments.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-1password-developer-tools",
      "name": "1Password Developer Tools",
      "description": "Keep secrets, API keys, and tokens out of committed .env files by importing and mounting them as 1Password Developer Environments.",
      "instructions": "Apply the \"1Password Developer Tools\" plugin skill (1password/1password-claude-plugin · Local MCP server & skill): Keep secrets, API keys, and tokens out of committed .env files by importing and mounting them as 1Password Developer Environments.",
      "enabled": true
    }
  },
  {
    "key": "mp-apollo",
    "kind": "skill",
    "name": "apollo",
    "vendor": "Connector & skills · apolloio/apollo-mcp-plugin",
    "description": "Prospect, enrich leads, load outreach sequences, and query sales analytics with Apollo.io — one-click MCP server integration for Claude Code and Cowork.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-apollo",
      "name": "apollo",
      "description": "Prospect, enrich leads, load outreach sequences, and query sales analytics with Apollo.io — one-click MCP server integration for Claude Code and Cowork.",
      "instructions": "Apply the \"apollo\" plugin skill (apolloio/apollo-mcp-plugin · Connector & skills): Prospect, enrich leads, load outreach sequences, and query sales analytics with Apollo.io — one-click MCP server integration for Claude Code and Cowork.",
      "enabled": true
    }
  },
  {
    "key": "mp-tradeos-ai",
    "kind": "skill",
    "name": "TradeOS AI",
    "vendor": "Community · Connector & skill · tradeos-ai/tradeos-mcp",
    "description": "TradeOS MCP for Claude: agentic technical analysis of XAUUSD, stocks, crypto, and forex with multi-timeframe charts, ticker search, and macro context. Build AI trading agents for 24/7 smart alerts—no coding required. After installation, connect TradeOS and sign in via Settings > Connectors (Claude Code: /mcp).",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-tradeos-ai",
      "name": "TradeOS AI",
      "description": "TradeOS MCP for Claude: agentic technical analysis of XAUUSD, stocks, crypto, and forex with multi-timeframe charts, ticker search, and macro context. Build AI trading agents for 24/7 smart alerts—no coding required. After installation, con",
      "instructions": "Apply the \"TradeOS AI\" plugin skill (tradeos-ai/tradeos-mcp · Connector & skill): TradeOS MCP for Claude: agentic technical analysis of XAUUSD, stocks, crypto, and forex with multi-timeframe charts, ticker search, and macro context. Build AI trading agents for 24/7 smart alerts—no coding required. After installation, connect TradeOS and sign in via Settings > Connectors (Claude Code: /mcp).",
      "enabled": true
    }
  },
  {
    "key": "mp-tradingcalc",
    "kind": "skill",
    "name": "TradingCalc",
    "vendor": "Community · Connector & skill · skalinin909/tradingcalc-mcp",
    "description": "Exact trading math for Claude: Black-Scholes and options payoff, forex position size and pip value, VaR and Sharpe, plus crypto futures PnL and liquidation. Deterministic tools, not AI estimates; the current tool list is on tradingcalc.io and in the MCP tools/list reply.",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-tradingcalc",
      "name": "TradingCalc",
      "description": "Exact trading math for Claude: Black-Scholes and options payoff, forex position size and pip value, VaR and Sharpe, plus crypto futures PnL and liquidation. Deterministic tools, not AI estimates; the current tool list is on tradingcalc.io a",
      "instructions": "Apply the \"TradingCalc\" plugin skill (skalinin909/tradingcalc-mcp · Connector & skill): Exact trading math for Claude: Black-Scholes and options payoff, forex position size and pip value, VaR and Sharpe, plus crypto futures PnL and liquidation. Deterministic tools, not AI estimates; the current tool list is on tradingcalc.io and in the MCP tools/list reply.",
      "enabled": true
    }
  },
  {
    "key": "mp-servicenow-sdk",
    "kind": "skill",
    "name": "servicenow-sdk",
    "vendor": "Skill · servicenow/sdk",
    "description": "Create, edit, and deploy ServiceNow applications with the Fluent SDK effortlessly through Claude. Helps developers build, extend, and manage ServiceNow applications, workflows, and agents using the ServiceNow SDK.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-servicenow-sdk",
      "name": "servicenow-sdk",
      "description": "Create, edit, and deploy ServiceNow applications with the Fluent SDK effortlessly through Claude. Helps developers build, extend, and manage ServiceNow applications, workflows, and agents using the ServiceNow SDK.",
      "instructions": "Apply the \"servicenow-sdk\" plugin skill (servicenow/sdk · Skill): Create, edit, and deploy ServiceNow applications with the Fluent SDK effortlessly through Claude. Helps developers build, extend, and manage ServiceNow applications, workflows, and agents using the ServiceNow SDK.",
      "enabled": true
    }
  },
  {
    "key": "mp-securitymaxxing",
    "kind": "skill",
    "name": "securitymaxxing",
    "vendor": "Community · Commands & skills · kenjichristopherv-del/securitymaxxing",
    "description": "Evidence-based application security for Claude Code. Slash commands that audit your codebase for real, exploitable vulnerabilities (OWASP Top 10, API Top 10, LLM Top 10) with file:line proof and patches, plus skills that make Claude write secure code by default. Built for software engineers and vibe coders alike.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-securitymaxxing",
      "name": "securitymaxxing",
      "description": "Evidence-based application security for Claude Code. Slash commands that audit your codebase for real, exploitable vulnerabilities (OWASP Top 10, API Top 10, LLM Top 10) with file:line proof and patches, plus skills that make Claude write s",
      "instructions": "Apply the \"securitymaxxing\" plugin skill (kenjichristopherv-del/securitymaxxing · Commands & skills): Evidence-based application security for Claude Code. Slash commands that audit your codebase for real, exploitable vulnerabilities (OWASP Top 10, API Top 10, LLM Top 10) with file:line proof and patches, plus skills that make Claude write secure code by default. Built for software engineers and vibe coders alike.",
      "enabled": true
    }
  },
  {
    "key": "mp-cocounsel-legal",
    "kind": "skill",
    "name": "cocounsel-legal",
    "vendor": "Connector & skill · anthropics/claude-for-legal",
    "description": "CoCounsel Legal delivers comprehensive Westlaw Deep Research reports with inline, linked citations to Westlaw and Practical Law sources.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cocounsel-legal",
      "name": "cocounsel-legal",
      "description": "CoCounsel Legal delivers comprehensive Westlaw Deep Research reports with inline, linked citations to Westlaw and Practical Law sources.",
      "instructions": "Apply the \"cocounsel-legal\" plugin skill (anthropics/claude-for-legal · Connector & skill): CoCounsel Legal delivers comprehensive Westlaw Deep Research reports with inline, linked citations to Westlaw and Practical Law sources.",
      "enabled": true
    }
  },
  {
    "key": "mp-amazon-selling-partner",
    "kind": "skill",
    "name": "Amazon Selling Partner",
    "vendor": "Commands, connector & skills · By Amazon",
    "description": "Connect your Amazon Seller Central account to Claude. Ask about sales, inventory, and listing performance and get recommendations grounded in your own data, not generic advice. Review and approve every action, without switching back to Seller Central. Currently in beta.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-amazon-selling-partner",
      "name": "Amazon Selling Partner",
      "description": "Connect your Amazon Seller Central account to Claude. Ask about sales, inventory, and listing performance and get recommendations grounded in your own data, not generic advice. Review and approve every action, without switching back to Sell",
      "instructions": "Apply the \"Amazon Selling Partner\" plugin skill (By Amazon · Commands, connector & skills): Connect your Amazon Seller Central account to Claude. Ask about sales, inventory, and listing performance and get recommendations grounded in your own data, not generic advice. Review and approve every action, without switching back to Seller Central. Currently in beta.",
      "enabled": true
    }
  },
  {
    "key": "mp-asset-generator",
    "kind": "skill",
    "name": "Asset Generator",
    "vendor": "Community · Agents, connector & skills · blueprint-studio-ai/claude-code-asset-generator",
    "description": "On-brand images and visual assets in Claude Code and Codex with Blueprint Studio Asset Generator, from Blueprint Studio, a design and development studio. Studio clients get their official logos, brand guides and Styles built in.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-asset-generator",
      "name": "Asset Generator",
      "description": "On-brand images and visual assets in Claude Code and Codex with Blueprint Studio Asset Generator, from Blueprint Studio, a design and development studio. Studio clients get their official logos, brand guides and Styles built in.",
      "instructions": "Apply the \"Asset Generator\" plugin skill (blueprint-studio-ai/claude-code-asset-generator · Agents, connector & skills): On-brand images and visual assets in Claude Code and Codex with Blueprint Studio Asset Generator, from Blueprint Studio, a design and development studio. Studio clients get their official logos, brand guides and Styles built in.",
      "enabled": true
    }
  },
  {
    "key": "mp-slideworks",
    "kind": "skill",
    "name": "Slideworks",
    "vendor": "New · Connector & skill · By Slideworks",
    "description": "Build consulting-grade PowerPoint decks from Slideworks' curated library: browses its reference slides and core layouts for each slide, renders the deck on the Slideworks master, inserts it once.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-slideworks",
      "name": "Slideworks",
      "description": "Build consulting-grade PowerPoint decks from Slideworks' curated library: browses its reference slides and core layouts for each slide, renders the deck on the Slideworks master, inserts it once.",
      "instructions": "Apply the \"Slideworks\" plugin skill (By Slideworks · Connector & skill): Build consulting-grade PowerPoint decks from Slideworks' curated library: browses its reference slides and core layouts for each slide, renders the deck on the Slideworks master, inserts it once.",
      "enabled": true
    }
  },
  {
    "key": "mp-claude-ghost-writer",
    "kind": "skill",
    "name": "Claude ghost writer",
    "vendor": "Community · Skills · simonediroma/claude-ghost-writer",
    "description": "Collaborative ghost writing assistant for books and long-form writing. Full onboarding (author interview, book brainstorm, voice fingerprint) + structured writing cycle (concept dialogue, drafting, hostile critique, integration). Supports 6 genre presets, 5 reader personas, long-form mode, and session resume. Based on the quantum_fatalism writing method.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-claude-ghost-writer",
      "name": "Claude ghost writer",
      "description": "Collaborative ghost writing assistant for books and long-form writing. Full onboarding (author interview, book brainstorm, voice fingerprint) + structured writing cycle (concept dialogue, drafting, hostile critique, integration). Supports 6",
      "instructions": "Apply the \"Claude ghost writer\" plugin skill (simonediroma/claude-ghost-writer · Skills): Collaborative ghost writing assistant for books and long-form writing. Full onboarding (author interview, book brainstorm, voice fingerprint) + structured writing cycle (concept dialogue, drafting, hostile critique, integration). Supports 6 genre presets, 5 reader personas, long-form mode, and session resume. Based on the quantum_fatalism writing method.",
      "enabled": true
    }
  },
  {
    "key": "mp-owasp-security-audit",
    "kind": "skill",
    "name": "OWASP Security Audit",
    "vendor": "Community · Skill · ayman-benmada/owasp-security-audit",
    "description": "Audits your codebase against the OWASP Top 10:2025 and produces an evidence-backed security report. Detects the actual stack and execution context, rates severity and confidence separately, masks secrets, and asks before running project or third-party code.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-owasp-security-audit",
      "name": "OWASP Security Audit",
      "description": "Audits your codebase against the OWASP Top 10:2025 and produces an evidence-backed security report. Detects the actual stack and execution context, rates severity and confidence separately, masks secrets, and asks before running project or ",
      "instructions": "Apply the \"OWASP Security Audit\" plugin skill (ayman-benmada/owasp-security-audit · Skill): Audits your codebase against the OWASP Top 10:2025 and produces an evidence-backed security report. Detects the actual stack and execution context, rates severity and confidence separately, masks secrets, and asks before running project or third-party code.",
      "enabled": true
    }
  },
  {
    "key": "mp-grafana-cloud",
    "kind": "skill",
    "name": "Grafana Cloud",
    "vendor": "Connector & skill · grafana/ai-marketplace",
    "description": "Hosted MCP server for AI-assisted Grafana Cloud observability — no local installation required.",
    "brandId": "grafana",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-grafana-cloud",
      "name": "Grafana Cloud",
      "description": "Hosted MCP server for AI-assisted Grafana Cloud observability — no local installation required.",
      "instructions": "Apply the \"Grafana Cloud\" plugin skill (grafana/ai-marketplace · Connector & skill): Hosted MCP server for AI-assisted Grafana Cloud observability — no local installation required.",
      "enabled": true
    }
  },
  {
    "key": "mp-cold-email-linkedin-outreach-deliverability",
    "kind": "skill",
    "name": "Cold Email, LinkedIn Outreach & Deliverability",
    "vendor": "Community · Skills · grayskripko/marketing-skills",
    "description": "Cold email and LinkedIn outreach for B2B prospecting: write cold outreach emails, subject lines, follow-ups and LinkedIn connection requests or messages. Use it when nobody replies to your sales emails (paste one to see why and get a rewrite), a prospect went quiet after your first email and needs a follow-up, your emails land in spam or junk, or you have notes about a prospect or a page you link and want a personalized first line. Checks an email, merge fields, opt-out line and pasted SPF, DKIM",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cold-email-linkedin-outreach-deliverability",
      "name": "Cold Email, LinkedIn Outreach & Deliverability",
      "description": "Cold email and LinkedIn outreach for B2B prospecting: write cold outreach emails, subject lines, follow-ups and LinkedIn connection requests or messages. Use it when nobody replies to your sales emails (paste one to see why and get a rewrit",
      "instructions": "Apply the \"Cold Email, LinkedIn Outreach & Deliverability\" plugin skill (grayskripko/marketing-skills · Skills): Cold email and LinkedIn outreach for B2B prospecting: write cold outreach emails, subject lines, follow-ups and LinkedIn connection requests or messages. Use it when nobody replies to your sales emails (paste one to see why and get a rewrite), a prospect went quiet after your first email and needs a follow-up, your emails land in spam or junk, or you have notes about a prospect or a page you link and want a personalized first line. Checks an email, merge fields, opt-out line and pasted SPF, DKIM",
      "enabled": true
    }
  },
  {
    "key": "mp-career-navigator",
    "kind": "skill",
    "name": "Career Navigator",
    "vendor": "Community · Agents, connectors & skills · tmargolis/career-navigator",
    "description": "AI-powered end-to-end job search companion. Combines recruiter, career coach, reverse recruiter, and market analyst into a single intelligent platform with a feedback loop that learns what works for you.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-career-navigator",
      "name": "Career Navigator",
      "description": "AI-powered end-to-end job search companion. Combines recruiter, career coach, reverse recruiter, and market analyst into a single intelligent platform with a feedback loop that learns what works for you.",
      "instructions": "Apply the \"Career Navigator\" plugin skill (tmargolis/career-navigator · Agents, connectors & skills): AI-powered end-to-end job search companion. Combines recruiter, career coach, reverse recruiter, and market analyst into a single intelligent platform with a feedback loop that learns what works for you.",
      "enabled": true
    }
  },
  {
    "key": "mp-nvidia-skills",
    "kind": "skill",
    "name": "NVIDIA Skills",
    "vendor": "Hooks & skill · nvidia/skills",
    "description": "Find the right NVIDIA skill for GPU acceleration, CUDA, AI agents, data loading, training, inference, robotics, Physical AI, Omniverse, simulation, and other NVIDIA-powered workflows.",
    "brandId": "nvidia",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-nvidia-skills",
      "name": "NVIDIA Skills",
      "description": "Find the right NVIDIA skill for GPU acceleration, CUDA, AI agents, data loading, training, inference, robotics, Physical AI, Omniverse, simulation, and other NVIDIA-powered workflows.",
      "instructions": "Apply the \"NVIDIA Skills\" plugin skill (nvidia/skills · Hooks & skill): Find the right NVIDIA skill for GPU acceleration, CUDA, AI agents, data loading, training, inference, robotics, Physical AI, Omniverse, simulation, and other NVIDIA-powered workflows.",
      "enabled": true
    }
  },
  {
    "key": "mp-langfuse",
    "kind": "skill",
    "name": "Langfuse",
    "vendor": "Skills · langfuse/skills",
    "description": "Skills for working with Langfuse, the open-source LLM engineering platform for tracing, prompt management, and evaluation.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-langfuse",
      "name": "Langfuse",
      "description": "Skills for working with Langfuse, the open-source LLM engineering platform for tracing, prompt management, and evaluation.",
      "instructions": "Apply the \"Langfuse\" plugin skill (langfuse/skills · Skills): Skills for working with Langfuse, the open-source LLM engineering platform for tracing, prompt management, and evaluation.",
      "enabled": true
    }
  },
  {
    "key": "mp-arcads-ai",
    "kind": "skill",
    "name": "Arcads AI",
    "vendor": "Community · Connector & skills · arcads-ai/skills",
    "description": "Reusable AI skills for creating high-converting ads with Arcads — spy on competitors, clone winning hooks and static ads, and route any image/video generation to the right Arcads MCP tool.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-arcads-ai",
      "name": "Arcads AI",
      "description": "Reusable AI skills for creating high-converting ads with Arcads — spy on competitors, clone winning hooks and static ads, and route any image/video generation to the right Arcads MCP tool.",
      "instructions": "Apply the \"Arcads AI\" plugin skill (arcads-ai/skills · Connector & skills): Reusable AI skills for creating high-converting ads with Arcads — spy on competitors, clone winning hooks and static ads, and route any image/video generation to the right Arcads MCP tool.",
      "enabled": true
    }
  },
  {
    "key": "mp-grafana-self-hosted",
    "kind": "skill",
    "name": "Grafana (self-hosted)",
    "vendor": "Local MCP server & skill · grafana/ai-marketplace",
    "description": "For self-hosted Grafana, or any Grafana with a service-account token: dashboards, Prometheus, Loki, alerting, incidents, and OnCall via the Grafana MCP server, run locally in Docker.",
    "brandId": "grafana",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-grafana-self-hosted",
      "name": "Grafana (self-hosted)",
      "description": "For self-hosted Grafana, or any Grafana with a service-account token: dashboards, Prometheus, Loki, alerting, incidents, and OnCall via the Grafana MCP server, run locally in Docker.",
      "instructions": "Apply the \"Grafana (self-hosted)\" plugin skill (grafana/ai-marketplace · Local MCP server & skill): For self-hosted Grafana, or any Grafana with a service-account token: dashboards, Prometheus, Loki, alerting, incidents, and OnCall via the Grafana MCP server, run locally in Docker.",
      "enabled": true
    }
  },
  {
    "key": "mp-claude-context-auto-handoff",
    "kind": "skill",
    "name": "claude-context-auto-handoff",
    "vendor": "Community · Hooks, local MCP servers & skills · ethualo/claude-context-auto-handoff",
    "description": "Automatically saves session context and generates handoff manifests before Claude compacts or stops.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-claude-context-auto-handoff",
      "name": "claude-context-auto-handoff",
      "description": "Automatically saves session context and generates handoff manifests before Claude compacts or stops.",
      "instructions": "Apply the \"claude-context-auto-handoff\" plugin skill (ethualo/claude-context-auto-handoff · Hooks, local MCP servers & skills): Automatically saves session context and generates handoff manifests before Claude compacts or stops.",
      "enabled": true
    }
  },
  {
    "key": "mp-employment-legal",
    "kind": "skill",
    "name": "employment-legal",
    "vendor": "Agent, connectors & skills · anthropics/claude-for-legal",
    "description": "Reviews hires and terminations for jurisdiction-specific risk flags, classifies workers against the controlling state test, tracks leave deadlines before they're missed, runs internal investigations, and drafts policies with state supplements where the law differs.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-employment-legal",
      "name": "employment-legal",
      "description": "Reviews hires and terminations for jurisdiction-specific risk flags, classifies workers against the controlling state test, tracks leave deadlines before they're missed, runs internal investigations, and drafts policies with state supplemen",
      "instructions": "Apply the \"employment-legal\" plugin skill (anthropics/claude-for-legal · Agent, connectors & skills): Reviews hires and terminations for jurisdiction-specific risk flags, classifies workers against the controlling state test, tracks leave deadlines before they're missed, runs internal investigations, and drafts policies with state supplements where the law differs.",
      "enabled": true
    }
  },
  {
    "key": "mp-incident-io",
    "kind": "skill",
    "name": "incident.io",
    "vendor": "Connector & skills · incident-io/skills",
    "description": "Makes your agent fluent in incident.io: responding to and investigating incidents, working with on-call schedules and escalations, and authoring the operational content — runbooks, skills, and plugins — that incident.io investigations draw on. Bundles the official incident.io MCP server.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-incident-io",
      "name": "incident.io",
      "description": "Makes your agent fluent in incident.io: responding to and investigating incidents, working with on-call schedules and escalations, and authoring the operational content — runbooks, skills, and plugins — that incident.io investigations draw ",
      "instructions": "Apply the \"incident.io\" plugin skill (incident-io/skills · Connector & skills): Makes your agent fluent in incident.io: responding to and investigating incidents, working with on-call schedules and escalations, and authoring the operational content — runbooks, skills, and plugins — that incident.io investigations draw on. Bundles the official incident.io MCP server.",
      "enabled": true
    }
  },
  {
    "key": "mp-adcopilot-for-google-ads-google-analytics-google-search-",
    "kind": "skill",
    "name": "AdCopilot for Google Ads, Google Analytics, Google Search Console & Google Tag Manager",
    "vendor": "Community · Local MCP server & skill · By ContentaSoft AB",
    "description": "The AI agent that runs your Google Ads. Audit wasted spend, mine search terms, build campaigns and fix conversion tracking, with Google Analytics, Google Search Console and Google Tag Manager live in the same chat. AdCopilot proposes each change first. For a hard stop, set your AI client to ask before AdCopilot's write tools: Needs approval in Claude; in Cursor, use the Allowlist run mode and keep them off the allowlist (Cursor's cloud agents never ask). AdCopilot never deletes anything but a Agent, commands, connector & skills atromxintelligence/adcopilot-claude-plugin 3D CAD Converter 3D CAD Converter on your Windows PC from your AI agent: converting STEP, IGES, STL, OBJ, FBX, glTF, 3MF and other 3D/CAD files. Runs locally on your files.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-adcopilot-for-google-ads-google-analytics-google-search-",
      "name": "AdCopilot for Google Ads, Google Analytics, Google Search Console & Google Tag M",
      "description": "The AI agent that runs your Google Ads. Audit wasted spend, mine search terms, build campaigns and fix conversion tracking, with Google Analytics, Google Search Console and Google Tag Manager live in the same chat. AdCopilot proposes each c",
      "instructions": "Apply the \"AdCopilot for Google Ads, Google Analytics, Google Search Console & Google Tag Manager\" plugin skill (By ContentaSoft AB · Local MCP server & skill): The AI agent that runs your Google Ads. Audit wasted spend, mine search terms, build campaigns and fix conversion tracking, with Google Analytics, Google Search Console and Google Tag Manager live in the same chat. AdCopilot proposes each change first. For a hard stop, set your AI client to ask before AdCopilot's write tools: Needs approval in Claude; in Cursor, use the Allowlist run mode and keep them off the allowlist (Cursor's cloud agents never ask). AdCopilot never deletes anything but a Agent, commands, connector & skills atromxintelligence/adcopilot-claude-plugin 3D CAD Converter 3D CAD Converter on your Windows PC from your AI agent: converting STEP, IGES, STL, OBJ, FBX, glTF, 3MF and other 3D/CAD files. Runs locally on your files.",
      "enabled": true
    }
  },
  {
    "key": "mp-codex-review",
    "kind": "skill",
    "name": "codex-review",
    "vendor": "Community · Skills · lud1161/codex-review-skill",
    "description": "Send your implementation plan to OpenAI Codex CLI for iterative review. Claude and Codex go back-and-forth until Codex approves the plan.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-codex-review",
      "name": "codex-review",
      "description": "Send your implementation plan to OpenAI Codex CLI for iterative review. Claude and Codex go back-and-forth until Codex approves the plan.",
      "instructions": "Apply the \"codex-review\" plugin skill (lud1161/codex-review-skill · Skills): Send your implementation plan to OpenAI Codex CLI for iterative review. Claude and Codex go back-and-forth until Codex approves the plan.",
      "enabled": true
    }
  },
  {
    "key": "mp-hunter",
    "kind": "skill",
    "name": "Hunter",
    "vendor": "Connector & skills · hunter-io/claude-plugin",
    "description": "Find and verify professional email addresses, search contacts by domain, enrich company and person data, organize leads and lists, run outreach sequences, and push to your CRM -- directly in Claude.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-hunter",
      "name": "Hunter",
      "description": "Find and verify professional email addresses, search contacts by domain, enrich company and person data, organize leads and lists, run outreach sequences, and push to your CRM -- directly in Claude.",
      "instructions": "Apply the \"Hunter\" plugin skill (hunter-io/claude-plugin · Connector & skills): Find and verify professional email addresses, search contacts by domain, enrich company and person data, organize leads and lists, run outreach sequences, and push to your CRM -- directly in Claude.",
      "enabled": true
    }
  },
  {
    "key": "mp-corporate-legal",
    "kind": "skill",
    "name": "corporate-legal",
    "vendor": "Agent, connectors & skills · anthropics/claude-for-legal",
    "description": "Runs M&A diligence at scale with cited tabular review, builds disclosure schedules and closing checklists, drafts board consents and minutes in house format, and tracks entity compliance deadlines across jurisdictions.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-corporate-legal",
      "name": "corporate-legal",
      "description": "Runs M&A diligence at scale with cited tabular review, builds disclosure schedules and closing checklists, drafts board consents and minutes in house format, and tracks entity compliance deadlines across jurisdictions.",
      "instructions": "Apply the \"corporate-legal\" plugin skill (anthropics/claude-for-legal · Agent, connectors & skills): Runs M&A diligence at scale with cited tabular review, builds disclosure schedules and closing checklists, drafts board consents and minutes in house format, and tracks entity compliance deadlines across jurisdictions.",
      "enabled": true
    }
  },
  {
    "key": "mp-liquid-glass",
    "kind": "skill",
    "name": "liquid-glass",
    "vendor": "Community · Skill · heyparsadev/liquid-glass-skill",
    "description": "Liquid Glass for SwiftUI on iOS 26 and iOS 27: an API reference verified against Apple's docs, system chrome (toolbars, tab bars, search, sheets) with the iOS 27 APIs and how to gate them, HIG rules, contrast measured on iOS 27, accessibility, performance, anti-patterns, patterns, ten example screens, and a linter that catches invented APIs. Also answers design questions about Liquid Glass in iPhone, iPad, and Mac apps, without code.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-liquid-glass",
      "name": "liquid-glass",
      "description": "Liquid Glass for SwiftUI on iOS 26 and iOS 27: an API reference verified against Apple's docs, system chrome (toolbars, tab bars, search, sheets) with the iOS 27 APIs and how to gate them, HIG rules, contrast measured on iOS 27, accessibili",
      "instructions": "Apply the \"liquid-glass\" plugin skill (heyparsadev/liquid-glass-skill · Skill): Liquid Glass for SwiftUI on iOS 26 and iOS 27: an API reference verified against Apple's docs, system chrome (toolbars, tab bars, search, sheets) with the iOS 27 APIs and how to gate them, HIG rules, contrast measured on iOS 27, accessibility, performance, anti-patterns, patterns, ten example screens, and a linter that catches invented APIs. Also answers design questions about Liquid Glass in iPhone, iPad, and Mac apps, without code.",
      "enabled": true
    }
  },
  {
    "key": "mp-uxkin",
    "kind": "skill",
    "name": "UXKIN",
    "vendor": "Community · Connector & skill · uxkin/agent",
    "description": "Real UI, not AI slop. The no-ui-slop skill plus the UXKIN MCP server, so Claude looks at real app screens, user flows and website design systems before it builds a screen.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-uxkin",
      "name": "UXKIN",
      "description": "Real UI, not AI slop. The no-ui-slop skill plus the UXKIN MCP server, so Claude looks at real app screens, user flows and website design systems before it builds a screen.",
      "instructions": "Apply the \"UXKIN\" plugin skill (uxkin/agent · Connector & skill): Real UI, not AI slop. The no-ui-slop skill plus the UXKIN MCP server, so Claude looks at real app screens, user flows and website design systems before it builds a screen.",
      "enabled": true
    }
  },
  {
    "key": "mp-decision-council",
    "kind": "skill",
    "name": "Decision Council",
    "vendor": "Community · Agents & skills · fusion-software-ltd/decision-council",
    "description": "Assemble AI advisors to debate decisions, cross-examine reasoning, and produce scored recommendations. Handles directional (should we?), comparative (A vs B?), and binary (go/no-go) decisions with structured cross-examination and consensus checks.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-decision-council",
      "name": "Decision Council",
      "description": "Assemble AI advisors to debate decisions, cross-examine reasoning, and produce scored recommendations. Handles directional (should we?), comparative (A vs B?), and binary (go/no-go) decisions with structured cross-examination and consensus ",
      "instructions": "Apply the \"Decision Council\" plugin skill (fusion-software-ltd/decision-council · Agents & skills): Assemble AI advisors to debate decisions, cross-examine reasoning, and produce scored recommendations. Handles directional (should we?), comparative (A vs B?), and binary (go/no-go) decisions with structured cross-examination and consensus checks.",
      "enabled": true
    }
  },
  {
    "key": "mp-netlify",
    "kind": "skill",
    "name": "Netlify",
    "vendor": "Community · Connector & skills · netlify/context-and-tools",
    "description": "Netlify platform skills for Claude Code",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-netlify",
      "name": "Netlify",
      "description": "Netlify platform skills for Claude Code",
      "instructions": "Apply the \"Netlify\" plugin skill (netlify/context-and-tools · Connector & skills): Netlify platform skills for Claude Code",
      "enabled": true
    }
  },
  {
    "key": "mp-dart-and-flutter",
    "kind": "skill",
    "name": "Dart and Flutter",
    "vendor": "Local MCP server & skills · flutter/agent-plugins",
    "description": "Official Claude plugin for Dart and Flutter that installs Flutter/Dart Skills and Dart MCP server for building natively compiled, visually stunning applications for mobile, web, desktop, and embedded devices from a single codebase",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-dart-and-flutter",
      "name": "Dart and Flutter",
      "description": "Official Claude plugin for Dart and Flutter that installs Flutter/Dart Skills and Dart MCP server for building natively compiled, visually stunning applications for mobile, web, desktop, and embedded devices from a single codebase",
      "instructions": "Apply the \"Dart and Flutter\" plugin skill (flutter/agent-plugins · Local MCP server & skills): Official Claude plugin for Dart and Flutter that installs Flutter/Dart Skills and Dart MCP server for building natively compiled, visually stunning applications for mobile, web, desktop, and embedded devices from a single codebase",
      "enabled": true
    }
  },
  {
    "key": "mp-qt-development-skills",
    "kind": "skill",
    "name": "Qt Development Skills",
    "vendor": "Agents, connector & skills · theqtcompanyrnd/agent-skills",
    "description": "Agentic engineering skills for Qt software development, including Qt C++/QML code review, QML coding, and Qt C++/QML code documentation. These skills use AI and can make mistakes. Always double-check the output carefully.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-qt-development-skills",
      "name": "Qt Development Skills",
      "description": "Agentic engineering skills for Qt software development, including Qt C++/QML code review, QML coding, and Qt C++/QML code documentation. These skills use AI and can make mistakes. Always double-check the output carefully.",
      "instructions": "Apply the \"Qt Development Skills\" plugin skill (theqtcompanyrnd/agent-skills · Agents, connector & skills): Agentic engineering skills for Qt software development, including Qt C++/QML code review, QML coding, and Qt C++/QML code documentation. These skills use AI and can make mistakes. Always double-check the output carefully.",
      "enabled": true
    }
  },
  {
    "key": "mp-ambition-lenses",
    "kind": "skill",
    "name": "Ambition Lenses",
    "vendor": "Community · Hook & skill · jamesfincher/ambition-lenses",
    "description": "Super-developer operating philosophy for AI agents: applies Speed, Altitude, Depth and Range to every substantive task, with countermeasures for known AI failure modes.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ambition-lenses",
      "name": "Ambition Lenses",
      "description": "Super-developer operating philosophy for AI agents: applies Speed, Altitude, Depth and Range to every substantive task, with countermeasures for known AI failure modes.",
      "instructions": "Apply the \"Ambition Lenses\" plugin skill (jamesfincher/ambition-lenses · Hook & skill): Super-developer operating philosophy for AI agents: applies Speed, Altitude, Depth and Range to every substantive task, with countermeasures for known AI failure modes.",
      "enabled": true
    }
  },
  {
    "key": "mp-learning-framework",
    "kind": "skill",
    "name": "learning-framework",
    "vendor": "Community · Skills · ironyjk/learning-framework",
    "description": "Adult learning & knowledge management meta-router — 12 cognitive science-based frameworks (Zettelkasten, Second Brain/PARA, Evergreen Notes, Spaced Repetition, Active Recall, Feynman Technique, Interleaving, Deliberate Practice, Chunking, Deep Work, Pomodoro, Metalearning). Based on Ebbinghaus, Roediger, Karpicke, Bjork, Ericsson research. Korean learner context (SAT, civil service, CPA, 회독). Invoke /learn.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-learning-framework",
      "name": "learning-framework",
      "description": "Adult learning & knowledge management meta-router — 12 cognitive science-based frameworks (Zettelkasten, Second Brain/PARA, Evergreen Notes, Spaced Repetition, Active Recall, Feynman Technique, Interleaving, Deliberate Practice, Chunking, D",
      "instructions": "Apply the \"learning-framework\" plugin skill (ironyjk/learning-framework · Skills): Adult learning & knowledge management meta-router — 12 cognitive science-based frameworks (Zettelkasten, Second Brain/PARA, Evergreen Notes, Spaced Repetition, Active Recall, Feynman Technique, Interleaving, Deliberate Practice, Chunking, Deep Work, Pomodoro, Metalearning). Based on Ebbinghaus, Roediger, Karpicke, Bjork, Ericsson research. Korean learner context (SAT, civil service, CPA, 회독). Invoke /learn.",
      "enabled": true
    }
  },
  {
    "key": "mp-writing-quality",
    "kind": "skill",
    "name": "writing-quality",
    "vendor": "Community · Skills · israelmusondaayliffe/plugins",
    "description": "Intent-aware drafting, rewriting, detect-only review, claim boundaries, and final prose validation.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-writing-quality",
      "name": "writing-quality",
      "description": "Intent-aware drafting, rewriting, detect-only review, claim boundaries, and final prose validation.",
      "instructions": "Apply the \"writing-quality\" plugin skill (israelmusondaayliffe/plugins · Skills): Intent-aware drafting, rewriting, detect-only review, claim boundaries, and final prose validation.",
      "enabled": true
    }
  },
  {
    "key": "mp-ai-governance-legal",
    "kind": "skill",
    "name": "ai-governance-legal",
    "vendor": "Connectors & skills · anthropics/claude-for-legal",
    "description": "Triages proposed AI use cases against your registry, runs impact assessments across the regimes in scope, reviews vendor AI terms for training-on-data and liability gaps, and keeps your AI policy current with practice.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ai-governance-legal",
      "name": "ai-governance-legal",
      "description": "Triages proposed AI use cases against your registry, runs impact assessments across the regimes in scope, reviews vendor AI terms for training-on-data and liability gaps, and keeps your AI policy current with practice.",
      "instructions": "Apply the \"ai-governance-legal\" plugin skill (anthropics/claude-for-legal · Connectors & skills): Triages proposed AI use cases against your registry, runs impact assessments across the regimes in scope, reviews vendor AI terms for training-on-data and liability gaps, and keeps your AI policy current with practice.",
      "enabled": true
    }
  },
  {
    "key": "mp-diagrams",
    "kind": "skill",
    "name": "Diagrams",
    "vendor": "Community · Skill · tirandagan/claude-diagrams",
    "description": "Generate professional diagrams from natural language descriptions using Kroki.io. Supports 20+ diagram types including PlantUML, Mermaid, GraphViz, D2, C4, ERD, and more. Automatically selects the optimal diagram type, generates styled scripts, and renders PNG and SVG images.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-diagrams",
      "name": "Diagrams",
      "description": "Generate professional diagrams from natural language descriptions using Kroki.io. Supports 20+ diagram types including PlantUML, Mermaid, GraphViz, D2, C4, ERD, and more. Automatically selects the optimal diagram type, generates styled scri",
      "instructions": "Apply the \"Diagrams\" plugin skill (tirandagan/claude-diagrams · Skill): Generate professional diagrams from natural language descriptions using Kroki.io. Supports 20+ diagram types including PlantUML, Mermaid, GraphViz, D2, C4, ERD, and more. Automatically selects the optimal diagram type, generates styled scripts, and renders PNG and SVG images.",
      "enabled": true
    }
  },
  {
    "key": "mp-dataverse",
    "kind": "skill",
    "name": "dataverse",
    "vendor": "Skills · microsoft/dataverse-skills",
    "description": "Microsoft Dataverse plugin for coding agents, covering record CRUD, bulk data operations, advanced queries, schema and metadata, administration, security, environment management, and solution lifecycle through MCP, CLI, and SDK workflows.",
    "brandId": "microsoft-365",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-dataverse",
      "name": "dataverse",
      "description": "Microsoft Dataverse plugin for coding agents, covering record CRUD, bulk data operations, advanced queries, schema and metadata, administration, security, environment management, and solution lifecycle through MCP, CLI, and SDK workflows.",
      "instructions": "Apply the \"dataverse\" plugin skill (microsoft/dataverse-skills · Skills): Microsoft Dataverse plugin for coding agents, covering record CRUD, bulk data operations, advanced queries, schema and metadata, administration, security, environment management, and solution lifecycle through MCP, CLI, and SDK workflows.",
      "enabled": true
    }
  },
  {
    "key": "mp-megapowers",
    "kind": "skill",
    "name": "megapowers",
    "vendor": "Community · Hooks & skills · lawzava/megapowers",
    "description": "Native-first workflow plugin for Claude Code and Codex: 16 task skills for planning, test-first implementation, debugging, verification, safe effects, cross-provider review, and orchestration, plus an optional concise output style, a destructive-command tripwire, and a self-diagnosis doctor.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-megapowers",
      "name": "megapowers",
      "description": "Native-first workflow plugin for Claude Code and Codex: 16 task skills for planning, test-first implementation, debugging, verification, safe effects, cross-provider review, and orchestration, plus an optional concise output style, a destru",
      "instructions": "Apply the \"megapowers\" plugin skill (lawzava/megapowers · Hooks & skills): Native-first workflow plugin for Claude Code and Codex: 16 task skills for planning, test-first implementation, debugging, verification, safe effects, cross-provider review, and orchestration, plus an optional concise output style, a destructive-command tripwire, and a self-diagnosis doctor.",
      "enabled": true
    }
  },
  {
    "key": "mp-marketing-ideas-growth-experiments",
    "kind": "skill",
    "name": "Marketing Ideas & Growth Experiments",
    "vendor": "Community · Skills · grayskripko/marketing-skills",
    "description": "Helps a small team decide which marketing ideas deserve money, and whether a test worked. Describe your product and it suggests one main bet and two cheap tests, dropping ideas that break disclosure or platform rules; paste your own list and it ranks it. For one idea, such as a sponsorship or a booth, it works out the most you can pay per customer and per click and whether a quoted price fits. It sets pass and stop lines before a test and reads the results afterwards, showing each rate with its",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-marketing-ideas-growth-experiments",
      "name": "Marketing Ideas & Growth Experiments",
      "description": "Helps a small team decide which marketing ideas deserve money, and whether a test worked. Describe your product and it suggests one main bet and two cheap tests, dropping ideas that break disclosure or platform rules; paste your own list an",
      "instructions": "Apply the \"Marketing Ideas & Growth Experiments\" plugin skill (grayskripko/marketing-skills · Skills): Helps a small team decide which marketing ideas deserve money, and whether a test worked. Describe your product and it suggests one main bet and two cheap tests, dropping ideas that break disclosure or platform rules; paste your own list and it ranks it. For one idea, such as a sponsorship or a booth, it works out the most you can pay per customer and per click and whether a quoted price fits. It sets pass and stop lines before a test and reads the results afterwards, showing each rate with its",
      "enabled": true
    }
  },
  {
    "key": "mp-refero",
    "kind": "skill",
    "name": "Refero",
    "vendor": "Community · Connector & skill · referodesign/refero_skill",
    "description": "Research real product interfaces and design with evidence from Refero.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-refero",
      "name": "Refero",
      "description": "Research real product interfaces and design with evidence from Refero.",
      "instructions": "Apply the \"Refero\" plugin skill (referodesign/refero_skill · Connector & skill): Research real product interfaces and design with evidence from Refero.",
      "enabled": true
    }
  },
  {
    "key": "mp-cowork-memory",
    "kind": "skill",
    "name": "Cowork Memory",
    "vendor": "Community · Hook & skills · msapps-mobile/claude-plugins",
    "description": "Persistent memory across Cowork sessions. Automatically recalls past decisions, file changes, insights, and errors so you never lose context between sessions. Inspired by claude-mem, rebuilt natively for Cowork.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cowork-memory",
      "name": "Cowork Memory",
      "description": "Persistent memory across Cowork sessions. Automatically recalls past decisions, file changes, insights, and errors so you never lose context between sessions. Inspired by claude-mem, rebuilt natively for Cowork.",
      "instructions": "Apply the \"Cowork Memory\" plugin skill (msapps-mobile/claude-plugins · Hook & skills): Persistent memory across Cowork sessions. Automatically recalls past decisions, file changes, insights, and errors so you never lose context between sessions. Inspired by claude-mem, rebuilt natively for Cowork.",
      "enabled": true
    }
  },
  {
    "key": "mp-aikido",
    "kind": "skill",
    "name": "Aikido",
    "vendor": "Community · Local MCP server & skills · aikidosec/aikido-claude-plugin",
    "description": "Aikido Security for Claude Code: scan code (SAST, secrets, IaC) and list all issues from your Aikido feed powered by the Aikido MCP server.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-aikido",
      "name": "Aikido",
      "description": "Aikido Security for Claude Code: scan code (SAST, secrets, IaC) and list all issues from your Aikido feed powered by the Aikido MCP server.",
      "instructions": "Apply the \"Aikido\" plugin skill (aikidosec/aikido-claude-plugin · Local MCP server & skills): Aikido Security for Claude Code: scan code (SAST, secrets, IaC) and list all issues from your Aikido feed powered by the Aikido MCP server.",
      "enabled": true
    }
  },
  {
    "key": "mp-learn",
    "kind": "skill",
    "name": "learn",
    "vendor": "Community · Hook, commands & skill · varmabudharaju/learn",
    "description": "Teaching-first pair programming — ensures developers understand every line written and why",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-learn",
      "name": "learn",
      "description": "Teaching-first pair programming — ensures developers understand every line written and why",
      "instructions": "Apply the \"learn\" plugin skill (varmabudharaju/learn · Hook, commands & skill): Teaching-first pair programming — ensures developers understand every line written and why",
      "enabled": true
    }
  },
  {
    "key": "mp-box",
    "kind": "skill",
    "name": "Box",
    "vendor": "Skills · box/skills",
    "description": "Work with your Box content directly from Claude Code — search files, organize folders, collaborate with your team, and use Box AI to answer questions, summarize documents, and extract data without leaving your workflow.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-box",
      "name": "Box",
      "description": "Work with your Box content directly from Claude Code — search files, organize folders, collaborate with your team, and use Box AI to answer questions, summarize documents, and extract data without leaving your workflow.",
      "instructions": "Apply the \"Box\" plugin skill (box/skills · Skills): Work with your Box content directly from Claude Code — search files, organize folders, collaborate with your team, and use Box AI to answer questions, summarize documents, and extract data without leaving your workflow.",
      "enabled": true
    }
  },
  {
    "key": "mp-product-legal",
    "kind": "skill",
    "name": "product-legal",
    "vendor": "Agent, connectors & skills · anthropics/claude-for-legal",
    "description": "Reviews product launches against your risk calibration, answers 'is this a problem?' questions in minutes, checks marketing copy for claims that need substantiation, and flags upcoming launches that need legal eyes before anyone asks.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-product-legal",
      "name": "product-legal",
      "description": "Reviews product launches against your risk calibration, answers 'is this a problem?' questions in minutes, checks marketing copy for claims that need substantiation, and flags upcoming launches that need legal eyes before anyone asks.",
      "instructions": "Apply the \"product-legal\" plugin skill (anthropics/claude-for-legal · Agent, connectors & skills): Reviews product launches against your risk calibration, answers 'is this a problem?' questions in minutes, checks marketing copy for claims that need substantiation, and flags upcoming launches that need legal eyes before anyone asks.",
      "enabled": true
    }
  },
  {
    "key": "mp-earshot",
    "kind": "skill",
    "name": "earshot",
    "vendor": "Community · Hooks & skill · olegthesnowman/earshot",
    "description": "Hear what Claude Code is doing. A distinct sound for every event, and the closing message, tool calls, failures and permission prompts spoken through your screen reader.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-earshot",
      "name": "earshot",
      "description": "Hear what Claude Code is doing. A distinct sound for every event, and the closing message, tool calls, failures and permission prompts spoken through your screen reader.",
      "instructions": "Apply the \"earshot\" plugin skill (olegthesnowman/earshot · Hooks & skill): Hear what Claude Code is doing. A distinct sound for every event, and the closing message, tool calls, failures and permission prompts spoken through your screen reader.",
      "enabled": true
    }
  },
  {
    "key": "mp-image-deep-research",
    "kind": "skill",
    "name": "Image Deep Research",
    "vendor": "Community · Commands & skill · ridelink0/image-deep-research",
    "description": "Image deep research for Claude Code and Codex: find reference images on open, licensed collections (Openverse, Wikimedia Commons, Art Institute of Chicago, the Met) with every URL verified and every licence kept, render real websites into screenshot contact sheets, measure a live site's palette and typefaces, and build moodboards - visual research for design references, styles, palettes, typefaces, materials and competitors.",
    "brandId": "render",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-image-deep-research",
      "name": "Image Deep Research",
      "description": "Image deep research for Claude Code and Codex: find reference images on open, licensed collections (Openverse, Wikimedia Commons, Art Institute of Chicago, the Met) with every URL verified and every licence kept, render real websites into s",
      "instructions": "Apply the \"Image Deep Research\" plugin skill (ridelink0/image-deep-research · Commands & skill): Image deep research for Claude Code and Codex: find reference images on open, licensed collections (Openverse, Wikimedia Commons, Art Institute of Chicago, the Met) with every URL verified and every licence kept, render real websites into screenshot contact sheets, measure a live site's palette and typefaces, and build moodboards - visual research for design references, styles, palettes, typefaces, materials and competitors.",
      "enabled": true
    }
  },
  {
    "key": "mp-travel-vibes-trip-itineraries",
    "kind": "skill",
    "name": "Travel Vibes: Trip Itineraries",
    "vendor": "Community · Connector & skill · travel-vibes-ai/travel-vibes-claude-plugin",
    "description": "Travel Vibes helps you plan trips by turning your preferences into full itineraries. Get a day-by-day plan with flights, accommodation, activities, budget, maps, and more. Save and edit your itinerary in Scratchpad, and share it with travel buddies. No forms or rigid templates, just describe your vibe and get a ready-to-use plan.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-travel-vibes-trip-itineraries",
      "name": "Travel Vibes: Trip Itineraries",
      "description": "Travel Vibes helps you plan trips by turning your preferences into full itineraries. Get a day-by-day plan with flights, accommodation, activities, budget, maps, and more. Save and edit your itinerary in Scratchpad, and share it with travel",
      "instructions": "Apply the \"Travel Vibes: Trip Itineraries\" plugin skill (travel-vibes-ai/travel-vibes-claude-plugin · Connector & skill): Travel Vibes helps you plan trips by turning your preferences into full itineraries. Get a day-by-day plan with flights, accommodation, activities, budget, maps, and more. Save and edit your itinerary in Scratchpad, and share it with travel buddies. No forms or rigid templates, just describe your vibe and get a ready-to-use plan.",
      "enabled": true
    }
  },
  {
    "key": "mp-career-compass",
    "kind": "skill",
    "name": "Career Compass",
    "vendor": "Community · Local MCP server & skills · benskamps/career-compass-plugin",
    "description": "Honest job-fit checks in chat. Try it now: paste your resume and a job posting and ask \"Do I fit this?\" No posting at hand? Ask for \"a sample Career Compass fit check\" to see one first. Then tailor your resume, write the cover letter, and prep the interview without padding your history. In Claude Code and Cowork it also remembers your career history and tracks every application, on your own computer.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-career-compass",
      "name": "Career Compass",
      "description": "Honest job-fit checks in chat. Try it now: paste your resume and a job posting and ask \"Do I fit this?\" No posting at hand? Ask for \"a sample Career Compass fit check\" to see one first. Then tailor your resume, write the cover letter, and p",
      "instructions": "Apply the \"Career Compass\" plugin skill (benskamps/career-compass-plugin · Local MCP server & skills): Honest job-fit checks in chat. Try it now: paste your resume and a job posting and ask \"Do I fit this?\" No posting at hand? Ask for \"a sample Career Compass fit check\" to see one first. Then tailor your resume, write the cover letter, and prep the interview without padding your history. In Claude Code and Cowork it also remembers your career history and tracks every application, on your own computer.",
      "enabled": true
    }
  },
  {
    "key": "mp-wordpress-mcp",
    "kind": "skill",
    "name": "wordpress-mcp",
    "vendor": "Community · Connector & skills · msapps-mobile/claude-plugins",
    "description": "Manage WordPress sites through the WordPress MCP Adapter — content, admin, WooCommerce, and more",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-wordpress-mcp",
      "name": "wordpress-mcp",
      "description": "Manage WordPress sites through the WordPress MCP Adapter — content, admin, WooCommerce, and more",
      "instructions": "Apply the \"wordpress-mcp\" plugin skill (msapps-mobile/claude-plugins · Connector & skills): Manage WordPress sites through the WordPress MCP Adapter — content, admin, WooCommerce, and more",
      "enabled": true
    }
  },
  {
    "key": "mp-power-bi-accessibility-pbip-pbir",
    "kind": "skill",
    "name": "Power BI Accessibility (PBIP/PBIR)",
    "vendor": "Community · Skill · iconsulting-s-p-a/pbip-accessibility-skill",
    "description": "Audits and remediates accessibility metadata (altText, tooltips, tab order) in Power BI PBIP/PBIR reports against WCAG / EN 301 549.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-power-bi-accessibility-pbip-pbir",
      "name": "Power BI Accessibility (PBIP/PBIR)",
      "description": "Audits and remediates accessibility metadata (altText, tooltips, tab order) in Power BI PBIP/PBIR reports against WCAG / EN 301 549.",
      "instructions": "Apply the \"Power BI Accessibility (PBIP/PBIR)\" plugin skill (iconsulting-s-p-a/pbip-accessibility-skill · Skill): Audits and remediates accessibility metadata (altText, tooltips, tab order) in Power BI PBIP/PBIR reports against WCAG / EN 301 549.",
      "enabled": true
    }
  },
  {
    "key": "mp-crypto-spot-futures-analyzer",
    "kind": "skill",
    "name": "Crypto Spot Futures Analyzer",
    "vendor": "Community · Skill · keycustodian09-spec/crypto-spot-futures-analyzer",
    "description": "Analyze crypto spot and futures trades, TradingView screenshots, BTC/ETH/altcoin setups, entries, stops, targets, leverage, liquidation risk, technical analysis, risk/reward, position sizing, funding, open interest, DCA and portfolio risk.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-crypto-spot-futures-analyzer",
      "name": "Crypto Spot Futures Analyzer",
      "description": "Analyze crypto spot and futures trades, TradingView screenshots, BTC/ETH/altcoin setups, entries, stops, targets, leverage, liquidation risk, technical analysis, risk/reward, position sizing, funding, open interest, DCA and portfolio risk.",
      "instructions": "Apply the \"Crypto Spot Futures Analyzer\" plugin skill (keycustodian09-spec/crypto-spot-futures-analyzer · Skill): Analyze crypto spot and futures trades, TradingView screenshots, BTC/ETH/altcoin setups, entries, stops, targets, leverage, liquidation risk, technical analysis, risk/reward, position sizing, funding, open interest, DCA and portfolio risk.",
      "enabled": true
    }
  },
  {
    "key": "mp-kling-ai-prompt-generator",
    "kind": "skill",
    "name": "kling-ai-prompt-generator",
    "vendor": "Community · Skill · maciejdzierzek/kling-ai-prompt-generator",
    "description": "Write and improve prompts for Kling AI video generation and pick the right Kling model. Covers VIDEO 3.0, VIDEO 3.0 Turbo, VIDEO 3.0 Omni (including video editing), Motion Control, Avatar 2.0 talking avatars, multi-shot storyboards, Element Reference, Voice Control, native audio, first/last frame control, credit and API costs.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-kling-ai-prompt-generator",
      "name": "kling-ai-prompt-generator",
      "description": "Write and improve prompts for Kling AI video generation and pick the right Kling model. Covers VIDEO 3.0, VIDEO 3.0 Turbo, VIDEO 3.0 Omni (including video editing), Motion Control, Avatar 2.0 talking avatars, multi-shot storyboards, Element",
      "instructions": "Apply the \"kling-ai-prompt-generator\" plugin skill (maciejdzierzek/kling-ai-prompt-generator · Skill): Write and improve prompts for Kling AI video generation and pick the right Kling model. Covers VIDEO 3.0, VIDEO 3.0 Turbo, VIDEO 3.0 Omni (including video editing), Motion Control, Avatar 2.0 talking avatars, multi-shot storyboards, Element Reference, Voice Control, native audio, first/last frame control, credit and API costs.",
      "enabled": true
    }
  },
  {
    "key": "mp-jira-attachment-plugin",
    "kind": "skill",
    "name": "Jira Attachment Plugin",
    "vendor": "Community · Skill · vitorgamer58/jira-attachment-plugin",
    "description": "Skill to download Jira Cloud issue attachments via the official Atlassian MCP so the agent can read them",
    "brandId": "atlassian",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-jira-attachment-plugin",
      "name": "Jira Attachment Plugin",
      "description": "Skill to download Jira Cloud issue attachments via the official Atlassian MCP so the agent can read them",
      "instructions": "Apply the \"Jira Attachment Plugin\" plugin skill (vitorgamer58/jira-attachment-plugin · Skill): Skill to download Jira Cloud issue attachments via the official Atlassian MCP so the agent can read them",
      "enabled": true
    }
  },
  {
    "key": "mp-finance-tutor",
    "kind": "skill",
    "name": "Finance Tutor",
    "vendor": "Community · Skill · mechamis/mechami-plugins",
    "description": "Finance Q&A learning FOR EDUCATIONAL PURPOSES ONLY, not financial advice.",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-finance-tutor",
      "name": "Finance Tutor",
      "description": "Finance Q&A learning FOR EDUCATIONAL PURPOSES ONLY, not financial advice.",
      "instructions": "Apply the \"Finance Tutor\" plugin skill (mechamis/mechami-plugins · Skill): Finance Q&A learning FOR EDUCATIONAL PURPOSES ONLY, not financial advice.",
      "enabled": true
    }
  },
  {
    "key": "mp-carta-investors",
    "kind": "skill",
    "name": "Carta Investors",
    "vendor": "Hook, command & skills · carta/plugins",
    "description": "Carta Investors plugin — write-capable skills for querying and updating investors data, performance benchmarks, regulatory reporting, AGM deck generation, brand extraction, and more via the Carta MCP server",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-carta-investors",
      "name": "Carta Investors",
      "description": "Carta Investors plugin — write-capable skills for querying and updating investors data, performance benchmarks, regulatory reporting, AGM deck generation, brand extraction, and more via the Carta MCP server",
      "instructions": "Apply the \"Carta Investors\" plugin skill (carta/plugins · Hook, command & skills): Carta Investors plugin — write-capable skills for querying and updating investors data, performance benchmarks, regulatory reporting, AGM deck generation, brand extraction, and more via the Carta MCP server",
      "enabled": true
    }
  },
  {
    "key": "mp-ubersuggest",
    "kind": "skill",
    "name": "Ubersuggest",
    "vendor": "Community · Agent, connector & skills · ubersuggest/claude-plugins",
    "description": "Turns Claude into an SEO consultant backed by real Ubersuggest data: keyword research, competitor analysis, site audits, backlinks, content briefs and AI search visibility.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ubersuggest",
      "name": "Ubersuggest",
      "description": "Turns Claude into an SEO consultant backed by real Ubersuggest data: keyword research, competitor analysis, site audits, backlinks, content briefs and AI search visibility.",
      "instructions": "Apply the \"Ubersuggest\" plugin skill (ubersuggest/claude-plugins · Agent, connector & skills): Turns Claude into an SEO consultant backed by real Ubersuggest data: keyword research, competitor analysis, site audits, backlinks, content briefs and AI search visibility.",
      "enabled": true
    }
  },
  {
    "key": "mp-token-shield",
    "kind": "skill",
    "name": "Token Shield",
    "vendor": "Community · Commands & skill · khalilmaaouni/token-shield",
    "description": "A playbook skill that cuts Claude Code token spend: sourced prompt cache rules, session boundary decisions, model tier routing, plugin and MCP pruning, output discipline, and a durable-memory pattern. Ships opt-in tools that read the API usage counters from local transcripts: a measurement script, a context linter, a session telemetry hook, a deterministic advisor that ranks your next best move, and a Token Shield dashboard. Every claim is documented with the check that backs it.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-token-shield",
      "name": "Token Shield",
      "description": "A playbook skill that cuts Claude Code token spend: sourced prompt cache rules, session boundary decisions, model tier routing, plugin and MCP pruning, output discipline, and a durable-memory pattern. Ships opt-in tools that read the API us",
      "instructions": "Apply the \"Token Shield\" plugin skill (khalilmaaouni/token-shield · Commands & skill): A playbook skill that cuts Claude Code token spend: sourced prompt cache rules, session boundary decisions, model tier routing, plugin and MCP pruning, output discipline, and a durable-memory pattern. Ships opt-in tools that read the API usage counters from local transcripts: a measurement script, a context linter, a session telemetry hook, a deterministic advisor that ranks your next best move, and a Token Shield dashboard. Every claim is documented with the check that backs it.",
      "enabled": true
    }
  },
  {
    "key": "mp-eodhd-financial-data-apis",
    "kind": "skill",
    "name": "EODHD Financial Data APIs",
    "vendor": "Community · Agent, connector & skills · eodhistoricaldata/eodhd-claude-skills",
    "description": "Developer-first financial data for Claude — 150k+ tickers, 70+ exchanges, real-time & historical prices, fundamentals, options, technicals, news, sentiment, macro indicators, ESG, and more via EODHD API and MCP Server.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-eodhd-financial-data-apis",
      "name": "EODHD Financial Data APIs",
      "description": "Developer-first financial data for Claude — 150k+ tickers, 70+ exchanges, real-time & historical prices, fundamentals, options, technicals, news, sentiment, macro indicators, ESG, and more via EODHD API and MCP Server.",
      "instructions": "Apply the \"EODHD Financial Data APIs\" plugin skill (eodhistoricaldata/eodhd-claude-skills · Agent, connector & skills): Developer-first financial data for Claude — 150k+ tickers, 70+ exchanges, real-time & historical prices, fundamentals, options, technicals, news, sentiment, macro indicators, ESG, and more via EODHD API and MCP Server.",
      "enabled": true
    }
  },
  {
    "key": "mp-strategy-consultant",
    "kind": "skill",
    "name": "strategy consultant",
    "vendor": "Community · Hook, connector & skills · datadog-labs/claude-code-plugin",
    "description": "Performs the analytical work of a strategy consultant — from problem definition through research, sense-checking, synthesis, and executive-grade client deliverables. Deploys independent research agents and validates findings for accuracy before producing a clear, cliché-free written report. Agents, commands, connectors & skills chipkorvyn/strategy-consultant Datadog icon Datadog Use Datadog directly in Claude Code through a preconfigured Datadog MCP server. Query logs, metrics, traces, dashboards, and more through natural conversation. This plugin is in preview.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-strategy-consultant",
      "name": "strategy consultant",
      "description": "Performs the analytical work of a strategy consultant — from problem definition through research, sense-checking, synthesis, and executive-grade client deliverables. Deploys independent research agents and validates findings for accuracy be",
      "instructions": "Apply the \"strategy consultant\" plugin skill (datadog-labs/claude-code-plugin · Hook, connector & skills): Performs the analytical work of a strategy consultant — from problem definition through research, sense-checking, synthesis, and executive-grade client deliverables. Deploys independent research agents and validates findings for accuracy before producing a clear, cliché-free written report. Agents, commands, connectors & skills chipkorvyn/strategy-consultant Datadog icon Datadog Use Datadog directly in Claude Code through a preconfigured Datadog MCP server. Query logs, metrics, traces, dashboards, and more through natural conversation. This plugin is in preview.",
      "enabled": true
    }
  },
  {
    "key": "mp-earnings-reviewer",
    "kind": "skill",
    "name": "earnings-reviewer",
    "vendor": "Agent & skills · anthropics/financial-services",
    "description": "Earnings call and filings to model update to note draft",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-earnings-reviewer",
      "name": "earnings-reviewer",
      "description": "Earnings call and filings to model update to note draft",
      "instructions": "Apply the \"earnings-reviewer\" plugin skill (anthropics/financial-services · Agent & skills): Earnings call and filings to model update to note draft",
      "enabled": true
    }
  },
  {
    "key": "mp-adwhispr-ads-marketing-agent",
    "kind": "skill",
    "name": "AdWhispr Ads & Marketing Agent",
    "vendor": "Connector & skills · basilnas/adwhispr-claude-plugin",
    "description": "Launch, manage and optimize your own ad accounts from chat, and research any brand's ads. Use when the user wants to see how their campaigns are doing, find wasted spend, pause or resume a campaign, change a budget or targeting, launch a new campaign, or asks who their competitors are and what ads are working. Connects the user's own Meta (Facebook and Instagram), Google, TikTok, X, ChatGPT Ads and LinkedIn accounts: real spend, clicks and conversions, keyword-level diagnostics on Google Search",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-adwhispr-ads-marketing-agent",
      "name": "AdWhispr Ads & Marketing Agent",
      "description": "Launch, manage and optimize your own ad accounts from chat, and research any brand's ads. Use when the user wants to see how their campaigns are doing, find wasted spend, pause or resume a campaign, change a budget or targeting, launch a ne",
      "instructions": "Apply the \"AdWhispr Ads & Marketing Agent\" plugin skill (basilnas/adwhispr-claude-plugin · Connector & skills): Launch, manage and optimize your own ad accounts from chat, and research any brand's ads. Use when the user wants to see how their campaigns are doing, find wasted spend, pause or resume a campaign, change a budget or targeting, launch a new campaign, or asks who their competitors are and what ads are working. Connects the user's own Meta (Facebook and Instagram), Google, TikTok, X, ChatGPT Ads and LinkedIn accounts: real spend, clicks and conversions, keyword-level diagnostics on Google Search",
      "enabled": true
    }
  },
  {
    "key": "mp-writing-desk",
    "kind": "skill",
    "name": "Writing Desk",
    "vendor": "Community · Skills · najikay/claude-writing-desk",
    "description": "Write from what you actually have, and see every change: edits with a change table, honest reviews against your brief or rubric, outlines and drafts built only from your notes with gaps marked, short emails with no invented reasons or dates, and references formatted in APA, IEEE, Chicago, Harvard or MLA without guessed fields.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-writing-desk",
      "name": "Writing Desk",
      "description": "Write from what you actually have, and see every change: edits with a change table, honest reviews against your brief or rubric, outlines and drafts built only from your notes with gaps marked, short emails with no invented reasons or dates",
      "instructions": "Apply the \"Writing Desk\" plugin skill (najikay/claude-writing-desk · Skills): Write from what you actually have, and see every change: edits with a change table, honest reviews against your brief or rubric, outlines and drafts built only from your notes with gaps marked, short emails with no invented reasons or dates, and references formatted in APA, IEEE, Chicago, Harvard or MLA without guessed fields.",
      "enabled": true
    }
  },
  {
    "key": "mp-letmewatch",
    "kind": "skill",
    "name": "letmewatch",
    "vendor": "Commands & skill · binyamineden/letmewatch",
    "description": "Give Claude eyes for video. Extracts key frames using scene detection and lets Claude analyze screen recordings, bug reports, tutorials, and any video content.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-letmewatch",
      "name": "letmewatch",
      "description": "Give Claude eyes for video. Extracts key frames using scene detection and lets Claude analyze screen recordings, bug reports, tutorials, and any video content.",
      "instructions": "Apply the \"letmewatch\" plugin skill (binyamineden/letmewatch · Commands & skill): Give Claude eyes for video. Extracts key frames using scene detection and lets Claude analyze screen recordings, bug reports, tutorials, and any video content.",
      "enabled": true
    }
  },
  {
    "key": "mp-learning-tutor",
    "kind": "skill",
    "name": "learning-tutor",
    "vendor": "Community · Hook & skill · shauigewhite/learning-tutor",
    "description": "AI-powered personal tutor for Claude Code. Supports structured learning, spaced repetition, adaptive teaching styles, and learner profile tracking.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-learning-tutor",
      "name": "learning-tutor",
      "description": "AI-powered personal tutor for Claude Code. Supports structured learning, spaced repetition, adaptive teaching styles, and learner profile tracking.",
      "instructions": "Apply the \"learning-tutor\" plugin skill (shauigewhite/learning-tutor · Hook & skill): AI-powered personal tutor for Claude Code. Supports structured learning, spaced repetition, adaptive teaching styles, and learner profile tracking.",
      "enabled": true
    }
  },
  {
    "key": "mp-prompt-fixer",
    "kind": "skill",
    "name": "Prompt Fixer",
    "vendor": "Community · Skill · chatquill/prompt-fixer",
    "description": "Turns a rough prompt into a precise one by asking a few targeted questions first. Works for code in Claude Code and for everyday writing: emails, posts, reports, plans and slides.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-prompt-fixer",
      "name": "Prompt Fixer",
      "description": "Turns a rough prompt into a precise one by asking a few targeted questions first. Works for code in Claude Code and for everyday writing: emails, posts, reports, plans and slides.",
      "instructions": "Apply the \"Prompt Fixer\" plugin skill (chatquill/prompt-fixer · Skill): Turns a rough prompt into a precise one by asking a few targeted questions first. Works for code in Claude Code and for everyday writing: emails, posts, reports, plans and slides.",
      "enabled": true
    }
  },
  {
    "key": "mp-seo-gsc-wizard",
    "kind": "skill",
    "name": "SEO GSC Wizard",
    "vendor": "Community · Connector & skills · jbobbink/seo-gsc-wizard",
    "description": "Analyze your Google Search Console, Bing and GA4 data in Claude. Run SEO site audits, find content decay, cannibalization and quick wins, check indexing, and get weekly reports.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-seo-gsc-wizard",
      "name": "SEO GSC Wizard",
      "description": "Analyze your Google Search Console, Bing and GA4 data in Claude. Run SEO site audits, find content decay, cannibalization and quick wins, check indexing, and get weekly reports.",
      "instructions": "Apply the \"SEO GSC Wizard\" plugin skill (jbobbink/seo-gsc-wizard · Connector & skills): Analyze your Google Search Console, Bing and GA4 data in Claude. Run SEO site audits, find content decay, cannibalization and quick wins, check indexing, and get weekly reports.",
      "enabled": true
    }
  },
  {
    "key": "mp-retiring-intuit-quickbooks",
    "kind": "skill",
    "name": "[Retiring] Intuit QuickBooks",
    "vendor": "Connector & skills · intuit/quickbooks-claude-plugin",
    "description": "This connector is retiring. It leaves the directory on Dec 22, 2026 and stops working in January 2027. To keep using QuickBooks in Claude, connect Intuit QuickBooks, or Intuit Accountant Suite [Beta] if you're an accountant. Then move your automations and skills over and disconnect this connector. Until it retires, you can still send invoices, estimates and payment links, and get reports, bills, customers, payroll and loan details.",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-retiring-intuit-quickbooks",
      "name": "[Retiring] Intuit QuickBooks",
      "description": "This connector is retiring. It leaves the directory on Dec 22, 2026 and stops working in January 2027. To keep using QuickBooks in Claude, connect Intuit QuickBooks, or Intuit Accountant Suite [Beta] if you're an accountant. Then move your ",
      "instructions": "Apply the \"[Retiring] Intuit QuickBooks\" plugin skill (intuit/quickbooks-claude-plugin · Connector & skills): This connector is retiring. It leaves the directory on Dec 22, 2026 and stops working in January 2027. To keep using QuickBooks in Claude, connect Intuit QuickBooks, or Intuit Accountant Suite [Beta] if you're an accountant. Then move your automations and skills over and disconnect this connector. Until it retires, you can still send invoices, estimates and payment links, and get reports, bills, customers, payroll and loan details.",
      "enabled": true
    }
  },
  {
    "key": "mp-icons8",
    "kind": "skill",
    "name": "Icons8",
    "vendor": "Community · Connector & skills · icons8/agent-skills",
    "description": "Icons8 icons and Ouch! illustrations for coding agents, plus a design pass over what the agent built with them. Locks a project to one icon pack and one illustration style, rejects wrong metaphors and generic art, and checks the finished screen for emoji standing in for icons, missing images, dead placeholders, broken icon imports, keyboard reach, contrast and token drift, fixing what it finds from the catalogue. Bundles the Icons8 MCP server. Animates static SVG illustrations into looped Lottie",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-icons8",
      "name": "Icons8",
      "description": "Icons8 icons and Ouch! illustrations for coding agents, plus a design pass over what the agent built with them. Locks a project to one icon pack and one illustration style, rejects wrong metaphors and generic art, and checks the finished sc",
      "instructions": "Apply the \"Icons8\" plugin skill (icons8/agent-skills · Connector & skills): Icons8 icons and Ouch! illustrations for coding agents, plus a design pass over what the agent built with them. Locks a project to one icon pack and one illustration style, rejects wrong metaphors and generic art, and checks the finished screen for emoji standing in for icons, missing images, dead placeholders, broken icon imports, keyboard reach, contrast and token drift, fixing what it finds from the catalogue. Bundles the Icons8 MCP server. Animates static SVG illustrations into looped Lottie",
      "enabled": true
    }
  },
  {
    "key": "mp-esp32-ai-agent-skill",
    "kind": "skill",
    "name": "ESP32-AI-Agent-Skill",
    "vendor": "Community · Skill · ezrover/esp32-ai-agent-skill",
    "description": "Expert ESP32 embedded systems guidance — chip selection, GPIO validation, code generation (Arduino/ESP-IDF), LVGL UI, and Waveshare board references. Prevents hardware damage through safety validations.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-esp32-ai-agent-skill",
      "name": "ESP32-AI-Agent-Skill",
      "description": "Expert ESP32 embedded systems guidance — chip selection, GPIO validation, code generation (Arduino/ESP-IDF), LVGL UI, and Waveshare board references. Prevents hardware damage through safety validations.",
      "instructions": "Apply the \"ESP32-AI-Agent-Skill\" plugin skill (ezrover/esp32-ai-agent-skill · Skill): Expert ESP32 embedded systems guidance — chip selection, GPIO validation, code generation (Arduino/ESP-IDF), LVGL UI, and Waveshare board references. Prevents hardware damage through safety validations.",
      "enabled": true
    }
  },
  {
    "key": "mp-stackhawk-hawkscan",
    "kind": "skill",
    "name": "stackhawk-hawkscan",
    "vendor": "Hooks & skill · stackhawk/agent-skills",
    "description": "Configure, run, and interpret HawkScan DAST results inside Claude Code. Generates stackhawk.yml configs, runs scans via CLI or Docker, and transforms security findings into prioritized fix tasks for your coding agent.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-stackhawk-hawkscan",
      "name": "stackhawk-hawkscan",
      "description": "Configure, run, and interpret HawkScan DAST results inside Claude Code. Generates stackhawk.yml configs, runs scans via CLI or Docker, and transforms security findings into prioritized fix tasks for your coding agent.",
      "instructions": "Apply the \"stackhawk-hawkscan\" plugin skill (stackhawk/agent-skills · Hooks & skill): Configure, run, and interpret HawkScan DAST results inside Claude Code. Generates stackhawk.yml configs, runs scans via CLI or Docker, and transforms security findings into prioritized fix tasks for your coding agent.",
      "enabled": true
    }
  },
  {
    "key": "mp-senior-engineering-partner",
    "kind": "skill",
    "name": "Senior Engineering Partner",
    "vendor": "Community · Skill · bjgreenberg/senior-engineering-partner",
    "description": "A strict code reviewer, pair programmer, debugger, and mentor for Python, Bash, Google Apps Script, and JavaScript — a security-first, phase-aware engineering discipline with an enforced spec → plan → TDD → verify workflow.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-senior-engineering-partner",
      "name": "Senior Engineering Partner",
      "description": "A strict code reviewer, pair programmer, debugger, and mentor for Python, Bash, Google Apps Script, and JavaScript — a security-first, phase-aware engineering discipline with an enforced spec → plan → TDD → verify workflow.",
      "instructions": "Apply the \"Senior Engineering Partner\" plugin skill (bjgreenberg/senior-engineering-partner · Skill): A strict code reviewer, pair programmer, debugger, and mentor for Python, Bash, Google Apps Script, and JavaScript — a security-first, phase-aware engineering discipline with an enforced spec → plan → TDD → verify workflow.",
      "enabled": true
    }
  },
  {
    "key": "mp-rampstack-seo",
    "kind": "skill",
    "name": "rampstack-seo",
    "vendor": "Community · Skills · rampstackco/claude-skills-seo",
    "description": "Focused SEO skills: keyword research, on-page and technical audits, AI-search optimization, traffic diagnosis, site-health triage, competitor and content audits, and programmatic SEO, with content companions.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-rampstack-seo",
      "name": "rampstack-seo",
      "description": "Focused SEO skills: keyword research, on-page and technical audits, AI-search optimization, traffic diagnosis, site-health triage, competitor and content audits, and programmatic SEO, with content companions.",
      "instructions": "Apply the \"rampstack-seo\" plugin skill (rampstackco/claude-skills-seo · Skills): Focused SEO skills: keyword research, on-page and technical audits, AI-search optimization, traffic diagnosis, site-health triage, competitor and content audits, and programmatic SEO, with content companions.",
      "enabled": true
    }
  },
  {
    "key": "mp-project-artifact",
    "kind": "skill",
    "name": "project-artifact",
    "vendor": "Skill · anthropics/claude-plugins-official",
    "description": "Generate and publish a project status artifact — an opinionated, tabbed status page (overview & success criteria, the workstream sequence, next steps, plus background / plan / risks & open questions / decisions-FAQ when they earn a tab) published via the built-in Artifact tool to a default-private claude.ai page the user can share with teammates. Each artifact is backed by a per-project config, so 'refresh the artifact' re-gathers live state, redeploys the same URL, and reports only the delta.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-project-artifact",
      "name": "project-artifact",
      "description": "Generate and publish a project status artifact — an opinionated, tabbed status page (overview & success criteria, the workstream sequence, next steps, plus background / plan / risks & open questions / decisions-FAQ when they earn a tab) pub",
      "instructions": "Apply the \"project-artifact\" plugin skill (anthropics/claude-plugins-official · Skill): Generate and publish a project status artifact — an opinionated, tabbed status page (overview & success criteria, the workstream sequence, next steps, plus background / plan / risks & open questions / decisions-FAQ when they earn a tab) published via the built-in Artifact tool to a default-private claude.ai page the user can share with teammates. Each artifact is backed by a per-project config, so 'refresh the artifact' re-gathers live state, redeploys the same URL, and reports only the delta.",
      "enabled": true
    }
  },
  {
    "key": "mp-token-usage",
    "kind": "skill",
    "name": "token-usage",
    "vendor": "Community · Hooks, local MCP server & skill · wizzouk2/token-usage",
    "description": "Attribute Claude Code and Cowork token usage to the work that consumed it — per-command, per-skill, per-agent and per-model breakdowns, cross-session history, live session ledger, cost estimates, and a bundled MCP server",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-token-usage",
      "name": "token-usage",
      "description": "Attribute Claude Code and Cowork token usage to the work that consumed it — per-command, per-skill, per-agent and per-model breakdowns, cross-session history, live session ledger, cost estimates, and a bundled MCP server",
      "instructions": "Apply the \"token-usage\" plugin skill (wizzouk2/token-usage · Hooks, local MCP server & skill): Attribute Claude Code and Cowork token usage to the work that consumed it — per-command, per-skill, per-agent and per-model breakdowns, cross-session history, live session ledger, cost estimates, and a bundled MCP server",
      "enabled": true
    }
  },
  {
    "key": "mp-pitch-deck-advisor",
    "kind": "skill",
    "name": "Pitch Deck Advisor",
    "vendor": "Community · Skill · amaklakov-droid/pitch-deck-skill",
    "description": "Build, review, and improve investor pitch decks for startups, with deep specialization in high-tech / deep-tech projects. Based on Y Combinator, Sequoia Capital, a16z guidance and DocSend research.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-pitch-deck-advisor",
      "name": "Pitch Deck Advisor",
      "description": "Build, review, and improve investor pitch decks for startups, with deep specialization in high-tech / deep-tech projects. Based on Y Combinator, Sequoia Capital, a16z guidance and DocSend research.",
      "instructions": "Apply the \"Pitch Deck Advisor\" plugin skill (amaklakov-droid/pitch-deck-skill · Skill): Build, review, and improve investor pitch decks for startups, with deep specialization in high-tech / deep-tech projects. Based on Y Combinator, Sequoia Capital, a16z guidance and DocSend research.",
      "enabled": true
    }
  },
  {
    "key": "mp-soundweaver",
    "kind": "skill",
    "name": "SoundWeaver",
    "vendor": "Community · Skill · uaredumb/soundweaver",
    "description": "Adds high-quality, contextual sound effects to web projects. Ships 52 ready-to-play, self-contained UI sounds (real WAV files + inline base64) plus a richly labeled library so Claude can pick the right sound per interaction. Plays only real, pre-rendered audio -- no runtime synthesis, no Tone.js, no Web Audio oscillators.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-soundweaver",
      "name": "SoundWeaver",
      "description": "Adds high-quality, contextual sound effects to web projects. Ships 52 ready-to-play, self-contained UI sounds (real WAV files + inline base64) plus a richly labeled library so Claude can pick the right sound per interaction. Plays only real",
      "instructions": "Apply the \"SoundWeaver\" plugin skill (uaredumb/soundweaver · Skill): Adds high-quality, contextual sound effects to web projects. Ships 52 ready-to-play, self-contained UI sounds (real WAV files + inline base64) plus a richly labeled library so Claude can pick the right sound per interaction. Plays only real, pre-rendered audio -- no runtime synthesis, no Tone.js, no Web Audio oscillators.",
      "enabled": true
    }
  },
  {
    "key": "mp-tweenkit",
    "kind": "skill",
    "name": "Tweenkit",
    "vendor": "Community · Skills · wmzspace/claude-motion-skills",
    "description": "Make things move: editable PPTX with native animations, 1080p60 kinetic-cut videos rendered frame by frame, and single-file animated explainer pages.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-tweenkit",
      "name": "Tweenkit",
      "description": "Make things move: editable PPTX with native animations, 1080p60 kinetic-cut videos rendered frame by frame, and single-file animated explainer pages.",
      "instructions": "Apply the \"Tweenkit\" plugin skill (wmzspace/claude-motion-skills · Skills): Make things move: editable PPTX with native animations, 1080p60 kinetic-cut videos rendered frame by frame, and single-file animated explainer pages.",
      "enabled": true
    }
  },
  {
    "key": "mp-b2b-personal-branding",
    "kind": "skill",
    "name": "B2B Personal Branding",
    "vendor": "Community · Skills · shashwatgtm/b2b-personal-branding",
    "description": "Write your professional bios, speaker bio, positioning statement, LinkedIn headline and About, brand narrative, content pillars and a personal branding post series from your own facts; audit drafts for AI-sounding words and dashes and rewrite only what is flagged; and curate B2B newsletters where every item cites its source link and numbers match across every asset.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-b2b-personal-branding",
      "name": "B2B Personal Branding",
      "description": "Write your professional bios, speaker bio, positioning statement, LinkedIn headline and About, brand narrative, content pillars and a personal branding post series from your own facts; audit drafts for AI-sounding words and dashes and rewri",
      "instructions": "Apply the \"B2B Personal Branding\" plugin skill (shashwatgtm/b2b-personal-branding · Skills): Write your professional bios, speaker bio, positioning statement, LinkedIn headline and About, brand narrative, content pillars and a personal branding post series from your own facts; audit drafts for AI-sounding words and dashes and rewrite only what is flagged; and curate B2B newsletters where every item cites its source link and numbers match across every asset.",
      "enabled": true
    }
  },
  {
    "key": "mp-new-relic",
    "kind": "skill",
    "name": "New Relic",
    "vendor": "Connector & skills · newrelic/claude-code-plugin",
    "description": "New Relic observability intelligence for Claude Code. Investigate APM performance, analyze cloud costs, debug Kubernetes, write NRQL queries, and respond to alerts — all from your terminal using New Relic telemetry data.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-new-relic",
      "name": "New Relic",
      "description": "New Relic observability intelligence for Claude Code. Investigate APM performance, analyze cloud costs, debug Kubernetes, write NRQL queries, and respond to alerts — all from your terminal using New Relic telemetry data.",
      "instructions": "Apply the \"New Relic\" plugin skill (newrelic/claude-code-plugin · Connector & skills): New Relic observability intelligence for Claude Code. Investigate APM performance, analyze cloud costs, debug Kubernetes, write NRQL queries, and respond to alerts — all from your terminal using New Relic telemetry data.",
      "enabled": true
    }
  },
  {
    "key": "mp-presenton",
    "kind": "skill",
    "name": "Presenton",
    "vendor": "Community · Connector & skill · presenton/presenton-claude-plugin",
    "description": "Create editable PowerPoint presentations, PDFs, and PNG slide images through Presenton's remote MCP connector.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-presenton",
      "name": "Presenton",
      "description": "Create editable PowerPoint presentations, PDFs, and PNG slide images through Presenton's remote MCP connector.",
      "instructions": "Apply the \"Presenton\" plugin skill (presenton/presenton-claude-plugin · Connector & skill): Create editable PowerPoint presentations, PDFs, and PNG slide images through Presenton's remote MCP connector.",
      "enabled": true
    }
  },
  {
    "key": "mp-gia-chief-of-staff",
    "kind": "skill",
    "name": "GIA Chief of Staff",
    "vendor": "Community · Skill · knowledgepa3/gia-chief-of-staff",
    "description": "AI executive operations assistant — daily briefings, inbox triage, meeting prep, follow-up management, and pipeline tracking. Powered by GIA governance.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-gia-chief-of-staff",
      "name": "GIA Chief of Staff",
      "description": "AI executive operations assistant — daily briefings, inbox triage, meeting prep, follow-up management, and pipeline tracking. Powered by GIA governance.",
      "instructions": "Apply the \"GIA Chief of Staff\" plugin skill (knowledgepa3/gia-chief-of-staff · Skill): AI executive operations assistant — daily briefings, inbox triage, meeting prep, follow-up management, and pipeline tracking. Powered by GIA governance.",
      "enabled": true
    }
  },
  {
    "key": "mp-liquid-skills",
    "kind": "skill",
    "name": "liquid-skills",
    "vendor": "Skills · shopify/liquid-skills",
    "description": "Liquid language fundamentals, CSS/JS/HTML coding standards, and WCAG accessibility patterns for Shopify themes",
    "brandId": "shopify",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-liquid-skills",
      "name": "liquid-skills",
      "description": "Liquid language fundamentals, CSS/JS/HTML coding standards, and WCAG accessibility patterns for Shopify themes",
      "instructions": "Apply the \"liquid-skills\" plugin skill (shopify/liquid-skills · Skills): Liquid language fundamentals, CSS/JS/HTML coding standards, and WCAG accessibility patterns for Shopify themes",
      "enabled": true
    }
  },
  {
    "key": "mp-lark-feishu-integration",
    "kind": "skill",
    "name": "Lark/Feishu Integration",
    "vendor": "Community · Command & skills · seahyc/lark-cowork-plugin",
    "description": "Lark/Feishu integration for Claude Cowork — calendar, messages, docs, sheets, bitable, tasks, email, and minutes via the lark-cli tool.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-lark-feishu-integration",
      "name": "Lark/Feishu Integration",
      "description": "Lark/Feishu integration for Claude Cowork — calendar, messages, docs, sheets, bitable, tasks, email, and minutes via the lark-cli tool.",
      "instructions": "Apply the \"Lark/Feishu Integration\" plugin skill (seahyc/lark-cowork-plugin · Command & skills): Lark/Feishu integration for Claude Cowork — calendar, messages, docs, sheets, bitable, tasks, email, and minutes via the lark-cli tool.",
      "enabled": true
    }
  },
  {
    "key": "mp-swiftui-app-design",
    "kind": "skill",
    "name": "SwiftUI App Design",
    "vendor": "Community · Commands, connector & skills · uxkin/agent",
    "description": "Build SwiftUI screens and flows that feel like a real iPhone app: native navigation, lists, forms and sheets, Dynamic Type, dark mode and accessibility, onboarding, paywalls and settings planned from how real apps do them, and checked in previews on small and large iPhones. Optional: the UXKIN MCP server for 300+ real iOS apps and their full user journeys.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-swiftui-app-design",
      "name": "SwiftUI App Design",
      "description": "Build SwiftUI screens and flows that feel like a real iPhone app: native navigation, lists, forms and sheets, Dynamic Type, dark mode and accessibility, onboarding, paywalls and settings planned from how real apps do them, and checked in pr",
      "instructions": "Apply the \"SwiftUI App Design\" plugin skill (uxkin/agent · Commands, connector & skills): Build SwiftUI screens and flows that feel like a real iPhone app: native navigation, lists, forms and sheets, Dynamic Type, dark mode and accessibility, onboarding, paywalls and settings planned from how real apps do them, and checked in previews on small and large iPhones. Optional: the UXKIN MCP server for 300+ real iOS apps and their full user journeys.",
      "enabled": true
    }
  },
  {
    "key": "mp-chrome-extension-builder",
    "kind": "skill",
    "name": "Chrome Extension Builder",
    "vendor": "Community · Agents, commands & skills · khadinakbarlabs/chrome-extension-builder-plugin",
    "description": "Plan, build, test, and improve Chrome Manifest V3 extensions with specialist skills, scoped project context, evidence reports, and an optional local Studio.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-chrome-extension-builder",
      "name": "Chrome Extension Builder",
      "description": "Plan, build, test, and improve Chrome Manifest V3 extensions with specialist skills, scoped project context, evidence reports, and an optional local Studio.",
      "instructions": "Apply the \"Chrome Extension Builder\" plugin skill (khadinakbarlabs/chrome-extension-builder-plugin · Agents, commands & skills): Plan, build, test, and improve Chrome Manifest V3 extensions with specialist skills, scoped project context, evidence reports, and an optional local Studio.",
      "enabled": true
    }
  },
  {
    "key": "mp-finecomb-exhaustive-code-review-and-security-audit",
    "kind": "skill",
    "name": "finecomb: exhaustive code review and security audit",
    "vendor": "Community · Skill · lian-yue/finecomb",
    "description": "Exhaustive code review and security audit checklist for any language. Root-cause facets distilled from real vulnerabilities, asked of every object; 46 general dimensions; 78 specialties by target type; 33 language and format tables, including configuration, regex and GPU programs; host, runtime and deployment checks; threat model, evidence levels and report format. Markdown only, read-only by default, for code and systems you own or are authorized to assess.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-finecomb-exhaustive-code-review-and-security-audit",
      "name": "finecomb: exhaustive code review and security audit",
      "description": "Exhaustive code review and security audit checklist for any language. Root-cause facets distilled from real vulnerabilities, asked of every object; 46 general dimensions; 78 specialties by target type; 33 language and format tables, includi",
      "instructions": "Apply the \"finecomb: exhaustive code review and security audit\" plugin skill (lian-yue/finecomb · Skill): Exhaustive code review and security audit checklist for any language. Root-cause facets distilled from real vulnerabilities, asked of every object; 46 general dimensions; 78 specialties by target type; 33 language and format tables, including configuration, regex and GPU programs; host, runtime and deployment checks; threat model, evidence levels and report format. Markdown only, read-only by default, for code and systems you own or are authorized to assess.",
      "enabled": true
    }
  },
  {
    "key": "mp-adspirer-advertising-agent",
    "kind": "skill",
    "name": "Adspirer Advertising Agent",
    "vendor": "Commands, connector & skills · sanity-io/agent-toolkit",
    "description": "Run Google Ads, Meta (Facebook and Instagram) Ads, TikTok Ads, LinkedIn Ads, Microsoft Advertising (Bing), Amazon Ads, Walmart Connect and ChatGPT Ads from Claude through Adspirer's hosted MCP server. Research keywords with live CPC and search volume, launch and optimize PPC, paid social and retail media campaigns, track ROAS, ACoS, CPA, CTR and cost per lead, find wasted spend, audit conversion tracking, and write on-brand ad copy. It can also read Google Analytics 4, Search Console and Tag Agent, commands, connector & skills By Adspirer Sanity icon Sanity Sanity content platform integration with MCP server, agent skills, and slash commands. Query and author content, build and optimize GROQ queries, design schemas, and set up Visual Editing.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-adspirer-advertising-agent",
      "name": "Adspirer Advertising Agent",
      "description": "Run Google Ads, Meta (Facebook and Instagram) Ads, TikTok Ads, LinkedIn Ads, Microsoft Advertising (Bing), Amazon Ads, Walmart Connect and ChatGPT Ads from Claude through Adspirer's hosted MCP server. Research keywords with live CPC and sea",
      "instructions": "Apply the \"Adspirer Advertising Agent\" plugin skill (sanity-io/agent-toolkit · Commands, connector & skills): Run Google Ads, Meta (Facebook and Instagram) Ads, TikTok Ads, LinkedIn Ads, Microsoft Advertising (Bing), Amazon Ads, Walmart Connect and ChatGPT Ads from Claude through Adspirer's hosted MCP server. Research keywords with live CPC and search volume, launch and optimize PPC, paid social and retail media campaigns, track ROAS, ACoS, CPA, CTR and cost per lead, find wasted spend, audit conversion tracking, and write on-brand ad copy. It can also read Google Analytics 4, Search Console and Tag Agent, commands, connector & skills By Adspirer Sanity icon Sanity Sanity content platform integration with MCP server, agent skills, and slash commands. Query and author content, build and optimize GROQ queries, design schemas, and set up Visual Editing.",
      "enabled": true
    }
  },
  {
    "key": "mp-venture",
    "kind": "skill",
    "name": "venture",
    "vendor": "Community · Agents & skills · heyparsadev/claude-venture-plugin",
    "description": "Business copilot: market research, competitor analysis, customer discovery, PMF assessment, GTM strategy, business model — chained through a per-venture workspace. Works in Persian and English.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-venture",
      "name": "venture",
      "description": "Business copilot: market research, competitor analysis, customer discovery, PMF assessment, GTM strategy, business model — chained through a per-venture workspace. Works in Persian and English.",
      "instructions": "Apply the \"venture\" plugin skill (heyparsadev/claude-venture-plugin · Agents & skills): Business copilot: market research, competitor analysis, customer discovery, PMF assessment, GTM strategy, business model — chained through a per-venture workspace. Works in Persian and English.",
      "enabled": true
    }
  },
  {
    "key": "mp-rtl-chat-fixer",
    "kind": "skill",
    "name": "rtl-chat-fixer",
    "vendor": "Community · Skill · msapps-mobile/claude-plugins",
    "description": "Fixes jumbled RTL text in Cowork/Claude Desktop chat by teaching Claude how to structure mixed-direction responses for Hebrew, Arabic, Persian, Urdu and other RTL languages.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-rtl-chat-fixer",
      "name": "rtl-chat-fixer",
      "description": "Fixes jumbled RTL text in Cowork/Claude Desktop chat by teaching Claude how to structure mixed-direction responses for Hebrew, Arabic, Persian, Urdu and other RTL languages.",
      "instructions": "Apply the \"rtl-chat-fixer\" plugin skill (msapps-mobile/claude-plugins · Skill): Fixes jumbled RTL text in Cowork/Claude Desktop chat by teaching Claude how to structure mixed-direction responses for Hebrew, Arabic, Persian, Urdu and other RTL languages.",
      "enabled": true
    }
  },
  {
    "key": "mp-makebox-for-etsy",
    "kind": "skill",
    "name": "MakeBox for Etsy",
    "vendor": "Community · Agent, connector & skills · russol07/makebox-etsy-plugin",
    "description": "Etsy SEO strategist and complete listing workflows: useful copy-ready content without MCP, plus optional direct Etsy tools for authorized shop operations.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-makebox-for-etsy",
      "name": "MakeBox for Etsy",
      "description": "Etsy SEO strategist and complete listing workflows: useful copy-ready content without MCP, plus optional direct Etsy tools for authorized shop operations.",
      "instructions": "Apply the \"MakeBox for Etsy\" plugin skill (russol07/makebox-etsy-plugin · Agent, connector & skills): Etsy SEO strategist and complete listing workflows: useful copy-ready content without MCP, plus optional direct Etsy tools for authorized shop operations.",
      "enabled": true
    }
  },
  {
    "key": "mp-harborrank-seo",
    "kind": "skill",
    "name": "HarborRank SEO",
    "vendor": "Community · Connector & skills · winsley-jeune/harborrank-skills",
    "description": "Do SEO by asking Claude: find keywords worth targeting, see why a competitor outranks you, check where you rank on Google Maps, audit your site and find why traffic dropped, find backlink opportunities, and plan pages that rank. Works on live Google data and your own Search Console and Google Analytics through HarborRank (start with a 7-day free trial). Eighteen guided workflows, from a beginner-friendly SEO coach to local SEO lead teardowns for agencies.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-harborrank-seo",
      "name": "HarborRank SEO",
      "description": "Do SEO by asking Claude: find keywords worth targeting, see why a competitor outranks you, check where you rank on Google Maps, audit your site and find why traffic dropped, find backlink opportunities, and plan pages that rank. Works on li",
      "instructions": "Apply the \"HarborRank SEO\" plugin skill (winsley-jeune/harborrank-skills · Connector & skills): Do SEO by asking Claude: find keywords worth targeting, see why a competitor outranks you, check where you rank on Google Maps, audit your site and find why traffic dropped, find backlink opportunities, and plan pages that rank. Works on live Google data and your own Search Console and Google Analytics through HarborRank (start with a 7-day free trial). Eighteen guided workflows, from a beginner-friendly SEO coach to local SEO lead teardowns for agencies.",
      "enabled": true
    }
  },
  {
    "key": "mp-pitch-agent",
    "kind": "skill",
    "name": "pitch-agent",
    "vendor": "Agent & skills · anthropics/financial-services",
    "description": "Comps, precedents, LBO to a branded pitch deck, end to end",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-pitch-agent",
      "name": "pitch-agent",
      "description": "Comps, precedents, LBO to a branded pitch deck, end to end",
      "instructions": "Apply the \"pitch-agent\" plugin skill (anthropics/financial-services · Agent & skills): Comps, precedents, LBO to a branded pitch deck, end to end",
      "enabled": true
    }
  },
  {
    "key": "mp-liquid-glass-skills",
    "kind": "skill",
    "name": "liquid-glass-skills",
    "vendor": "Community · Skills · yordilorenzo/liquid-glass-skills",
    "description": "Liquid Glass for Apple platforms: the material and its motion. Availability-pinned, SDK-verified rules for glassEffect, containers, morphing, toolbars, UIKit/AppKit glass, accessibility, Reduce Motion, Metal shaders, and Instruments profiling.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-liquid-glass-skills",
      "name": "liquid-glass-skills",
      "description": "Liquid Glass for Apple platforms: the material and its motion. Availability-pinned, SDK-verified rules for glassEffect, containers, morphing, toolbars, UIKit/AppKit glass, accessibility, Reduce Motion, Metal shaders, and Instruments profili",
      "instructions": "Apply the \"liquid-glass-skills\" plugin skill (yordilorenzo/liquid-glass-skills · Skills): Liquid Glass for Apple platforms: the material and its motion. Availability-pinned, SDK-verified rules for glassEffect, containers, morphing, toolbars, UIKit/AppKit glass, accessibility, Reduce Motion, Metal shaders, and Instruments profiling.",
      "enabled": true
    }
  },
  {
    "key": "mp-better-stack",
    "kind": "skill",
    "name": "Better Stack",
    "vendor": "Connector & skills · betterstackhq/claude-plugin",
    "description": "Incidents, logs, metrics, errors and RUM",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-better-stack",
      "name": "Better Stack",
      "description": "Incidents, logs, metrics, errors and RUM",
      "instructions": "Apply the \"Better Stack\" plugin skill (betterstackhq/claude-plugin · Connector & skills): Incidents, logs, metrics, errors and RUM",
      "enabled": true
    }
  },
  {
    "key": "mp-postman",
    "kind": "skill",
    "name": "postman",
    "vendor": "Hook, connector & skills · postman-devrel/postman-claude-code-plugin",
    "description": "Full API lifecycle management for Claude Code. Sync collections, generate client code, discover APIs, run tests, create mocks, publish docs, and audit security. Powered by the Postman MCP Server.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-postman",
      "name": "postman",
      "description": "Full API lifecycle management for Claude Code. Sync collections, generate client code, discover APIs, run tests, create mocks, publish docs, and audit security. Powered by the Postman MCP Server.",
      "instructions": "Apply the \"postman\" plugin skill (postman-devrel/postman-claude-code-plugin · Hook, connector & skills): Full API lifecycle management for Claude Code. Sync collections, generate client code, discover APIs, run tests, create mocks, publish docs, and audit security. Powered by the Postman MCP Server.",
      "enabled": true
    }
  },
  {
    "key": "mp-google-multi-account",
    "kind": "skill",
    "name": "google-multi-account",
    "vendor": "Community · Commands, local MCP server & skill · stevegustafson32/google-multi-account",
    "description": "Access Gmail, Google Calendar, and Google Drive across multiple Google accounts from Claude. Search, send, draft, and manage emails with attachments; manage calendar events; upload, download, search, and share Drive files — all with a configurable account parameter. Untrusted email content is sanitized before it reaches the model.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-google-multi-account",
      "name": "google-multi-account",
      "description": "Access Gmail, Google Calendar, and Google Drive across multiple Google accounts from Claude. Search, send, draft, and manage emails with attachments; manage calendar events; upload, download, search, and share Drive files — all with a confi",
      "instructions": "Apply the \"google-multi-account\" plugin skill (stevegustafson32/google-multi-account · Commands, local MCP server & skill): Access Gmail, Google Calendar, and Google Drive across multiple Google accounts from Claude. Search, send, draft, and manage emails with attachments; manage calendar events; upload, download, search, and share Drive files — all with a configurable account parameter. Untrusted email content is sanitized before it reaches the model.",
      "enabled": true
    }
  },
  {
    "key": "mp-handoff",
    "kind": "skill",
    "name": "handoff",
    "vendor": "Community · Hook & skills · apurvbazari/claude-plugins",
    "description": "Save and resume session handoffs — capture intent at session end, surface it at the next SessionStart",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-handoff",
      "name": "handoff",
      "description": "Save and resume session handoffs — capture intent at session end, surface it at the next SessionStart",
      "instructions": "Apply the \"handoff\" plugin skill (apurvbazari/claude-plugins · Hook & skills): Save and resume session handoffs — capture intent at session end, surface it at the next SessionStart",
      "enabled": true
    }
  },
  {
    "key": "mp-netsuite-finance-analyst",
    "kind": "skill",
    "name": "NetSuite Finance Analyst",
    "vendor": "Skill · oracle/netsuite-suitecloud-sdk",
    "description": "Deliver Director-level finance analysis on live NetSuite data.",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-netsuite-finance-analyst",
      "name": "NetSuite Finance Analyst",
      "description": "Deliver Director-level finance analysis on live NetSuite data.",
      "instructions": "Apply the \"NetSuite Finance Analyst\" plugin skill (oracle/netsuite-suitecloud-sdk · Skill): Deliver Director-level finance analysis on live NetSuite data.",
      "enabled": true
    }
  },
  {
    "key": "mp-numbersgame",
    "kind": "skill",
    "name": "NumbersGame",
    "vendor": "Connectors & skill · By Numbers Game B.V.",
    "description": "QuickBooks Online and Xero bookkeeping inside Claude: month-end close, book reviews, bank feed coding, reconciliations and client reports, through the NumbersGame MCP servers and the NumbersGame Wizard skill.",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-numbersgame",
      "name": "NumbersGame",
      "description": "QuickBooks Online and Xero bookkeeping inside Claude: month-end close, book reviews, bank feed coding, reconciliations and client reports, through the NumbersGame MCP servers and the NumbersGame Wizard skill.",
      "instructions": "Apply the \"NumbersGame\" plugin skill (By Numbers Game B.V. · Connectors & skill): QuickBooks Online and Xero bookkeeping inside Claude: month-end close, book reviews, bank feed coding, reconciliations and client reports, through the NumbersGame MCP servers and the NumbersGame Wizard skill.",
      "enabled": true
    }
  },
  {
    "key": "mp-buzzfy",
    "kind": "skill",
    "name": "Buzzfy",
    "vendor": "Community · Connector & skills · buzzfy/buzzfy",
    "description": "Your Instagram in Claude: audit your account, check reels against research on what performs, answer comments and DMs, and publish or schedule posts, including carousels. Uses the Buzzfy connector, which reads your own Instagram professional account through Instagram's official API.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-buzzfy",
      "name": "Buzzfy",
      "description": "Your Instagram in Claude: audit your account, check reels against research on what performs, answer comments and DMs, and publish or schedule posts, including carousels. Uses the Buzzfy connector, which reads your own Instagram professional",
      "instructions": "Apply the \"Buzzfy\" plugin skill (buzzfy/buzzfy · Connector & skills): Your Instagram in Claude: audit your account, check reels against research on what performs, answer comments and DMs, and publish or schedule posts, including carousels. Uses the Buzzfy connector, which reads your own Instagram professional account through Instagram's official API.",
      "enabled": true
    }
  },
  {
    "key": "mp-dynatrace",
    "kind": "skill",
    "name": "Dynatrace",
    "vendor": "Connector & skills · dynatrace/dynatrace-for-ai",
    "description": "Connect Claude Code to your Dynatrace environment and investigate production issues, review deployments, and check for vulnerabilities using real data pulled directly into your session: root cause details, logs, metrics, traces, and CPU/memory profiling. Ask in plain language and get answers grounded in what's actually happening in your environment, not just documentation summaries. Use Dynatrace Skills, alongside the MCP server, query your environment without leaving Claude Code. To also",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-dynatrace",
      "name": "Dynatrace",
      "description": "Connect Claude Code to your Dynatrace environment and investigate production issues, review deployments, and check for vulnerabilities using real data pulled directly into your session: root cause details, logs, metrics, traces, and CPU/mem",
      "instructions": "Apply the \"Dynatrace\" plugin skill (dynatrace/dynatrace-for-ai · Connector & skills): Connect Claude Code to your Dynatrace environment and investigate production issues, review deployments, and check for vulnerabilities using real data pulled directly into your session: root cause details, logs, metrics, traces, and CPU/memory profiling. Ask in plain language and get answers grounded in what's actually happening in your environment, not just documentation summaries. Use Dynatrace Skills, alongside the MCP server, query your environment without leaving Claude Code. To also",
      "enabled": true
    }
  },
  {
    "key": "mp-meta-vr",
    "kind": "skill",
    "name": "Meta VR",
    "vendor": "Local MCP server & skills · meta-quest/agentic-tools",
    "description": "Agent skills for Meta VR and Horizon OS development. Helps your coding agent with Meta VR app debugging, performance analysis, project setup, Unity and WebXR workflows, Spatial SDK and Platform SDK integration, store submission checks, and metavr device workflows.",
    "brandId": "unity",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-meta-vr",
      "name": "Meta VR",
      "description": "Agent skills for Meta VR and Horizon OS development. Helps your coding agent with Meta VR app debugging, performance analysis, project setup, Unity and WebXR workflows, Spatial SDK and Platform SDK integration, store submission checks, and ",
      "instructions": "Apply the \"Meta VR\" plugin skill (meta-quest/agentic-tools · Local MCP server & skills): Agent skills for Meta VR and Horizon OS development. Helps your coding agent with Meta VR app debugging, performance analysis, project setup, Unity and WebXR workflows, Spatial SDK and Platform SDK integration, store submission checks, and metavr device workflows.",
      "enabled": true
    }
  },
  {
    "key": "mp-seo-geo-consultant",
    "kind": "skill",
    "name": "seo-geo-consultant",
    "vendor": "Community · Skill · andreash96/seo-geo-consultant",
    "description": "Senior SEO & GEO consultant skill for Claude Code. Audits, strategizes, and implements technical SEO, content optimization, structured data, and AI search visibility for SaaS and web applications.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-seo-geo-consultant",
      "name": "seo-geo-consultant",
      "description": "Senior SEO & GEO consultant skill for Claude Code. Audits, strategizes, and implements technical SEO, content optimization, structured data, and AI search visibility for SaaS and web applications.",
      "instructions": "Apply the \"seo-geo-consultant\" plugin skill (andreash96/seo-geo-consultant · Skill): Senior SEO & GEO consultant skill for Claude Code. Audits, strategizes, and implements technical SEO, content optimization, structured data, and AI search visibility for SaaS and web applications.",
      "enabled": true
    }
  },
  {
    "key": "mp-scientific-coding-skill",
    "kind": "skill",
    "name": "Scientific-Coding-Skill",
    "vendor": "Community · Skill · cemde/scientific-coding-skill",
    "description": "Principles and rules for writing faithful scientific code. Scientific code serves truth, not users. This plugin teaches Claude the fundamental differences between scientific and industry coding.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-scientific-coding-skill",
      "name": "Scientific-Coding-Skill",
      "description": "Principles and rules for writing faithful scientific code. Scientific code serves truth, not users. This plugin teaches Claude the fundamental differences between scientific and industry coding.",
      "instructions": "Apply the \"Scientific-Coding-Skill\" plugin skill (cemde/scientific-coding-skill · Skill): Principles and rules for writing faithful scientific code. Scientific code serves truth, not users. This plugin teaches Claude the fundamental differences between scientific and industry coding.",
      "enabled": true
    }
  },
  {
    "key": "mp-beads-superpowers",
    "kind": "skill",
    "name": "beads-superpowers",
    "vendor": "Community · Hook & skills · dollardill/beads-superpowers",
    "description": "Superpowers skills + Beads issue tracking for Claude Code, Codex, OpenCode, and 7 more AI coding agents. Composable skills + persistent task memory.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-beads-superpowers",
      "name": "beads-superpowers",
      "description": "Superpowers skills + Beads issue tracking for Claude Code, Codex, OpenCode, and 7 more AI coding agents. Composable skills + persistent task memory.",
      "instructions": "Apply the \"beads-superpowers\" plugin skill (dollardill/beads-superpowers · Hook & skills): Superpowers skills + Beads issue tracking for Claude Code, Codex, OpenCode, and 7 more AI coding agents. Composable skills + persistent task memory.",
      "enabled": true
    }
  },
  {
    "key": "mp-grill",
    "kind": "skill",
    "name": "grill",
    "vendor": "Community · Agents, command & skill · xiaolai/grill-for-claude",
    "description": "Deep codebase interrogation — multi-angle architecture review that forces rigorous, actionable analysis",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-grill",
      "name": "grill",
      "description": "Deep codebase interrogation — multi-angle architecture review that forces rigorous, actionable analysis",
      "instructions": "Apply the \"grill\" plugin skill (xiaolai/grill-for-claude · Agents, command & skill): Deep codebase interrogation — multi-angle architecture review that forces rigorous, actionable analysis",
      "enabled": true
    }
  },
  {
    "key": "mp-blitzreels",
    "kind": "skill",
    "name": "BlitzReels",
    "vendor": "Community · Connector & skills · blitzreels/agent-skills",
    "description": "Skills and hosted MCP server for BlitzReels editing, generation, clipping, X-to-video workflows, and carousels.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-blitzreels",
      "name": "BlitzReels",
      "description": "Skills and hosted MCP server for BlitzReels editing, generation, clipping, X-to-video workflows, and carousels.",
      "instructions": "Apply the \"BlitzReels\" plugin skill (blitzreels/agent-skills · Connector & skills): Skills and hosted MCP server for BlitzReels editing, generation, clipping, X-to-video workflows, and carousels.",
      "enabled": true
    }
  },
  {
    "key": "mp-ux-superpowers",
    "kind": "skill",
    "name": "ux-superpowers",
    "vendor": "Community · Hook & skills · adnanmir123/ux-superpowers",
    "description": "User-centered design methodology for coding agents. Grounds all development in personas, user journeys, jobs-to-be-done, telemetry, and real user data — BEFORE writing code. Designed to complement Superpowers by owning the UX discovery phase that precedes brainstorming.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ux-superpowers",
      "name": "ux-superpowers",
      "description": "User-centered design methodology for coding agents. Grounds all development in personas, user journeys, jobs-to-be-done, telemetry, and real user data — BEFORE writing code. Designed to complement Superpowers by owning the UX discovery phas",
      "instructions": "Apply the \"ux-superpowers\" plugin skill (adnanmir123/ux-superpowers · Hook & skills): User-centered design methodology for coding agents. Grounds all development in personas, user journeys, jobs-to-be-done, telemetry, and real user data — BEFORE writing code. Designed to complement Superpowers by owning the UX discovery phase that precedes brainstorming.",
      "enabled": true
    }
  },
  {
    "key": "mp-sonarqube",
    "kind": "skill",
    "name": "SonarQube",
    "vendor": "Community · Hook, agent & skills · sonarsource/sonarqube-agent-plugins",
    "description": "SonarQube is the AI code quality and security verification platform used by millions of developers to catch bugs, vulnerabilities, and leaked secrets. This plugin enforces those standards in the agent coding loop: 7,500+ distinct issue types, secrets scanning, agentic analysis, and quality gates across 40+ languages.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-sonarqube",
      "name": "SonarQube",
      "description": "SonarQube is the AI code quality and security verification platform used by millions of developers to catch bugs, vulnerabilities, and leaked secrets. This plugin enforces those standards in the agent coding loop: 7,500+ distinct issue type",
      "instructions": "Apply the \"SonarQube\" plugin skill (sonarsource/sonarqube-agent-plugins · Hook, agent & skills): SonarQube is the AI code quality and security verification platform used by millions of developers to catch bugs, vulnerabilities, and leaked secrets. This plugin enforces those standards in the agent coding loop: 7,500+ distinct issue types, secrets scanning, agentic analysis, and quality gates across 40+ languages.",
      "enabled": true
    }
  },
  {
    "key": "mp-configurable-council",
    "kind": "skill",
    "name": "Configurable Council",
    "vendor": "Community · Skills · shinytoyrobots/configurable-council",
    "description": "Convenes a council of AI advisors you configure, from a bundled preset or a lineup you design, to pressure-test a question or decision: each advisor takes a distinct view, they critique one another anonymously, and you get one clear verdict and a first step.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-configurable-council",
      "name": "Configurable Council",
      "description": "Convenes a council of AI advisors you configure, from a bundled preset or a lineup you design, to pressure-test a question or decision: each advisor takes a distinct view, they critique one another anonymously, and you get one clear verdict",
      "instructions": "Apply the \"Configurable Council\" plugin skill (shinytoyrobots/configurable-council · Skills): Convenes a council of AI advisors you configure, from a bundled preset or a lineup you design, to pressure-test a question or decision: each advisor takes a distinct view, they critique one another anonymously, and you get one clear verdict and a first step.",
      "enabled": true
    }
  },
  {
    "key": "mp-skilldb",
    "kind": "skill",
    "name": "Skilldb",
    "vendor": "Community · Connector & skill · latentsmurf/skilldb-plugins",
    "description": "Find and compare reusable AI agent skills using public catalog metadata and short previews.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-skilldb",
      "name": "Skilldb",
      "description": "Find and compare reusable AI agent skills using public catalog metadata and short previews.",
      "instructions": "Apply the \"Skilldb\" plugin skill (latentsmurf/skilldb-plugins · Connector & skill): Find and compare reusable AI agent skills using public catalog metadata and short previews.",
      "enabled": true
    }
  },
  {
    "key": "mp-crypto-bitcoin-analyst-charts-research",
    "kind": "skill",
    "name": "Crypto & Bitcoin Analyst — Charts & Research",
    "vendor": "Community · Commands & skill · keycustodian09-spec/crypto-research-market-insights",
    "description": "Analyze Bitcoin (BTC), Ethereum (ETH) and altcoins with crypto market insights, chart analysis, tokenomics and news. Clear explanations, conditional scenarios and risk assessment.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-crypto-bitcoin-analyst-charts-research",
      "name": "Crypto & Bitcoin Analyst — Charts & Research",
      "description": "Analyze Bitcoin (BTC), Ethereum (ETH) and altcoins with crypto market insights, chart analysis, tokenomics and news. Clear explanations, conditional scenarios and risk assessment.",
      "instructions": "Apply the \"Crypto & Bitcoin Analyst — Charts & Research\" plugin skill (keycustodian09-spec/crypto-research-market-insights · Commands & skill): Analyze Bitcoin (BTC), Ethereum (ETH) and altcoins with crypto market insights, chart analysis, tokenomics and news. Clear explanations, conditional scenarios and risk assessment.",
      "enabled": true
    }
  },
  {
    "key": "mp-qa-bug-hunter",
    "kind": "skill",
    "name": "QA Bug Hunter",
    "vendor": "Community · Agent, command & skill · martinhar/qa-bug-hunter",
    "description": "Finds, reproduces, and confirms bugs in frontend or backend code and reports them with evidence — read-only on your codebase (it never fixes). Confirms via the project's own unit tests; an optional Playwright MCP, enabled on demand, handles UI verification.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-qa-bug-hunter",
      "name": "QA Bug Hunter",
      "description": "Finds, reproduces, and confirms bugs in frontend or backend code and reports them with evidence — read-only on your codebase (it never fixes). Confirms via the project's own unit tests; an optional Playwright MCP, enabled on demand, handles",
      "instructions": "Apply the \"QA Bug Hunter\" plugin skill (martinhar/qa-bug-hunter · Agent, command & skill): Finds, reproduces, and confirms bugs in frontend or backend code and reports them with evidence — read-only on your codebase (it never fixes). Confirms via the project's own unit tests; an optional Playwright MCP, enabled on demand, handles UI verification.",
      "enabled": true
    }
  },
  {
    "key": "mp-intercom",
    "kind": "skill",
    "name": "Intercom",
    "vendor": "Connector & skills · intercom/claude-plugin-external",
    "description": "Intercom integration for Claude Code. Search conversations, analyze customer support patterns, look up contacts and companies, and install the Intercom Messenger. Connect your Intercom workspace to get real-time insights from customer data.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-intercom",
      "name": "Intercom",
      "description": "Intercom integration for Claude Code. Search conversations, analyze customer support patterns, look up contacts and companies, and install the Intercom Messenger. Connect your Intercom workspace to get real-time insights from customer data.",
      "instructions": "Apply the \"Intercom\" plugin skill (intercom/claude-plugin-external · Connector & skills): Intercom integration for Claude Code. Search conversations, analyze customer support patterns, look up contacts and companies, and install the Intercom Messenger. Connect your Intercom workspace to get real-time insights from customer data.",
      "enabled": true
    }
  },
  {
    "key": "mp-netsuite-suiteskills",
    "kind": "skill",
    "name": "NetSuite SuiteSkills",
    "vendor": "Skills · By Oracle NetSuite",
    "description": "NetSuite skills for insights and workflows across your business.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-netsuite-suiteskills",
      "name": "NetSuite SuiteSkills",
      "description": "NetSuite skills for insights and workflows across your business.",
      "instructions": "Apply the \"NetSuite SuiteSkills\" plugin skill (By Oracle NetSuite · Skills): NetSuite skills for insights and workflows across your business.",
      "enabled": true
    }
  },
  {
    "key": "mp-career-coaching",
    "kind": "skill",
    "name": "Career Coaching",
    "vendor": "Community · Connector & skill · careervillage/coach-plugin-claude",
    "description": "CareerVillage career coaching for Claude — bundles the coach-mcp server (structured coaching playbooks + scoped career data sources) with the career-coaching skill for grounded, source-cited career guidance.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-career-coaching",
      "name": "Career Coaching",
      "description": "CareerVillage career coaching for Claude — bundles the coach-mcp server (structured coaching playbooks + scoped career data sources) with the career-coaching skill for grounded, source-cited career guidance.",
      "instructions": "Apply the \"Career Coaching\" plugin skill (careervillage/coach-plugin-claude · Connector & skill): CareerVillage career coaching for Claude — bundles the coach-mcp server (structured coaching playbooks + scoped career data sources) with the career-coaching skill for grounded, source-cited career guidance.",
      "enabled": true
    }
  },
  {
    "key": "mp-a11y-enforcer-wcag-accessibility-checker",
    "kind": "skill",
    "name": "A11y Enforcer: WCAG Accessibility Checker",
    "vendor": "Community · Commands & skill · petrovicistefan/claude-code-plugins",
    "description": "Find WCAG 2.2 accessibility problems in HTML, React, Vue, Svelte and Astro: missing alt text and labels, keyboard traps, focus issues and color contrast, then fix them.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-a11y-enforcer-wcag-accessibility-checker",
      "name": "A11y Enforcer: WCAG Accessibility Checker",
      "description": "Find WCAG 2.2 accessibility problems in HTML, React, Vue, Svelte and Astro: missing alt text and labels, keyboard traps, focus issues and color contrast, then fix them.",
      "instructions": "Apply the \"A11y Enforcer: WCAG Accessibility Checker\" plugin skill (petrovicistefan/claude-code-plugins · Commands & skill): Find WCAG 2.2 accessibility problems in HTML, React, Vue, Svelte and Astro: missing alt text and labels, keyboard traps, focus issues and color contrast, then fix them.",
      "enabled": true
    }
  },
  {
    "key": "mp-made-for-you-cv",
    "kind": "skill",
    "name": "Made For You CV",
    "vendor": "Community · Command & skill · odai-dh/made-for-you-cv",
    "description": "Attach your CV, paste a job ad, get a tailored, ATS-aware PDF CV (and cover letter) in one go.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-made-for-you-cv",
      "name": "Made For You CV",
      "description": "Attach your CV, paste a job ad, get a tailored, ATS-aware PDF CV (and cover letter) in one go.",
      "instructions": "Apply the \"Made For You CV\" plugin skill (odai-dh/made-for-you-cv · Command & skill): Attach your CV, paste a job ad, get a tailored, ATS-aware PDF CV (and cover letter) in one go.",
      "enabled": true
    }
  },
  {
    "key": "mp-regulatory-legal",
    "kind": "skill",
    "name": "regulatory-legal",
    "vendor": "Agent, connectors & skills · anthropics/claude-for-legal",
    "description": "Watches regulatory feeds, diffs new rules against your policy library, tracks comment deadlines and open gaps, and writes the digest your team reads Monday morning.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-regulatory-legal",
      "name": "regulatory-legal",
      "description": "Watches regulatory feeds, diffs new rules against your policy library, tracks comment deadlines and open gaps, and writes the digest your team reads Monday morning.",
      "instructions": "Apply the \"regulatory-legal\" plugin skill (anthropics/claude-for-legal · Agent, connectors & skills): Watches regulatory feeds, diffs new rules against your policy library, tracks comment deadlines and open gaps, and writes the digest your team reads Monday morning.",
      "enabled": true
    }
  },
  {
    "key": "mp-lusha",
    "kind": "skill",
    "name": "Lusha",
    "vendor": "Connector & skills · lusha-oss/lusha-mcp-plugin",
    "description": "Prospect, enrich, and build call-ready lead lists using Lusha's B2B intelligence platform — verified phone numbers, company signals, and lookalike targeting.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-lusha",
      "name": "Lusha",
      "description": "Prospect, enrich, and build call-ready lead lists using Lusha's B2B intelligence platform — verified phone numbers, company signals, and lookalike targeting.",
      "instructions": "Apply the \"Lusha\" plugin skill (lusha-oss/lusha-mcp-plugin · Connector & skills): Prospect, enrich, and build call-ready lead lists using Lusha's B2B intelligence platform — verified phone numbers, company signals, and lookalike targeting.",
      "enabled": true
    }
  },
  {
    "key": "mp-agent-engineering",
    "kind": "skill",
    "name": "Agent Engineering",
    "vendor": "Community · Skills · otaviobarros/agent-engineering",
    "description": "A playbook for coding agents: plan changes, implement with checks, review independently, and publish within your limits.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-agent-engineering",
      "name": "Agent Engineering",
      "description": "A playbook for coding agents: plan changes, implement with checks, review independently, and publish within your limits.",
      "instructions": "Apply the \"Agent Engineering\" plugin skill (otaviobarros/agent-engineering · Skills): A playbook for coding agents: plan changes, implement with checks, review independently, and publish within your limits.",
      "enabled": true
    }
  },
  {
    "key": "mp-copyedit-proofreading",
    "kind": "skill",
    "name": "Copyedit & Proofreading",
    "vendor": "Community · Skills · grayskripko/marketing-skills",
    "description": "Editing tools for prose you already have, from help articles and notices to reports and policies. A final proof that fixes only real slips, checks dates against weekdays, stated counts against lists and percentages against their total, and compares a final text with the approved one for a ship-or-hold verdict. A copyedit at the level you pick, light by default, with questions to the author instead of guesses. A style sheet and word list built from your own documents, with every variant counted",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-copyedit-proofreading",
      "name": "Copyedit & Proofreading",
      "description": "Editing tools for prose you already have, from help articles and notices to reports and policies. A final proof that fixes only real slips, checks dates against weekdays, stated counts against lists and percentages against their total, and ",
      "instructions": "Apply the \"Copyedit & Proofreading\" plugin skill (grayskripko/marketing-skills · Skills): Editing tools for prose you already have, from help articles and notices to reports and policies. A final proof that fixes only real slips, checks dates against weekdays, stated counts against lists and percentages against their total, and compares a final text with the approved one for a ship-or-hold verdict. A copyedit at the level you pick, light by default, with questions to the author instead of guesses. A style sheet and word list built from your own documents, with every variant counted",
      "enabled": true
    }
  },
  {
    "key": "mp-verification-foundation",
    "kind": "skill",
    "name": "verification-foundation",
    "vendor": "Community · Skills · matematicsolutions/awesome-matematic-skills-en",
    "description": "Ten jurisdiction-neutral skills for checking legal AI output before it goes out. Fluency tells you nothing about whether the authority a model cites exists. Each skill either makes one step checkable or attacks the result. citation-extraction-en pulls every citation out of an English text: ECLI (CJEU and national), CELEX and Official Journal references, Regulation and Directive numbers, case names, Article and section references. It then normalises them, drops duplicates, and traces short forms",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-verification-foundation",
      "name": "verification-foundation",
      "description": "Ten jurisdiction-neutral skills for checking legal AI output before it goes out. Fluency tells you nothing about whether the authority a model cites exists. Each skill either makes one step checkable or attacks the result. citation-extracti",
      "instructions": "Apply the \"verification-foundation\" plugin skill (matematicsolutions/awesome-matematic-skills-en · Skills): Ten jurisdiction-neutral skills for checking legal AI output before it goes out. Fluency tells you nothing about whether the authority a model cites exists. Each skill either makes one step checkable or attacks the result. citation-extraction-en pulls every citation out of an English text: ECLI (CJEU and national), CELEX and Official Journal references, Regulation and Directive numbers, case names, Article and section references. It then normalises them, drops duplicates, and traces short forms",
      "enabled": true
    }
  },
  {
    "key": "mp-prompt-enhancer",
    "kind": "skill",
    "name": "Prompt Enhancer",
    "vendor": "Community · Skill · bitcompool/prompt-enhancer-claude-plugin",
    "description": "Turn a rough prompt or coding task into a clear, ready-to-send prompt. Paste your draft, get one rewritten version. It never runs the task.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-prompt-enhancer",
      "name": "Prompt Enhancer",
      "description": "Turn a rough prompt or coding task into a clear, ready-to-send prompt. Paste your draft, get one rewritten version. It never runs the task.",
      "instructions": "Apply the \"Prompt Enhancer\" plugin skill (bitcompool/prompt-enhancer-claude-plugin · Skill): Turn a rough prompt or coding task into a clear, ready-to-send prompt. Paste your draft, get one rewritten version. It never runs the task.",
      "enabled": true
    }
  },
  {
    "key": "mp-tutor",
    "kind": "skill",
    "name": "Tutor",
    "vendor": "Community · Local MCP server & skill · kadeski/skills",
    "description": "Tutor for one goal at a time, as HTML pages you read in any browser. Short lessons - a picture, few words, questions - graded when you say done, with passed rules coming back as spaced review.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-tutor",
      "name": "Tutor",
      "description": "Tutor for one goal at a time, as HTML pages you read in any browser. Short lessons - a picture, few words, questions - graded when you say done, with passed rules coming back as spaced review.",
      "instructions": "Apply the \"Tutor\" plugin skill (kadeski/skills · Local MCP server & skill): Tutor for one goal at a time, as HTML pages you read in any browser. Short lessons - a picture, few words, questions - graded when you say done, with passed rules coming back as spaced review.",
      "enabled": true
    }
  },
  {
    "key": "mp-ai-employees",
    "kind": "skill",
    "name": "AI Employees",
    "vendor": "Community · Skill · markfulton/ai-employees",
    "description": "Hire any of eight open source AI Employees into a local folder: GTM Engineer, SEO/AEO, Web Dev, Social Media, Ad Manager, Sales, Customer Satisfaction and Chief of Staff. Each one is a folder of scheduled routines that covers a whole business role, drafts and stages the work, leaves the last click to you, and improves from your corrections. The hire skill copies the kit, runs its self tests and hands over the install prompt. MIT licensed, 60 routines, nothing sent without you.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ai-employees",
      "name": "AI Employees",
      "description": "Hire any of eight open source AI Employees into a local folder: GTM Engineer, SEO/AEO, Web Dev, Social Media, Ad Manager, Sales, Customer Satisfaction and Chief of Staff. Each one is a folder of scheduled routines that covers a whole busine",
      "instructions": "Apply the \"AI Employees\" plugin skill (markfulton/ai-employees · Skill): Hire any of eight open source AI Employees into a local folder: GTM Engineer, SEO/AEO, Web Dev, Social Media, Ad Manager, Sales, Customer Satisfaction and Chief of Staff. Each one is a folder of scheduled routines that covers a whole business role, drafts and stages the work, leaves the last click to you, and improves from your corrections. The hire skill copies the kit, runs its self tests and hands over the install prompt. MIT licensed, 60 routines, nothing sent without you.",
      "enabled": true
    }
  },
  {
    "key": "mp-legal-builder-hub",
    "kind": "skill",
    "name": "legal-builder-hub",
    "vendor": "Agent, connectors & skills · anthropics/claude-for-legal",
    "description": "Finds, evaluates, and installs community legal skills — with a security review gate before anything lands in your environment.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-legal-builder-hub",
      "name": "legal-builder-hub",
      "description": "Finds, evaluates, and installs community legal skills — with a security review gate before anything lands in your environment.",
      "instructions": "Apply the \"legal-builder-hub\" plugin skill (anthropics/claude-for-legal · Agent, connectors & skills): Finds, evaluates, and installs community legal skills — with a security review gate before anything lands in your environment.",
      "enabled": true
    }
  },
  {
    "key": "mp-ai-search-visibility-brand-mentions-geo-aeo",
    "kind": "skill",
    "name": "AI Search Visibility & Brand Mentions (GEO/AEO)",
    "vendor": "Community · Skills · grayskripko/marketing-skills",
    "description": "Check whether AI answers mention your brand in ChatGPT, Perplexity and Google AI Overviews. In Claude Code, creates llms.txt and AI crawler rules in robots.txt, showing the diff before each change. With no data yet, it writes buyer prompts and a log sheet you run yourself; paste answers back to see how often you show up or get recommended, how you are described and which sites are cited instead. One question where a rival is quoted: compare those answers with your page. AI states your prices or",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ai-search-visibility-brand-mentions-geo-aeo",
      "name": "AI Search Visibility & Brand Mentions (GEO/AEO)",
      "description": "Check whether AI answers mention your brand in ChatGPT, Perplexity and Google AI Overviews. In Claude Code, creates llms.txt and AI crawler rules in robots.txt, showing the diff before each change. With no data yet, it writes buyer prompts ",
      "instructions": "Apply the \"AI Search Visibility & Brand Mentions (GEO/AEO)\" plugin skill (grayskripko/marketing-skills · Skills): Check whether AI answers mention your brand in ChatGPT, Perplexity and Google AI Overviews. In Claude Code, creates llms.txt and AI crawler rules in robots.txt, showing the diff before each change. With no data yet, it writes buyer prompts and a log sheet you run yourself; paste answers back to see how often you show up or get recommended, how you are described and which sites are cited instead. One question where a rival is quoted: compare those answers with your page. AI states your prices or",
      "enabled": true
    }
  },
  {
    "key": "mp-ai-mentor",
    "kind": "skill",
    "name": "AI Mentor",
    "vendor": "Community · Skill · gwenneg/ai-mentor",
    "description": "Learn the Claude Code capabilities you didn't know existed. A discovery mentor that reads your setup, remembers what you already use, and teaches your highest-leverage gap — one demonstrated move at a time, grounded in your repo, never repeating itself.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ai-mentor",
      "name": "AI Mentor",
      "description": "Learn the Claude Code capabilities you didn't know existed. A discovery mentor that reads your setup, remembers what you already use, and teaches your highest-leverage gap — one demonstrated move at a time, grounded in your repo, never repe",
      "instructions": "Apply the \"AI Mentor\" plugin skill (gwenneg/ai-mentor · Skill): Learn the Claude Code capabilities you didn't know existed. A discovery mentor that reads your setup, remembers what you already use, and teaches your highest-leverage gap — one demonstrated move at a time, grounded in your repo, never repeating itself.",
      "enabled": true
    }
  },
  {
    "key": "mp-setup-audit",
    "kind": "skill",
    "name": "Setup Audit",
    "vendor": "Community · Skill · senzelden/claude-setup-audit",
    "description": "Audit Claude Code configuration, usage, and common setup risks against current docs. Get evidence-backed security, cost, learning, and optional readiness findings, readable reports, and approved fixes with backups and verification.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-setup-audit",
      "name": "Setup Audit",
      "description": "Audit Claude Code configuration, usage, and common setup risks against current docs. Get evidence-backed security, cost, learning, and optional readiness findings, readable reports, and approved fixes with backups and verification.",
      "instructions": "Apply the \"Setup Audit\" plugin skill (senzelden/claude-setup-audit · Skill): Audit Claude Code configuration, usage, and common setup risks against current docs. Get evidence-backed security, cost, learning, and optional readiness findings, readable reports, and approved fixes with backups and verification.",
      "enabled": true
    }
  },
  {
    "key": "mp-security-audit-loop-by-ateam",
    "kind": "skill",
    "name": "Security Audit Loop by ATeam",
    "vendor": "Community · Skills · ateamsoftsolutio/ateam-security-audit",
    "description": "Audit, fix, verify, repeat. A security audit loop for software projects: open-source scanners for secrets, code, dependencies, infrastructure and CI, plus its own review of access control, business logic and AI features. Findings go into a tracked register, developers fix them, rescans confirm every fix, and a gate decides when the project is ready for sign-off.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-security-audit-loop-by-ateam",
      "name": "Security Audit Loop by ATeam",
      "description": "Audit, fix, verify, repeat. A security audit loop for software projects: open-source scanners for secrets, code, dependencies, infrastructure and CI, plus its own review of access control, business logic and AI features. Findings go into a ",
      "instructions": "Apply the \"Security Audit Loop by ATeam\" plugin skill (ateamsoftsolutio/ateam-security-audit · Skills): Audit, fix, verify, repeat. A security audit loop for software projects: open-source scanners for secrets, code, dependencies, infrastructure and CI, plus its own review of access control, business logic and AI features. Findings go into a tracked register, developers fix them, rescans confirm every fix, and a gate decides when the project is ready for sign-off.",
      "enabled": true
    }
  },
  {
    "key": "mp-apodictic",
    "kind": "skill",
    "name": "Apodictic",
    "vendor": "Community · Commands & skills · anotherpanacea-eng/apodictic",
    "description": "APODICTIC Development Editor. A development editor for fiction and argument-shaped nonfiction — reads what you wrote, diagnoses structure, never rewrites unless you ask. For nonfiction, the Argument Engine infers your claim, audience, and burden, then finds missing warrants, scope drift, and unmet objections in op-eds, policy briefs, testimony, academic arguments, legal briefs, and regulatory comments, with Dialectical Clarity, Red Team, Persuasion, Evidence, Field Reconnaissance, and Citation",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-apodictic",
      "name": "Apodictic",
      "description": "APODICTIC Development Editor. A development editor for fiction and argument-shaped nonfiction — reads what you wrote, diagnoses structure, never rewrites unless you ask. For nonfiction, the Argument Engine infers your claim, audience, and b",
      "instructions": "Apply the \"Apodictic\" plugin skill (anotherpanacea-eng/apodictic · Commands & skills): APODICTIC Development Editor. A development editor for fiction and argument-shaped nonfiction — reads what you wrote, diagnoses structure, never rewrites unless you ask. For nonfiction, the Argument Engine infers your claim, audience, and burden, then finds missing warrants, scope drift, and unmet objections in op-eds, policy briefs, testimony, academic arguments, legal briefs, and regulatory comments, with Dialectical Clarity, Red Team, Persuasion, Evidence, Field Reconnaissance, and Citation",
      "enabled": true
    }
  },
  {
    "key": "mp-claude-jira-skill",
    "kind": "skill",
    "name": "claude-jira-skill",
    "vendor": "Community · Hook & skill · illarion/claude-jira-skill",
    "description": "Claude Code skill for Jira — fetch tickets, search with JQL, manage issues, and generate team digest reports.",
    "brandId": "atlassian",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-claude-jira-skill",
      "name": "claude-jira-skill",
      "description": "Claude Code skill for Jira — fetch tickets, search with JQL, manage issues, and generate team digest reports.",
      "instructions": "Apply the \"claude-jira-skill\" plugin skill (illarion/claude-jira-skill · Hook & skill): Claude Code skill for Jira — fetch tickets, search with JQL, manage issues, and generate team digest reports.",
      "enabled": true
    }
  },
  {
    "key": "mp-advisory-council",
    "kind": "skill",
    "name": "Advisory Council",
    "vendor": "Community · Skill · nzanepro/tvr-skills-agent-advisory-council",
    "description": "Convene an advisory board of stakeholder personas on a product, business, technical, policy or research decision: dossier, independent Round 1, fact-check addenda, tally, Round 2 vote, recommendation with dissent, risks and next steps. Free and MIT-licensed; if it saves you time: buymeacoffee.com/trespassvr",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-advisory-council",
      "name": "Advisory Council",
      "description": "Convene an advisory board of stakeholder personas on a product, business, technical, policy or research decision: dossier, independent Round 1, fact-check addenda, tally, Round 2 vote, recommendation with dissent, risks and next steps. Free",
      "instructions": "Apply the \"Advisory Council\" plugin skill (nzanepro/tvr-skills-agent-advisory-council · Skill): Convene an advisory board of stakeholder personas on a product, business, technical, policy or research decision: dossier, independent Round 1, fact-check addenda, tally, Round 2 vote, recommendation with dissent, risks and next steps. Free and MIT-licensed; if it saves you time: buymeacoffee.com/trespassvr",
      "enabled": true
    }
  },
  {
    "key": "mp-s-p-global",
    "kind": "skill",
    "name": "S&P Global",
    "vendor": "Connector & skills · kensho-technologies/spglobal-agent-skills",
    "description": "S&P Global - Financial data and analytics skills including company tearsheets, earnings previews, and transaction summaries",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-s-p-global",
      "name": "S&P Global",
      "description": "S&P Global - Financial data and analytics skills including company tearsheets, earnings previews, and transaction summaries",
      "instructions": "Apply the \"S&P Global\" plugin skill (kensho-technologies/spglobal-agent-skills · Connector & skills): S&P Global - Financial data and analytics skills including company tearsheets, earnings previews, and transaction summaries",
      "enabled": true
    }
  },
  {
    "key": "mp-viralhunt",
    "kind": "skill",
    "name": "ViralHunt",
    "vendor": "Community · Commands & skill · viralhunt-io/viralhunt-skill",
    "description": "Discover trending/viral content across TikTok, Instagram, X, Facebook, Pinterest, Bluesky, Douyin, Reddit, Mastodon, Tumblr, Hacker News and news RSS; learn the best time to post, top hashtags, trending sounds and the best communities for a topic; make on-brand images from the organization's templates; leave complete posts as drafts for review or review them; translate a post into a linked project's language; and schedule or publish posts to your connected social accounts via the ViralHunt.io",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-viralhunt",
      "name": "ViralHunt",
      "description": "Discover trending/viral content across TikTok, Instagram, X, Facebook, Pinterest, Bluesky, Douyin, Reddit, Mastodon, Tumblr, Hacker News and news RSS; learn the best time to post, top hashtags, trending sounds and the best communities for a",
      "instructions": "Apply the \"ViralHunt\" plugin skill (viralhunt-io/viralhunt-skill · Commands & skill): Discover trending/viral content across TikTok, Instagram, X, Facebook, Pinterest, Bluesky, Douyin, Reddit, Mastodon, Tumblr, Hacker News and news RSS; learn the best time to post, top hashtags, trending sounds and the best communities for a topic; make on-brand images from the organization's templates; leave complete posts as drafts for review or review them; translate a post into a linked project's language; and schedule or publish posts to your connected social accounts via the ViralHunt.io",
      "enabled": true
    }
  },
  {
    "key": "mp-amplitude",
    "kind": "skill",
    "name": "amplitude",
    "vendor": "Connector & skills · amplitude/mcp-marketplace",
    "description": "Use Amplitude like an expert - instrument analytics, discover product opportunities, analyze charts, create dashboards, manage experiments, and understand users and accounts",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-amplitude",
      "name": "amplitude",
      "description": "Use Amplitude like an expert - instrument analytics, discover product opportunities, analyze charts, create dashboards, manage experiments, and understand users and accounts",
      "instructions": "Apply the \"amplitude\" plugin skill (amplitude/mcp-marketplace · Connector & skills): Use Amplitude like an expert - instrument analytics, discover product opportunities, analyze charts, create dashboards, manage experiments, and understand users and accounts",
      "enabled": true
    }
  },
  {
    "key": "mp-github-portfolio-builder",
    "kind": "skill",
    "name": "GitHub Portfolio Builder",
    "vendor": "Community · Skill · rachaelquisel/github-portfolio-builder",
    "description": "Reviews a GitHub profile or repository as portfolio evidence. Returns up to five ranked improvements, each with a direct evidence link and a verified, reported, inferred, or unresolved label.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-github-portfolio-builder",
      "name": "GitHub Portfolio Builder",
      "description": "Reviews a GitHub profile or repository as portfolio evidence. Returns up to five ranked improvements, each with a direct evidence link and a verified, reported, inferred, or unresolved label.",
      "instructions": "Apply the \"GitHub Portfolio Builder\" plugin skill (rachaelquisel/github-portfolio-builder · Skill): Reviews a GitHub profile or repository as portfolio evidence. Returns up to five ranked improvements, each with a direct evidence link and a verified, reported, inferred, or unresolved label.",
      "enabled": true
    }
  },
  {
    "key": "mp-agent-estimate",
    "kind": "skill",
    "name": "agent-estimate",
    "vendor": "Community · Skills · haoranc/agent-estimate",
    "description": "Effort estimation for AI coding agents — PERT three-point estimation with METR reliability thresholds and wave planning",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-agent-estimate",
      "name": "agent-estimate",
      "description": "Effort estimation for AI coding agents — PERT three-point estimation with METR reliability thresholds and wave planning",
      "instructions": "Apply the \"agent-estimate\" plugin skill (haoranc/agent-estimate · Skills): Effort estimation for AI coding agents — PERT three-point estimation with METR reliability thresholds and wave planning",
      "enabled": true
    }
  },
  {
    "key": "mp-daloopa",
    "kind": "skill",
    "name": "Daloopa",
    "vendor": "Connectors & skills · daloopa/plugin",
    "description": "Financial analysis skills powered by Daloopa's institutional-grade data",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-daloopa",
      "name": "Daloopa",
      "description": "Financial analysis skills powered by Daloopa's institutional-grade data",
      "instructions": "Apply the \"Daloopa\" plugin skill (daloopa/plugin · Connectors & skills): Financial analysis skills powered by Daloopa's institutional-grade data",
      "enabled": true
    }
  },
  {
    "key": "mp-cro-audit-and-test-kit",
    "kind": "skill",
    "name": "CRO Audit and Test Kit",
    "vendor": "Community · Skills · grayskripko/marketing-skills",
    "description": "Conversion rate optimization (CRO) for your own pages, forms, checkouts and A/B tests. Checks a page's layout, offer facts, trust signals, friction, speed field data and goal tracking, and a form, signup or checkout field by field against dated EU and US checkout rules (UK rows unverified). Every finding is labelled as seen on the page, from your data or assumed, and gets one decision: fix now, A/B test, or research first. Finds where a funnel loses people, with intervals, segment gaps and a",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cro-audit-and-test-kit",
      "name": "CRO Audit and Test Kit",
      "description": "Conversion rate optimization (CRO) for your own pages, forms, checkouts and A/B tests. Checks a page's layout, offer facts, trust signals, friction, speed field data and goal tracking, and a form, signup or checkout field by field against d",
      "instructions": "Apply the \"CRO Audit and Test Kit\" plugin skill (grayskripko/marketing-skills · Skills): Conversion rate optimization (CRO) for your own pages, forms, checkouts and A/B tests. Checks a page's layout, offer facts, trust signals, friction, speed field data and goal tracking, and a form, signup or checkout field by field against dated EU and US checkout rules (UK rows unverified). Every finding is labelled as seen on the page, from your data or assumed, and gets one decision: fix now, A/B test, or research first. Finds where a funnel loses people, with intervals, segment gaps and a",
      "enabled": true
    }
  },
  {
    "key": "mp-flutter-skills",
    "kind": "skill",
    "name": "Flutter Skills",
    "vendor": "Community · Skills · zakariaf/flutter-skills",
    "description": "Best-of-breed general Flutter engineering skills — architecture, Riverpod 3.x state, testing, persistence, i18n/RTL, accessibility, performance, plus codegen/CI/migration runbooks — usable in any Flutter app.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-flutter-skills",
      "name": "Flutter Skills",
      "description": "Best-of-breed general Flutter engineering skills — architecture, Riverpod 3.x state, testing, persistence, i18n/RTL, accessibility, performance, plus codegen/CI/migration runbooks — usable in any Flutter app.",
      "instructions": "Apply the \"Flutter Skills\" plugin skill (zakariaf/flutter-skills · Skills): Best-of-breed general Flutter engineering skills — architecture, Riverpod 3.x state, testing, persistence, i18n/RTL, accessibility, performance, plus codegen/CI/migration runbooks — usable in any Flutter app.",
      "enabled": true
    }
  },
  {
    "key": "mp-anidoodle",
    "kind": "skill",
    "name": "anidoodle",
    "vendor": "Community · Skill · alexgreensh/anidoodle",
    "description": "Code-drawn stills, drawing timelapses, films, explainers and interactive web animations in 31 styles, with scores composed in code.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-anidoodle",
      "name": "anidoodle",
      "description": "Code-drawn stills, drawing timelapses, films, explainers and interactive web animations in 31 styles, with scores composed in code.",
      "instructions": "Apply the \"anidoodle\" plugin skill (alexgreensh/anidoodle · Skill): Code-drawn stills, drawing timelapses, films, explainers and interactive web animations in 31 styles, with scores composed in code.",
      "enabled": true
    }
  },
  {
    "key": "mp-adaptive-agent",
    "kind": "skill",
    "name": "Adaptive Agent",
    "vendor": "Community · Skills · truenorth-lj/adaptive-agent-skill",
    "description": "Make your AI agent get stronger with use — skill self-improvement, memory-skill feedback loops, and user profiling. Inspired by Hermes Agent's four-layer memory architecture.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-adaptive-agent",
      "name": "Adaptive Agent",
      "description": "Make your AI agent get stronger with use — skill self-improvement, memory-skill feedback loops, and user profiling. Inspired by Hermes Agent's four-layer memory architecture.",
      "instructions": "Apply the \"Adaptive Agent\" plugin skill (truenorth-lj/adaptive-agent-skill · Skills): Make your AI agent get stronger with use — skill self-improvement, memory-skill feedback loops, and user profiling. Inspired by Hermes Agent's four-layer memory architecture.",
      "enabled": true
    }
  },
  {
    "key": "mp-muapi",
    "kind": "skill",
    "name": "MuAPI",
    "vendor": "Community · Local MCP server & skills · samuraigpt/muapi-claude-code",
    "description": "Generate images, videos, and media using MuAPI inside Claude Code",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-muapi",
      "name": "MuAPI",
      "description": "Generate images, videos, and media using MuAPI inside Claude Code",
      "instructions": "Apply the \"MuAPI\" plugin skill (samuraigpt/muapi-claude-code · Local MCP server & skills): Generate images, videos, and media using MuAPI inside Claude Code",
      "enabled": true
    }
  },
  {
    "key": "mp-amadeus-travel-builder",
    "kind": "skill",
    "name": "Amadeus Travel Builder",
    "vendor": "Skills · By Amadeus",
    "description": "Build applications including travel-related capabilities on live Amadeus data with Amadeus Travel Builder APIs. Expose flight search, tour and activity recommendations, real-time pricing and booking links, airport and city lookup, and other travel capabilities with no API docs to read first.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-amadeus-travel-builder",
      "name": "Amadeus Travel Builder",
      "description": "Build applications including travel-related capabilities on live Amadeus data with Amadeus Travel Builder APIs. Expose flight search, tour and activity recommendations, real-time pricing and booking links, airport and city lookup, and other",
      "instructions": "Apply the \"Amadeus Travel Builder\" plugin skill (By Amadeus · Skills): Build applications including travel-related capabilities on live Amadeus data with Amadeus Travel Builder APIs. Expose flight search, tour and activity recommendations, real-time pricing and booking links, airport and city lookup, and other travel capabilities with no API docs to read first.",
      "enabled": true
    }
  },
  {
    "key": "mp-parallax-threejs",
    "kind": "skill",
    "name": "parallax-threejs",
    "vendor": "Community · Skill · sanskritil/sticklore",
    "description": "Three.js/GLSL debugging for Claude Code — correlates scene graph, console, GL state, and pixels into one diagnosis. Plus SHA-indexed visual regression testing. Hook, agents, commands, local MCP servers & skill propersloth/parallax-threejs Sticklore Community Turn a topic into a short stick-figure explainer animation.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-parallax-threejs",
      "name": "parallax-threejs",
      "description": "Three.js/GLSL debugging for Claude Code — correlates scene graph, console, GL state, and pixels into one diagnosis. Plus SHA-indexed visual regression testing. Hook, agents, commands, local MCP servers & skill propersloth/parallax-threejs S",
      "instructions": "Apply the \"parallax-threejs\" plugin skill (sanskritil/sticklore · Skill): Three.js/GLSL debugging for Claude Code — correlates scene graph, console, GL state, and pixels into one diagnosis. Plus SHA-indexed visual regression testing. Hook, agents, commands, local MCP servers & skill propersloth/parallax-threejs Sticklore Community Turn a topic into a short stick-figure explainer animation.",
      "enabled": true
    }
  },
  {
    "key": "mp-system-design-skills",
    "kind": "skill",
    "name": "system-design-skills",
    "vendor": "Community · Agent, command & skills · proyecto26/system-design-skills",
    "description": "A divide-and-conquer wiki of system-design skills. Reason about a design problem one part at a time -- requirements, capacity, APIs, storage, caching, load balancing, messaging, consistency, resilience, delivery, and scaling -- each with generic recipes, cloud-provider variants (AWS/Azure/GCP/Temporal), explicit trade-offs, and failure-mode analysis. Optimizes for reasoning over memorized architectures.",
    "brandId": "aws",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-system-design-skills",
      "name": "system-design-skills",
      "description": "A divide-and-conquer wiki of system-design skills. Reason about a design problem one part at a time -- requirements, capacity, APIs, storage, caching, load balancing, messaging, consistency, resilience, delivery, and scaling -- each with ge",
      "instructions": "Apply the \"system-design-skills\" plugin skill (proyecto26/system-design-skills · Agent, command & skills): A divide-and-conquer wiki of system-design skills. Reason about a design problem one part at a time -- requirements, capacity, APIs, storage, caching, load balancing, messaging, consistency, resilience, delivery, and scaling -- each with generic recipes, cloud-provider variants (AWS/Azure/GCP/Temporal), explicit trade-offs, and failure-mode analysis. Optimizes for reasoning over memorized architectures.",
      "enabled": true
    }
  },
  {
    "key": "mp-unity-perf",
    "kind": "skill",
    "name": "unity-perf",
    "vendor": "Community · Skills · tianzhiying/unity-perf",
    "description": "Unity / C# performance optimization and code standards skill library. Three skills: performance optimization, zero-GC engineering plans, and code standards & review.",
    "brandId": "unity",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-unity-perf",
      "name": "unity-perf",
      "description": "Unity / C# performance optimization and code standards skill library. Three skills: performance optimization, zero-GC engineering plans, and code standards & review.",
      "instructions": "Apply the \"unity-perf\" plugin skill (tianzhiying/unity-perf · Skills): Unity / C# performance optimization and code standards skill library. Three skills: performance optimization, zero-GC engineering plans, and code standards & review.",
      "enabled": true
    }
  },
  {
    "key": "mp-b2b-sales-enablement",
    "kind": "skill",
    "name": "B2b Sales Enablement",
    "vendor": "Community · Skills · shashwatgtm/b2b-sales-enablement",
    "description": "For B2B sellers, founders and sales leaders: decide how to win against a named competitor, what to know before a meeting, and how to present your offer to one client. Give it the competitor, the meeting or the prospect; get battle cards, a meeting brief and debrief, or a client deck or proposal in the client's own brand style.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-b2b-sales-enablement",
      "name": "B2b Sales Enablement",
      "description": "For B2B sellers, founders and sales leaders: decide how to win against a named competitor, what to know before a meeting, and how to present your offer to one client. Give it the competitor, the meeting or the prospect; get battle cards, a ",
      "instructions": "Apply the \"B2b Sales Enablement\" plugin skill (shashwatgtm/b2b-sales-enablement · Skills): For B2B sellers, founders and sales leaders: decide how to win against a named competitor, what to know before a meeting, and how to present your offer to one client. Give it the competitor, the meeting or the prospect; get battle cards, a meeting brief and debrief, or a client deck or proposal in the client's own brand style.",
      "enabled": true
    }
  },
  {
    "key": "mp-clickhouse",
    "kind": "skill",
    "name": "ClickHouse",
    "vendor": "Connector & skills · clickhouse/clickhouse-claude-code-plugin",
    "description": "ClickHouse Claude Code plugin: skills (ClickHouse best practices), rules and MCP.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-clickhouse",
      "name": "ClickHouse",
      "description": "ClickHouse Claude Code plugin: skills (ClickHouse best practices), rules and MCP.",
      "instructions": "Apply the \"ClickHouse\" plugin skill (clickhouse/clickhouse-claude-code-plugin · Connector & skills): ClickHouse Claude Code plugin: skills (ClickHouse best practices), rules and MCP.",
      "enabled": true
    }
  },
  {
    "key": "mp-docker-skills",
    "kind": "skill",
    "name": "docker-skills",
    "vendor": "Community · Skills · docker/skills",
    "description": "Docker-authored knowledge skills for AI coding agents across Dockerfiles, Compose, Docker Agent, Docker Sandboxes, and safe Docker workflows.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-docker-skills",
      "name": "docker-skills",
      "description": "Docker-authored knowledge skills for AI coding agents across Dockerfiles, Compose, Docker Agent, Docker Sandboxes, and safe Docker workflows.",
      "instructions": "Apply the \"docker-skills\" plugin skill (docker/skills · Skills): Docker-authored knowledge skills for AI coding agents across Dockerfiles, Compose, Docker Agent, Docker Sandboxes, and safe Docker workflows.",
      "enabled": true
    }
  },
  {
    "key": "mp-seo-writers",
    "kind": "skill",
    "name": "SEO Writers",
    "vendor": "Community · Skills · flexim-io/seo-writers",
    "description": "An evidence-safe editorial workflow with scoped coordination, specialist delegation, selective reruns, and independent final reader review for SEO articles.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-seo-writers",
      "name": "SEO Writers",
      "description": "An evidence-safe editorial workflow with scoped coordination, specialist delegation, selective reruns, and independent final reader review for SEO articles.",
      "instructions": "Apply the \"SEO Writers\" plugin skill (flexim-io/seo-writers · Skills): An evidence-safe editorial workflow with scoped coordination, specialist delegation, selective reruns, and independent final reader review for SEO articles.",
      "enabled": true
    }
  },
  {
    "key": "mp-cadbuildr",
    "kind": "skill",
    "name": "CADBuildr",
    "vendor": "Community · Connector & skills · cadbuildr/cadbuildr-ai-plugin",
    "description": "CADBuildr Skills + CADBuildr MCP server packaged as a Claude Code plugin",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cadbuildr",
      "name": "CADBuildr",
      "description": "CADBuildr Skills + CADBuildr MCP server packaged as a Claude Code plugin",
      "instructions": "Apply the \"CADBuildr\" plugin skill (cadbuildr/cadbuildr-ai-plugin · Connector & skills): CADBuildr Skills + CADBuildr MCP server packaged as a Claude Code plugin",
      "enabled": true
    }
  },
  {
    "key": "mp-aitopia",
    "kind": "skill",
    "name": "AITOPIA",
    "vendor": "Community · Connector & skills · aitopiaai/skills",
    "description": "Images, video, voice, music and media editing on your AITOPIA account, plus AITOPIA's production playbooks: product ads, UGC videos, short-form videos, YouTube thumbnails and brand kits.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-aitopia",
      "name": "AITOPIA",
      "description": "Images, video, voice, music and media editing on your AITOPIA account, plus AITOPIA's production playbooks: product ads, UGC videos, short-form videos, YouTube thumbnails and brand kits.",
      "instructions": "Apply the \"AITOPIA\" plugin skill (aitopiaai/skills · Connector & skills): Images, video, voice, music and media editing on your AITOPIA account, plus AITOPIA's production playbooks: product ads, UGC videos, short-form videos, YouTube thumbnails and brand kits.",
      "enabled": true
    }
  },
  {
    "key": "mp-ui-color-palette",
    "kind": "skill",
    "name": "UI Color Palette",
    "vendor": "Community · Skill · day-raval/jd-resume-tailor",
    "description": "Design color palettes, audit contrast, generate code, and sync to Figma, Penpot, Sketch, and Framer — powered by the UI Color Palette API Agents, local MCP servers, connectors & skills a-ng-d/claude-ui-color-palette JD Resume Tailor Community Tailors a resume to one job description using only facts from your verified portfolio bank. Every bullet carries a source tag, and missing skills are reported as gaps instead of invented.",
    "brandId": "figma",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ui-color-palette",
      "name": "UI Color Palette",
      "description": "Design color palettes, audit contrast, generate code, and sync to Figma, Penpot, Sketch, and Framer — powered by the UI Color Palette API Agents, local MCP servers, connectors & skills a-ng-d/claude-ui-color-palette JD Resume Tailor Communi",
      "instructions": "Apply the \"UI Color Palette\" plugin skill (day-raval/jd-resume-tailor · Skill): Design color palettes, audit contrast, generate code, and sync to Figma, Penpot, Sketch, and Framer — powered by the UI Color Palette API Agents, local MCP servers, connectors & skills a-ng-d/claude-ui-color-palette JD Resume Tailor Community Tailors a resume to one job description using only facts from your verified portfolio bank. Every bullet carries a source tag, and missing skills are reported as gaps instead of invented.",
      "enabled": true
    }
  },
  {
    "key": "mp-slop-patterns",
    "kind": "skill",
    "name": "Slop Patterns",
    "vendor": "Community · Connector & skill · pavithralamahewa/slop-patterns",
    "description": "Checks the UI code your agent writes for AI-default design patterns and applies the fix. Uses the open Slop Patterns library at sloppatterns.com.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-slop-patterns",
      "name": "Slop Patterns",
      "description": "Checks the UI code your agent writes for AI-default design patterns and applies the fix. Uses the open Slop Patterns library at sloppatterns.com.",
      "instructions": "Apply the \"Slop Patterns\" plugin skill (pavithralamahewa/slop-patterns · Connector & skill): Checks the UI code your agent writes for AI-default design patterns and applies the fix. Uses the open Slop Patterns library at sloppatterns.com.",
      "enabled": true
    }
  },
  {
    "key": "mp-legal-clinic",
    "kind": "skill",
    "name": "legal-clinic",
    "vendor": "Connectors & skills · anthropics/claude-for-legal",
    "description": "Sets up the clinic, onboards students, runs structured intake, tracks deadlines with malpractice-aware caution, and hands off cases at semester end — built within ABA Formal Op. 512.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-legal-clinic",
      "name": "legal-clinic",
      "description": "Sets up the clinic, onboards students, runs structured intake, tracks deadlines with malpractice-aware caution, and hands off cases at semester end — built within ABA Formal Op. 512.",
      "instructions": "Apply the \"legal-clinic\" plugin skill (anthropics/claude-for-legal · Connectors & skills): Sets up the clinic, onboards students, runs structured intake, tracks deadlines with malpractice-aware caution, and hands off cases at semester end — built within ABA Formal Op. 512.",
      "enabled": true
    }
  },
  {
    "key": "mp-deep-review",
    "kind": "skill",
    "name": "Deep Review",
    "vendor": "Community · Skill · dipakkrishnan/deep-review-skill",
    "description": "Rigorous expert review workflow for papers and technical artifacts",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-deep-review",
      "name": "Deep Review",
      "description": "Rigorous expert review workflow for papers and technical artifacts",
      "instructions": "Apply the \"Deep Review\" plugin skill (dipakkrishnan/deep-review-skill · Skill): Rigorous expert review workflow for papers and technical artifacts",
      "enabled": true
    }
  },
  {
    "key": "mp-one-shot-agentic-feature-generation",
    "kind": "skill",
    "name": "One-Shot — Agentic Feature Generation",
    "vendor": "Community · Skills · ennio-datatide/ultrapowers-dev",
    "description": "Agentic feature generation for Claude Code. 9-stage pipeline with service-author, architect, reviewer agents. Describe a feature, get production-ready code with tests and migrations in 2-3 minutes. FastAPI, Django, Spring Boot, Go, NestJS. Hooks, agents, commands & skills usmanmughaltaleemabad/one-shot-plugin ultrapowers-dev icon ultrapowers-dev Community Development skills for Claude Code: language best practices, framework patterns, architecture, testing, and AI agent patterns",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-one-shot-agentic-feature-generation",
      "name": "One-Shot — Agentic Feature Generation",
      "description": "Agentic feature generation for Claude Code. 9-stage pipeline with service-author, architect, reviewer agents. Describe a feature, get production-ready code with tests and migrations in 2-3 minutes. FastAPI, Django, Spring Boot, Go, NestJS. ",
      "instructions": "Apply the \"One-Shot — Agentic Feature Generation\" plugin skill (ennio-datatide/ultrapowers-dev · Skills): Agentic feature generation for Claude Code. 9-stage pipeline with service-author, architect, reviewer agents. Describe a feature, get production-ready code with tests and migrations in 2-3 minutes. FastAPI, Django, Spring Boot, Go, NestJS. Hooks, agents, commands & skills usmanmughaltaleemabad/one-shot-plugin ultrapowers-dev icon ultrapowers-dev Community Development skills for Claude Code: language best practices, framework patterns, architecture, testing, and AI agent patterns",
      "enabled": true
    }
  },
  {
    "key": "mp-paper-plugin-dev",
    "kind": "skill",
    "name": "Paper Plugin Dev",
    "vendor": "Community · Skill · atomgameraga/paper-claudeplugin",
    "description": "Minecraft Paper plugin development skill for Claude Code. Comprehensive reference for Java 21 plugin coding targeting Paper 1.21.x, covering API usage, event handling, commands, NMS/internals access, packet manipulation, performance optimization, and best practices.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-paper-plugin-dev",
      "name": "Paper Plugin Dev",
      "description": "Minecraft Paper plugin development skill for Claude Code. Comprehensive reference for Java 21 plugin coding targeting Paper 1.21.x, covering API usage, event handling, commands, NMS/internals access, packet manipulation, performance optimiz",
      "instructions": "Apply the \"Paper Plugin Dev\" plugin skill (atomgameraga/paper-claudeplugin · Skill): Minecraft Paper plugin development skill for Claude Code. Comprehensive reference for Java 21 plugin coding targeting Paper 1.21.x, covering API usage, event handling, commands, NMS/internals access, packet manipulation, performance optimization, and best practices.",
      "enabled": true
    }
  },
  {
    "key": "mp-ringcentral",
    "kind": "skill",
    "name": "RingCentral",
    "vendor": "Connectors & skills · By Byrne Reese",
    "description": "Work with RingCentral phone and Team Chat: review calls, voicemail, SMS, and faxes; find colleagues; and manage messages, tasks, notes, events, teams, webhooks, and Adaptive Cards.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ringcentral",
      "name": "RingCentral",
      "description": "Work with RingCentral phone and Team Chat: review calls, voicemail, SMS, and faxes; find colleagues; and manage messages, tasks, notes, events, teams, webhooks, and Adaptive Cards.",
      "instructions": "Apply the \"RingCentral\" plugin skill (By Byrne Reese · Connectors & skills): Work with RingCentral phone and Team Chat: review calls, voicemail, SMS, and faxes; find colleagues; and manage messages, tasks, notes, events, teams, webhooks, and Adaptive Cards.",
      "enabled": true
    }
  },
  {
    "key": "mp-ad-copy-creative-preflight",
    "kind": "skill",
    "name": "Ad Copy & Creative Preflight",
    "vendor": "Community · Skills · grayskripko/marketing-skills",
    "description": "Checks ad text before it runs and reads creative tests after. Counts every field against dated Google, Meta, LinkedIn and TikTok limits, screens each line against dated platform rules and US, UK and EU claim rules with their source pages, and gives each ad Ready, Fix or Hold with fixed text. Tells you which ad won, whether the gap is real and how much longer a test needs. Also drafts search and social ad text, and ad angles from your reviews, using the facts you give and no invented figures.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ad-copy-creative-preflight",
      "name": "Ad Copy & Creative Preflight",
      "description": "Checks ad text before it runs and reads creative tests after. Counts every field against dated Google, Meta, LinkedIn and TikTok limits, screens each line against dated platform rules and US, UK and EU claim rules with their source pages, a",
      "instructions": "Apply the \"Ad Copy & Creative Preflight\" plugin skill (grayskripko/marketing-skills · Skills): Checks ad text before it runs and reads creative tests after. Counts every field against dated Google, Meta, LinkedIn and TikTok limits, screens each line against dated platform rules and US, UK and EU claim rules with their source pages, and gives each ad Ready, Fix or Hold with fixed text. Tells you which ad won, whether the gap is real and how much longer a test needs. Also drafts search and social ad text, and ad angles from your reviews, using the facts you give and no invented figures.",
      "enabled": true
    }
  },
  {
    "key": "mp-analytics-skills",
    "kind": "skill",
    "name": "analytics-skills",
    "vendor": "Community · Skills · clamp-sh/analytics-skills",
    "description": "Agent skills that teach Claude, Cursor, and other AI agents to read web analytics like a senior analyst. Diagnose traffic changes, judge channel quality, and read funnels without the usual rookie mistakes. Works with any analytics source; first-class support for Clamp MCP.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-analytics-skills",
      "name": "analytics-skills",
      "description": "Agent skills that teach Claude, Cursor, and other AI agents to read web analytics like a senior analyst. Diagnose traffic changes, judge channel quality, and read funnels without the usual rookie mistakes. Works with any analytics source; f",
      "instructions": "Apply the \"analytics-skills\" plugin skill (clamp-sh/analytics-skills · Skills): Agent skills that teach Claude, Cursor, and other AI agents to read web analytics like a senior analyst. Diagnose traffic changes, judge channel quality, and read funnels without the usual rookie mistakes. Works with any analytics source; first-class support for Clamp MCP.",
      "enabled": true
    }
  },
  {
    "key": "mp-mongodb-atlas-managed-mcp",
    "kind": "skill",
    "name": "MongoDB Atlas (Managed MCP)",
    "vendor": "Connector & skills · mongodb/agent-skills",
    "description": "Connect to MongoDB Atlas clusters only through the Atlas Managed MCP Server. Sign in with your Atlas account to explore data, manage collections, optimize queries, generate reliable code with MongoDB best practices, and manage Atlas resources such as clusters, projects, database users, and network access. If you are running a different MongoDB deployment or want to run a local MongoDB MCP Server, install the MongoDB (Self-Managed MCP) plugin instead.",
    "brandId": "mongodb",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-mongodb-atlas-managed-mcp",
      "name": "MongoDB Atlas (Managed MCP)",
      "description": "Connect to MongoDB Atlas clusters only through the Atlas Managed MCP Server. Sign in with your Atlas account to explore data, manage collections, optimize queries, generate reliable code with MongoDB best practices, and manage Atlas resourc",
      "instructions": "Apply the \"MongoDB Atlas (Managed MCP)\" plugin skill (mongodb/agent-skills · Connector & skills): Connect to MongoDB Atlas clusters only through the Atlas Managed MCP Server. Sign in with your Atlas account to explore data, manage collections, optimize queries, generate reliable code with MongoDB best practices, and manage Atlas resources such as clusters, projects, database users, and network access. If you are running a different MongoDB deployment or want to run a local MongoDB MCP Server, install the MongoDB (Self-Managed MCP) plugin instead.",
      "enabled": true
    }
  },
  {
    "key": "mp-mobile-design-system",
    "kind": "skill",
    "name": "Mobile Design System",
    "vendor": "Community · Skill · rikucherry1993/mobile-design-system-skill",
    "description": "Bootstrap a brand-new mobile app's design system as self-contained HTML + CSS — a token layer plus a full component catalogue (a living style guide with a Figma-style Dev Mode inspector and per-component Copy-as-prompt) and a two-screen concept. Glanceable like a webpage, structured like a spec: a shared interface you and any agent can read, inspect, and build from. Reference guideline chosen by platform (Material 3 / Apple HIG / Material + MUI); framework-agnostic; greenfield only.",
    "brandId": "figma",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-mobile-design-system",
      "name": "Mobile Design System",
      "description": "Bootstrap a brand-new mobile app's design system as self-contained HTML + CSS — a token layer plus a full component catalogue (a living style guide with a Figma-style Dev Mode inspector and per-component Copy-as-prompt) and a two-screen con",
      "instructions": "Apply the \"Mobile Design System\" plugin skill (rikucherry1993/mobile-design-system-skill · Skill): Bootstrap a brand-new mobile app's design system as self-contained HTML + CSS — a token layer plus a full component catalogue (a living style guide with a Figma-style Dev Mode inspector and per-component Copy-as-prompt) and a two-screen concept. Glanceable like a webpage, structured like a spec: a shared interface you and any agent can read, inspect, and build from. Reference guideline chosen by platform (Material 3 / Apple HIG / Material + MUI); framework-agnostic; greenfield only.",
      "enabled": true
    }
  },
  {
    "key": "mp-claude-context-optimizer",
    "kind": "skill",
    "name": "claude-context-optimizer",
    "vendor": "Community · Hooks, agent & skills · egorfedorov/claude-context-optimizer",
    "description": "Cuts wasted context in Claude Code and shows what each session really costs. Model-aware for the Claude 5 lineup (Opus 5.5, Sonnet 5.5, Fable 5.1) with 1-hour-cache pricing and cache-break warnings; read dedup and file digests; auto .contextignore; a ru/en prompt coach; task state that survives /compact; and a one-screen /cco control center. Runs locally, no network calls.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-claude-context-optimizer",
      "name": "claude-context-optimizer",
      "description": "Cuts wasted context in Claude Code and shows what each session really costs. Model-aware for the Claude 5 lineup (Opus 5.5, Sonnet 5.5, Fable 5.1) with 1-hour-cache pricing and cache-break warnings; read dedup and file digests; auto .contex",
      "instructions": "Apply the \"claude-context-optimizer\" plugin skill (egorfedorov/claude-context-optimizer · Hooks, agent & skills): Cuts wasted context in Claude Code and shows what each session really costs. Model-aware for the Claude 5 lineup (Opus 5.5, Sonnet 5.5, Fable 5.1) with 1-hour-cache pricing and cache-break warnings; read dedup and file digests; auto .contextignore; a ru/en prompt coach; task state that survives /compact; and a one-screen /cco control center. Runs locally, no network calls.",
      "enabled": true
    }
  },
  {
    "key": "mp-activecampaign",
    "kind": "skill",
    "name": "ActiveCampaign",
    "vendor": "Connector & skills · harrisonjdahl3/agency-mcp-plugin",
    "description": "Marketing automation, CRM, and email marketing powered by ActiveCampaign. Manage contacts, campaigns, automations, deals, and get AI-powered marketing insights — all from Claude. Agents, commands, connector & skills activecampaign/activecampaign-plugin Agency MCP Community Run a marketing agency from Claude: client audits with one-step fixes, weekly change reviews, SEO audits, keyword research, on-page content, Google Ads and Meta Ads management, CRM follow-up and client reports — on the accounts you already manage, through the Agency MCP connector (Google Analytics, Search Console, Google Ads, Meta, WordPress, HighLevel). Every change is previewed and applied only when you confirm.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-activecampaign",
      "name": "ActiveCampaign",
      "description": "Marketing automation, CRM, and email marketing powered by ActiveCampaign. Manage contacts, campaigns, automations, deals, and get AI-powered marketing insights — all from Claude. Agents, commands, connector & skills activecampaign/activecam",
      "instructions": "Apply the \"ActiveCampaign\" plugin skill (harrisonjdahl3/agency-mcp-plugin · Connector & skills): Marketing automation, CRM, and email marketing powered by ActiveCampaign. Manage contacts, campaigns, automations, deals, and get AI-powered marketing insights — all from Claude. Agents, commands, connector & skills activecampaign/activecampaign-plugin Agency MCP Community Run a marketing agency from Claude: client audits with one-step fixes, weekly change reviews, SEO audits, keyword research, on-page content, Google Ads and Meta Ads management, CRM follow-up and client reports — on the accounts you already manage, through the Agency MCP connector (Google Analytics, Search Console, Google Ads, Meta, WordPress, HighLevel). Every change is previewed and applied only when you confirm.",
      "enabled": true
    }
  },
  {
    "key": "mp-lseg",
    "kind": "skill",
    "name": "LSEG",
    "vendor": "Commands, connector & skills · lseg-api-samples/lseg-claude-plugin",
    "description": "Price bonds, analyze yield curves, evaluate FX carry trades, value options, and build macro dashboards using LSEG financial data and analytics.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-lseg",
      "name": "LSEG",
      "description": "Price bonds, analyze yield curves, evaluate FX carry trades, value options, and build macro dashboards using LSEG financial data and analytics.",
      "instructions": "Apply the \"LSEG\" plugin skill (lseg-api-samples/lseg-claude-plugin · Commands, connector & skills): Price bonds, analyze yield curves, evaluate FX carry trades, value options, and build macro dashboards using LSEG financial data and analytics.",
      "enabled": true
    }
  },
  {
    "key": "mp-aws-data-analytics",
    "kind": "skill",
    "name": "aws-data-analytics",
    "vendor": "Local MCP servers & skills · aws/agent-toolkit-for-aws",
    "description": "Data lake, analytics, search, streaming, ETL, and orchestration workflows with S3 Tables, AWS Glue, Athena, Amazon Redshift, Amazon OpenSearch Service, Amazon MSK, Amazon Managed Service for Apache Flink, Amazon MWAA, Amazon SageMaker Catalog, and Amazon EMR. Covers managed Iceberg tables on S3 Tables, ingestion from JDBC databases (Oracle, SQL Server, PostgreSQL, MySQL, RDS), Amazon Redshift, Snowflake, BigQuery, and DynamoDB, AWS Glue Data Catalog inventory and asset discovery, federated",
    "brandId": "aws",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-aws-data-analytics",
      "name": "aws-data-analytics",
      "description": "Data lake, analytics, search, streaming, ETL, and orchestration workflows with S3 Tables, AWS Glue, Athena, Amazon Redshift, Amazon OpenSearch Service, Amazon MSK, Amazon Managed Service for Apache Flink, Amazon MWAA, Amazon SageMaker Catal",
      "instructions": "Apply the \"aws-data-analytics\" plugin skill (aws/agent-toolkit-for-aws · Local MCP servers & skills): Data lake, analytics, search, streaming, ETL, and orchestration workflows with S3 Tables, AWS Glue, Athena, Amazon Redshift, Amazon OpenSearch Service, Amazon MSK, Amazon Managed Service for Apache Flink, Amazon MWAA, Amazon SageMaker Catalog, and Amazon EMR. Covers managed Iceberg tables on S3 Tables, ingestion from JDBC databases (Oracle, SQL Server, PostgreSQL, MySQL, RDS), Amazon Redshift, Snowflake, BigQuery, and DynamoDB, AWS Glue Data Catalog inventory and asset discovery, federated",
      "enabled": true
    }
  },
  {
    "key": "mp-noibu",
    "kind": "skill",
    "name": "Noibu",
    "vendor": "Connector & skills · noibu/ai-plugin",
    "description": "Built for ecommerce, the Noibu plugin bridges the gap between customer experience and revenue by connecting Claude directly to your store's session, error, and conversion data through Noibu — and to the marketing, support, and commerce platforms that put insight into motion. Go beyond analysis: surface what's costing you revenue, take action across your stack, build workflows to automate work end-to-end.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-noibu",
      "name": "Noibu",
      "description": "Built for ecommerce, the Noibu plugin bridges the gap between customer experience and revenue by connecting Claude directly to your store's session, error, and conversion data through Noibu — and to the marketing, support, and commerce plat",
      "instructions": "Apply the \"Noibu\" plugin skill (noibu/ai-plugin · Connector & skills): Built for ecommerce, the Noibu plugin bridges the gap between customer experience and revenue by connecting Claude directly to your store's session, error, and conversion data through Noibu — and to the marketing, support, and commerce platforms that put insight into motion. Go beyond analysis: surface what's costing you revenue, take action across your stack, build workflows to automate work end-to-end.",
      "enabled": true
    }
  },
  {
    "key": "mp-mathbox",
    "kind": "skill",
    "name": "Mathbox",
    "vendor": "Community · Skills · nidrissi/mathbox",
    "description": "Sustained mathematical research with auditable claims, dependencies and reproducible experiments",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-mathbox",
      "name": "Mathbox",
      "description": "Sustained mathematical research with auditable claims, dependencies and reproducible experiments",
      "instructions": "Apply the \"Mathbox\" plugin skill (nidrissi/mathbox · Skills): Sustained mathematical research with auditable claims, dependencies and reproducible experiments",
      "enabled": true
    }
  },
  {
    "key": "mp-brand-md",
    "kind": "skill",
    "name": "brand-md",
    "vendor": "Community · Skill · caiopizzol/brand.md",
    "description": "Generate BRAND.md files, the open standard for brand identity. Research your market, interview the founder, and produce a brand's strategy, voice, visual primitives, and governance, then hand off to a DESIGN.md for the applied visual system.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-brand-md",
      "name": "brand-md",
      "description": "Generate BRAND.md files, the open standard for brand identity. Research your market, interview the founder, and produce a brand's strategy, voice, visual primitives, and governance, then hand off to a DESIGN.md for the applied visual system",
      "instructions": "Apply the \"brand-md\" plugin skill (caiopizzol/brand.md · Skill): Generate BRAND.md files, the open standard for brand identity. Research your market, interview the founder, and produce a brand's strategy, voice, visual primitives, and governance, then hand off to a DESIGN.md for the applied visual system.",
      "enabled": true
    }
  },
  {
    "key": "mp-auth0",
    "kind": "skill",
    "name": "Auth0",
    "vendor": "Skill · auth0/agent-skills",
    "description": "Essential Auth0 skills including quickstarts, migration from other providers, and Multi-Factor Authentication (MFA).",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-auth0",
      "name": "Auth0",
      "description": "Essential Auth0 skills including quickstarts, migration from other providers, and Multi-Factor Authentication (MFA).",
      "instructions": "Apply the \"Auth0\" plugin skill (auth0/agent-skills · Skill): Essential Auth0 skills including quickstarts, migration from other providers, and Multi-Factor Authentication (MFA).",
      "enabled": true
    }
  },
  {
    "key": "mp-mindmap-skills",
    "kind": "skill",
    "name": "mindmap-skills",
    "vendor": "Community · Skills · galiacheng/mindmap-skills",
    "description": "Generate an interactive Markmap mindmap from a file, a URL, pasted text, or a topic. Bilingual (English /mindmap + Chinese /mindmap-zh), with optional standalone-HTML rendering.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-mindmap-skills",
      "name": "mindmap-skills",
      "description": "Generate an interactive Markmap mindmap from a file, a URL, pasted text, or a topic. Bilingual (English /mindmap + Chinese /mindmap-zh), with optional standalone-HTML rendering.",
      "instructions": "Apply the \"mindmap-skills\" plugin skill (galiacheng/mindmap-skills · Skills): Generate an interactive Markmap mindmap from a file, a URL, pasted text, or a topic. Bilingual (English /mindmap + Chinese /mindmap-zh), with optional standalone-HTML rendering.",
      "enabled": true
    }
  },
  {
    "key": "mp-netsuite-suitecloud",
    "kind": "skill",
    "name": "NetSuite SuiteCloud",
    "vendor": "Skills · oracle/netsuite-suitecloud-sdk",
    "description": "Develop NetSuite SuiteCloud solutions with SuiteScript, SDF, and best practices.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-netsuite-suitecloud",
      "name": "NetSuite SuiteCloud",
      "description": "Develop NetSuite SuiteCloud solutions with SuiteScript, SDF, and best practices.",
      "instructions": "Apply the \"NetSuite SuiteCloud\" plugin skill (oracle/netsuite-suitecloud-sdk · Skills): Develop NetSuite SuiteCloud solutions with SuiteScript, SDF, and best practices.",
      "enabled": true
    }
  },
  {
    "key": "mp-intent",
    "kind": "skill",
    "name": "Intent",
    "vendor": "Community · Agents & skills · ghaida/intent",
    "description": "Design with Intent. A comprehensive UX and design strategy system — 17 specialized skills and 6 named agents covering strategy, research, experience design, quality assurance, accessibility, measurement, and engineering handoff.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-intent",
      "name": "Intent",
      "description": "Design with Intent. A comprehensive UX and design strategy system — 17 specialized skills and 6 named agents covering strategy, research, experience design, quality assurance, accessibility, measurement, and engineering handoff.",
      "instructions": "Apply the \"Intent\" plugin skill (ghaida/intent · Agents & skills): Design with Intent. A comprehensive UX and design strategy system — 17 specialized skills and 6 named agents covering strategy, research, experience design, quality assurance, accessibility, measurement, and engineering handoff.",
      "enabled": true
    }
  },
  {
    "key": "mp-bigquery",
    "kind": "skill",
    "name": "BigQuery",
    "vendor": "Connector & skills · gemini-cli-extensions/bigquery-data-analytics",
    "description": "Connect, query, and generate data insights for BigQuery datasets and data.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-bigquery",
      "name": "BigQuery",
      "description": "Connect, query, and generate data insights for BigQuery datasets and data.",
      "instructions": "Apply the \"BigQuery\" plugin skill (gemini-cli-extensions/bigquery-data-analytics · Connector & skills): Connect, query, and generate data insights for BigQuery datasets and data.",
      "enabled": true
    }
  },
  {
    "key": "mp-svg-new",
    "kind": "skill",
    "name": "SVG.new",
    "vendor": "Community · Connector & skills · svgnew/plugin",
    "description": "Convert images to SVG vectors, edit colors, simplify paths, remove backgrounds, and batch process — powered by svg.new",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-svg-new",
      "name": "SVG.new",
      "description": "Convert images to SVG vectors, edit colors, simplify paths, remove backgrounds, and batch process — powered by svg.new",
      "instructions": "Apply the \"SVG.new\" plugin skill (svgnew/plugin · Connector & skills): Convert images to SVG vectors, edit colors, simplify paths, remove backgrounds, and batch process — powered by svg.new",
      "enabled": true
    }
  },
  {
    "key": "mp-launchdarkly",
    "kind": "skill",
    "name": "LaunchDarkly",
    "vendor": "Connector & skills · launchdarkly/ai-tooling",
    "description": "LaunchDarkly agent skills and MCP servers for feature flag management, AgentControl, and metrics",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-launchdarkly",
      "name": "LaunchDarkly",
      "description": "LaunchDarkly agent skills and MCP servers for feature flag management, AgentControl, and metrics",
      "instructions": "Apply the \"LaunchDarkly\" plugin skill (launchdarkly/ai-tooling · Connector & skills): LaunchDarkly agent skills and MCP servers for feature flag management, AgentControl, and metrics",
      "enabled": true
    }
  },
  {
    "key": "mp-lean-pm-skills",
    "kind": "skill",
    "name": "lean-pm-skills",
    "vendor": "Community · Skills · mrthames/lean-pm-skills",
    "description": "Lean, AI-native product management skills for Claude Code — compress the mechanical PM work into hours and days so you focus on decisions, relationships, and problems worth solving.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-lean-pm-skills",
      "name": "lean-pm-skills",
      "description": "Lean, AI-native product management skills for Claude Code — compress the mechanical PM work into hours and days so you focus on decisions, relationships, and problems worth solving.",
      "instructions": "Apply the \"lean-pm-skills\" plugin skill (mrthames/lean-pm-skills · Skills): Lean, AI-native product management skills for Claude Code — compress the mechanical PM work into hours and days so you focus on decisions, relationships, and problems worth solving.",
      "enabled": true
    }
  },
  {
    "key": "mp-online-writing",
    "kind": "skill",
    "name": "Online Writing",
    "vendor": "Community · Skills · donheidi/online-writing-skills",
    "description": "A suite of skills for online writing based on 'The Art and Business of Online Writing.' Covers the full pipeline: discovering your writing purpose, content buckets, and voice tonality (English) or stil (German), ideating and exploring post topics, structuring short-form posts (800–1,200 words) and long-form drafts (2,500–3,000 words) in English or German, improving existing drafts, running structural diagnostics, rating content quality (VPM, dimensions, goals), distilling long-form into platform",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-online-writing",
      "name": "Online Writing",
      "description": "A suite of skills for online writing based on 'The Art and Business of Online Writing.' Covers the full pipeline: discovering your writing purpose, content buckets, and voice tonality (English) or stil (German), ideating and exploring post ",
      "instructions": "Apply the \"Online Writing\" plugin skill (donheidi/online-writing-skills · Skills): A suite of skills for online writing based on 'The Art and Business of Online Writing.' Covers the full pipeline: discovering your writing purpose, content buckets, and voice tonality (English) or stil (German), ideating and exploring post topics, structuring short-form posts (800–1,200 words) and long-form drafts (2,500–3,000 words) in English or German, improving existing drafts, running structural diagnostics, rating content quality (VPM, dimensions, goals), distilling long-form into platform",
      "enabled": true
    }
  },
  {
    "key": "mp-lucid",
    "kind": "skill",
    "name": "Lucid",
    "vendor": "New · Connector & skills · By Lucid Software",
    "description": "Create Lucidchart diagrams, find Lucid documents, and eliminate context switching.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-lucid",
      "name": "Lucid",
      "description": "Create Lucidchart diagrams, find Lucid documents, and eliminate context switching.",
      "instructions": "Apply the \"Lucid\" plugin skill (By Lucid Software · Connector & skills): Create Lucidchart diagrams, find Lucid documents, and eliminate context switching.",
      "enabled": true
    }
  },
  {
    "key": "mp-fonthound",
    "kind": "skill",
    "name": "FontHound",
    "vendor": "Community · Local MCP server & skill · fonthound/fonthound-ai",
    "description": "Pick the fonts by eye in FontHound (Windows app, free trial) whenever Claude makes something with text: videos, images, thumbnails, posters, slides. Claude then uses exactly those fonts and that look, in Remotion, HyperFrames, HTML, ffmpeg, Pillow and more. Local only.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-fonthound",
      "name": "FontHound",
      "description": "Pick the fonts by eye in FontHound (Windows app, free trial) whenever Claude makes something with text: videos, images, thumbnails, posters, slides. Claude then uses exactly those fonts and that look, in Remotion, HyperFrames, HTML, ffmpeg,",
      "instructions": "Apply the \"FontHound\" plugin skill (fonthound/fonthound-ai · Local MCP server & skill): Pick the fonts by eye in FontHound (Windows app, free trial) whenever Claude makes something with text: videos, images, thumbnails, posters, slides. Claude then uses exactly those fonts and that look, in Remotion, HyperFrames, HTML, ffmpeg, Pillow and more. Local only.",
      "enabled": true
    }
  },
  {
    "key": "mp-java-backend-skills",
    "kind": "skill",
    "name": "Java Backend Skills",
    "vendor": "Community · Skills · dankosik/java-backend-skills",
    "description": "Independent skills for idiomatic Java and Spring backend development.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-java-backend-skills",
      "name": "Java Backend Skills",
      "description": "Independent skills for idiomatic Java and Spring backend development.",
      "instructions": "Apply the \"Java Backend Skills\" plugin skill (dankosik/java-backend-skills · Skills): Independent skills for idiomatic Java and Spring backend development.",
      "enabled": true
    }
  },
  {
    "key": "mp-agentvfx",
    "kind": "skill",
    "name": "agentvfx",
    "vendor": "Community · Skill · wjgoarxiv/agentvfx-plugin",
    "description": "Agent-directed, music-reactive VFX clips: the agent writes an FX score, the agentvfx engine (from npm) renders WebGL2 templates with optional Blender plates, audits every frame for flashes, and exports silent loops or live web effects.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-agentvfx",
      "name": "agentvfx",
      "description": "Agent-directed, music-reactive VFX clips: the agent writes an FX score, the agentvfx engine (from npm) renders WebGL2 templates with optional Blender plates, audits every frame for flashes, and exports silent loops or live web effects.",
      "instructions": "Apply the \"agentvfx\" plugin skill (wjgoarxiv/agentvfx-plugin · Skill): Agent-directed, music-reactive VFX clips: the agent writes an FX score, the agentvfx engine (from npm) renders WebGL2 templates with optional Blender plates, audits every frame for flashes, and exports silent loops or live web effects.",
      "enabled": true
    }
  },
  {
    "key": "mp-virlo",
    "kind": "skill",
    "name": "Virlo",
    "vendor": "Community · Commands, connector & skills · virlo-ai/virlo-claude-plugin",
    "description": "Short-form social intelligence: TikTok, YouTube Shorts, and Instagram Reels trend discovery, viral video analysis, creator lookups, trending sounds and hashtags, and niche research agents, through Virlo's hosted MCP server.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-virlo",
      "name": "Virlo",
      "description": "Short-form social intelligence: TikTok, YouTube Shorts, and Instagram Reels trend discovery, viral video analysis, creator lookups, trending sounds and hashtags, and niche research agents, through Virlo's hosted MCP server.",
      "instructions": "Apply the \"Virlo\" plugin skill (virlo-ai/virlo-claude-plugin · Commands, connector & skills): Short-form social intelligence: TikTok, YouTube Shorts, and Instagram Reels trend discovery, viral video analysis, creator lookups, trending sounds and hashtags, and niche research agents, through Virlo's hosted MCP server.",
      "enabled": true
    }
  },
  {
    "key": "mp-render-visual-skill",
    "kind": "skill",
    "name": "render-visual-skill",
    "vendor": "Community · Skill · imshaikot/render-visual-skill",
    "description": "Architecture diagrams, presentation slides, social cards, code snippets and device mockups — authored as HTML/SVG and rendered to crisp PNGs by a local headless Chromium. Includes a 55-part element library (device frames, infrastructure shapes, schematic chart and BI parts, 29 glyphs), places your own screenshots and photos into frames or cropped to a shape, animates sequence diagrams into looping GIFs, and restyles everything through eight swappable themes. Zero npm dependencies.",
    "brandId": "render",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-render-visual-skill",
      "name": "render-visual-skill",
      "description": "Architecture diagrams, presentation slides, social cards, code snippets and device mockups — authored as HTML/SVG and rendered to crisp PNGs by a local headless Chromium. Includes a 55-part element library (device frames, infrastructure sha",
      "instructions": "Apply the \"render-visual-skill\" plugin skill (imshaikot/render-visual-skill · Skill): Architecture diagrams, presentation slides, social cards, code snippets and device mockups — authored as HTML/SVG and rendered to crisp PNGs by a local headless Chromium. Includes a 55-part element library (device frames, infrastructure shapes, schematic chart and BI parts, 29 glyphs), places your own screenshots and photos into frames or cropped to a shape, animates sequence diagrams into looping GIFs, and restyles everything through eight swappable themes. Zero npm dependencies.",
      "enabled": true
    }
  },
  {
    "key": "mp-se-ranking",
    "kind": "skill",
    "name": "SE Ranking",
    "vendor": "Community · Connectors & skills · seranking/seo-skills",
    "description": "Claude SEO Skills for the SE Ranking MCP server. Turns raw API data into finished deliverables across keyword research, content briefing, page intelligence, technical and content audits, structured data, drift monitoring, SXO diagnostics, competitive analysis, paid search, AI-search optimization, sitemap analysis, subdomain mapping, content opportunity mining, strategic roadmap planning, Google APIs (GSC, PSI, CrUX, Indexing, GA4, YouTube, NLP), and SE Ranking API integration recipes (Data API +",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-se-ranking",
      "name": "SE Ranking",
      "description": "Claude SEO Skills for the SE Ranking MCP server. Turns raw API data into finished deliverables across keyword research, content briefing, page intelligence, technical and content audits, structured data, drift monitoring, SXO diagnostics, c",
      "instructions": "Apply the \"SE Ranking\" plugin skill (seranking/seo-skills · Connectors & skills): Claude SEO Skills for the SE Ranking MCP server. Turns raw API data into finished deliverables across keyword research, content briefing, page intelligence, technical and content audits, structured data, drift monitoring, SXO diagnostics, competitive analysis, paid search, AI-search optimization, sitemap analysis, subdomain mapping, content opportunity mining, strategic roadmap planning, Google APIs (GSC, PSI, CrUX, Indexing, GA4, YouTube, NLP), and SE Ranking API integration recipes (Data API +",
      "enabled": true
    }
  },
  {
    "key": "mp-android-emulator-qa-plugin",
    "kind": "skill",
    "name": "Android Emulator QA Plugin",
    "vendor": "Community · Skills · ceabarr/claude-android-plugin",
    "description": "Android emulator QA tools for launching apps, inspecting UI, capturing screenshots, and collecting logs in Claude Code",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-android-emulator-qa-plugin",
      "name": "Android Emulator QA Plugin",
      "description": "Android emulator QA tools for launching apps, inspecting UI, capturing screenshots, and collecting logs in Claude Code",
      "instructions": "Apply the \"Android Emulator QA Plugin\" plugin skill (ceabarr/claude-android-plugin · Skills): Android emulator QA tools for launching apps, inspecting UI, capturing screenshots, and collecting logs in Claude Code",
      "enabled": true
    }
  },
  {
    "key": "mp-deepl",
    "kind": "skill",
    "name": "DeepL",
    "vendor": "Community · Connector & skills · deepl/claude-plugin",
    "description": "Translate, rephrase, and correct text with DeepL",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-deepl",
      "name": "DeepL",
      "description": "Translate, rephrase, and correct text with DeepL",
      "instructions": "Apply the \"DeepL\" plugin skill (deepl/claude-plugin · Connector & skills): Translate, rephrase, and correct text with DeepL",
      "enabled": true
    }
  },
  {
    "key": "mp-ruflo-ai-team",
    "kind": "skill",
    "name": "Ruflo Ai Team",
    "vendor": "Community · Connector & skills · viralswipefile/viralswipefile-plugin",
    "description": "Give Claude a tenant-isolated AI team that divides work, coordinates progress, recalls approved context, and returns evidence-backed results. Agents, commands, connector & skills ruvnet/ruflo naksha-studio Community A virtual design team for Claude Code, Cursor, Windsurf, Gemini CLI, and Copilot — powered by Naksha. Assembles specialist roles — UI designer, UX researcher, content designer, Figma expert, data viz, email, social, motion, presentation, brand strategy, illustration, video, conversational, spatial, compliance, and more — for any design task. 26 roles, 63 commands, 15,000+ lines of expert design knowledge. Your agency's design brain, inside your terminal. Hooks, agents, commands & skill adityaraj0421/naksha-studio Viral Swipe File Community Know what to post next on TikTok and Instagram Reels. Your AI agent searches Viral Swipe File, a curated library of viral videos filed by niche and format, and writes hooks and content ideas from real posts instead of a blank prompt. Each video comes with its hook, views and viral factor (its views against the account's usual), and a link to watch it.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ruflo-ai-team",
      "name": "Ruflo Ai Team",
      "description": "Give Claude a tenant-isolated AI team that divides work, coordinates progress, recalls approved context, and returns evidence-backed results. Agents, commands, connector & skills ruvnet/ruflo naksha-studio Community A virtual design team fo",
      "instructions": "Apply the \"Ruflo Ai Team\" plugin skill (viralswipefile/viralswipefile-plugin · Connector & skills): Give Claude a tenant-isolated AI team that divides work, coordinates progress, recalls approved context, and returns evidence-backed results. Agents, commands, connector & skills ruvnet/ruflo naksha-studio Community A virtual design team for Claude Code, Cursor, Windsurf, Gemini CLI, and Copilot — powered by Naksha. Assembles specialist roles — UI designer, UX researcher, content designer, Figma expert, data viz, email, social, motion, presentation, brand strategy, illustration, video, conversational, spatial, compliance, and more — for any design task. 26 roles, 63 commands, 15,000+ lines of expert design knowledge. Your agency's design brain, inside your terminal. Hooks, agents, commands & skill adityaraj0421/naksha-studio Viral Swipe File Community Know what to post next on TikTok and Instagram Reels. Your AI agent searches Viral Swipe File, a curated library of viral videos filed by niche and format, and writes hooks and content ideas from real posts instead of a blank prompt. Each video comes with its hook, views and viral factor (its views against the account's usual), and a link to watch it.",
      "enabled": true
    }
  },
  {
    "key": "mp-concise-intuitive-answers",
    "kind": "skill",
    "name": "Concise Intuitive Answers",
    "vendor": "Community · Skill · yavuzenharyazici-maker/concise-intuitive-answers-skill",
    "description": "Concise, filler-free answers with intuition per step, answer format chosen by question type, and a brief mode.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-concise-intuitive-answers",
      "name": "Concise Intuitive Answers",
      "description": "Concise, filler-free answers with intuition per step, answer format chosen by question type, and a brief mode.",
      "instructions": "Apply the \"Concise Intuitive Answers\" plugin skill (yavuzenharyazici-maker/concise-intuitive-answers-skill · Skill): Concise, filler-free answers with intuition per step, answer format chosen by question type, and a brief mode.",
      "enabled": true
    }
  },
  {
    "key": "mp-elastic",
    "kind": "skill",
    "name": "Elastic",
    "vendor": "Connector & skills · elastic/claude-plugin",
    "description": "Elastic plugin for Claude - skills for building with the Elastic stack.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-elastic",
      "name": "Elastic",
      "description": "Elastic plugin for Claude - skills for building with the Elastic stack.",
      "instructions": "Apply the \"Elastic\" plugin skill (elastic/claude-plugin · Connector & skills): Elastic plugin for Claude - skills for building with the Elastic stack.",
      "enabled": true
    }
  },
  {
    "key": "mp-agent-memory",
    "kind": "skill",
    "name": "agent-memory",
    "vendor": "Community · Hooks, local MCP server & skill · keshab0310/agent-memory",
    "description": "Save 60-90% on LLM token costs with intelligent memory compression for multi-agent systems",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-agent-memory",
      "name": "agent-memory",
      "description": "Save 60-90% on LLM token costs with intelligent memory compression for multi-agent systems",
      "instructions": "Apply the \"agent-memory\" plugin skill (keshab0310/agent-memory · Hooks, local MCP server & skill): Save 60-90% on LLM token costs with intelligent memory compression for multi-agent systems",
      "enabled": true
    }
  },
  {
    "key": "mp-greenhouse",
    "kind": "skill",
    "name": "Greenhouse",
    "vendor": "Connector & skills · By Greenhouse Software, Inc.",
    "description": "Beta Recruiter workflows on your Greenhouse data: a daily brief, the week's interviews, candidate status, debriefs with confirm-first notes and stage moves, pipeline and source reviews, draft scorecards from your own notes and an access check, most shown as a page, plus Greenhouse's style on other visuals. Reads respect your Greenhouse permissions; skills preview each write or nudge and wait for your yes, and send nudges only through your own chat or email tool. Greenhouse MCP is in open beta.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-greenhouse",
      "name": "Greenhouse",
      "description": "Beta Recruiter workflows on your Greenhouse data: a daily brief, the week's interviews, candidate status, debriefs with confirm-first notes and stage moves, pipeline and source reviews, draft scorecards from your own notes and an access che",
      "instructions": "Apply the \"Greenhouse\" plugin skill (By Greenhouse Software, Inc. · Connector & skills): Beta Recruiter workflows on your Greenhouse data: a daily brief, the week's interviews, candidate status, debriefs with confirm-first notes and stage moves, pipeline and source reviews, draft scorecards from your own notes and an access check, most shown as a page, plus Greenhouse's style on other visuals. Reads respect your Greenhouse permissions; skills preview each write or nudge and wait for your yes, and send nudges only through your own chat or email tool. Greenhouse MCP is in open beta.",
      "enabled": true
    }
  },
  {
    "key": "mp-freee",
    "kind": "skill",
    "name": "freee",
    "vendor": "Connector & skill · freee/freee-mcp",
    "description": "Official freee plugin to work with freee Accounting, HR, Invoice and other freee products through the freee Remote MCP server, with API references and task recipes. freee API を MCP 経由で操作するためのスキル。詳細なAPIリファレンスと freee-mcp を使用した API 呼び出しガイドを提供。",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-freee",
      "name": "freee",
      "description": "Official freee plugin to work with freee Accounting, HR, Invoice and other freee products through the freee Remote MCP server, with API references and task recipes. freee API を MCP 経由で操作するためのスキル。詳細なAPIリファレンスと freee-mcp を使用した API 呼び出しガイドを提供。",
      "instructions": "Apply the \"freee\" plugin skill (freee/freee-mcp · Connector & skill): Official freee plugin to work with freee Accounting, HR, Invoice and other freee products through the freee Remote MCP server, with API references and task recipes. freee API を MCP 経由で操作するためのスキル。詳細なAPIリファレンスと freee-mcp を使用した API 呼び出しガイドを提供。",
      "enabled": true
    }
  },
  {
    "key": "mp-cutpro",
    "kind": "skill",
    "name": "CutPro",
    "vendor": "Community · Connector & skill · getcutpro/mcp",
    "description": "Turn long videos and live streams into short clips with AI, then render them and post to TikTok, Instagram and YouTube. Also transcribes audio and video.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cutpro",
      "name": "CutPro",
      "description": "Turn long videos and live streams into short clips with AI, then render them and post to TikTok, Instagram and YouTube. Also transcribes audio and video.",
      "instructions": "Apply the \"CutPro\" plugin skill (getcutpro/mcp · Connector & skill): Turn long videos and live streams into short clips with AI, then render them and post to TikTok, Instagram and YouTube. Also transcribes audio and video.",
      "enabled": true
    }
  },
  {
    "key": "mp-skill-doctor",
    "kind": "skill",
    "name": "skill-doctor",
    "vendor": "Community · Skills · amaljithkuttamath/skill-doctor",
    "description": "Audits, diagnoses, and upgrades your Claude Code skills and agents",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-skill-doctor",
      "name": "skill-doctor",
      "description": "Audits, diagnoses, and upgrades your Claude Code skills and agents",
      "instructions": "Apply the \"skill-doctor\" plugin skill (amaljithkuttamath/skill-doctor · Skills): Audits, diagnoses, and upgrades your Claude Code skills and agents",
      "enabled": true
    }
  },
  {
    "key": "mp-justtranscribe",
    "kind": "skill",
    "name": "Justtranscribe",
    "vendor": "Community · Connector & skill · bramontiventures/justtranscribe-claude-plugin",
    "description": "Transcribe public videos and audio (YouTube, TikTok, Instagram, Facebook, Pinterest, Google Drive) into accurate, timestamped text, then summarize, translate or export SRT/VTT subtitles without leaving Claude Code.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-justtranscribe",
      "name": "Justtranscribe",
      "description": "Transcribe public videos and audio (YouTube, TikTok, Instagram, Facebook, Pinterest, Google Drive) into accurate, timestamped text, then summarize, translate or export SRT/VTT subtitles without leaving Claude Code.",
      "instructions": "Apply the \"Justtranscribe\" plugin skill (bramontiventures/justtranscribe-claude-plugin · Connector & skill): Transcribe public videos and audio (YouTube, TikTok, Instagram, Facebook, Pinterest, Google Drive) into accurate, timestamped text, then summarize, translate or export SRT/VTT subtitles without leaving Claude Code.",
      "enabled": true
    }
  },
  {
    "key": "mp-jfrog",
    "kind": "skill",
    "name": "JFrog",
    "vendor": "Hooks, connector & skills · jfrog/claude-plugin",
    "description": "Official JFrog plugin. Connect Claude Code to JFrog to manage, secure, and govern your software supply chain. Give agents the context to build secure, compliant software.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-jfrog",
      "name": "JFrog",
      "description": "Official JFrog plugin. Connect Claude Code to JFrog to manage, secure, and govern your software supply chain. Give agents the context to build secure, compliant software.",
      "instructions": "Apply the \"JFrog\" plugin skill (jfrog/claude-plugin · Hooks, connector & skills): Official JFrog plugin. Connect Claude Code to JFrog to manage, secure, and govern your software supply chain. Give agents the context to build secure, compliant software.",
      "enabled": true
    }
  },
  {
    "key": "mp-solofounder",
    "kind": "skill",
    "name": "solofounder",
    "vendor": "Community · Hook & skills · solofounder-ai/solofounder",
    "description": "AI virtual team for solopreneurs — dynamically generates flows, specialist roles, and stages for any business request",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-solofounder",
      "name": "solofounder",
      "description": "AI virtual team for solopreneurs — dynamically generates flows, specialist roles, and stages for any business request",
      "instructions": "Apply the \"solofounder\" plugin skill (solofounder-ai/solofounder · Hook & skills): AI virtual team for solopreneurs — dynamically generates flows, specialist roles, and stages for any business request",
      "enabled": true
    }
  },
  {
    "key": "mp-mobile-release-check-play-and-app-store-readiness",
    "kind": "skill",
    "name": "Mobile Release Check: Play and App Store Readiness",
    "vendor": "Community · Commands & skill · petrovicistefan/claude-code-plugins",
    "description": "Check React Native, Flutter, Android and iOS projects before release: target SDK, debug signing, cleartext traffic, missing permission texts, hardcoded keys and version numbers.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-mobile-release-check-play-and-app-store-readiness",
      "name": "Mobile Release Check: Play and App Store Readiness",
      "description": "Check React Native, Flutter, Android and iOS projects before release: target SDK, debug signing, cleartext traffic, missing permission texts, hardcoded keys and version numbers.",
      "instructions": "Apply the \"Mobile Release Check: Play and App Store Readiness\" plugin skill (petrovicistefan/claude-code-plugins · Commands & skill): Check React Native, Flutter, Android and iOS projects before release: target SDK, debug signing, cleartext traffic, missing permission texts, hardcoded keys and version numbers.",
      "enabled": true
    }
  },
  {
    "key": "mp-napkin-math",
    "kind": "skill",
    "name": "Napkin Math",
    "vendor": "Community · Skills · ajribeiro/napkin-math",
    "description": "Back-of-the-envelope estimates with stated assumptions and honest ranges, plus a sanity check for numbers other people quote at you.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-napkin-math",
      "name": "Napkin Math",
      "description": "Back-of-the-envelope estimates with stated assumptions and honest ranges, plus a sanity check for numbers other people quote at you.",
      "instructions": "Apply the \"Napkin Math\" plugin skill (ajribeiro/napkin-math · Skills): Back-of-the-envelope estimates with stated assumptions and honest ranges, plus a sanity check for numbers other people quote at you.",
      "enabled": true
    }
  },
  {
    "key": "mp-studypath",
    "kind": "skill",
    "name": "StudyPath",
    "vendor": "Community · Commands, connectors & skills · anton2yakovlev/studypath",
    "description": "Turn any topic into a time-boxed learning path from real lessons: searches Coursera, Udemy Business and O'Reilly through their connectors, vets each source, adds practice and checkpoints, then (on request) creates flashcards in Kuliko, schedules sessions in Google Calendar and exports the plan to Notion.",
    "brandId": "notion",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-studypath",
      "name": "StudyPath",
      "description": "Turn any topic into a time-boxed learning path from real lessons: searches Coursera, Udemy Business and O'Reilly through their connectors, vets each source, adds practice and checkpoints, then (on request) creates flashcards in Kuliko, sche",
      "instructions": "Apply the \"StudyPath\" plugin skill (anton2yakovlev/studypath · Commands, connectors & skills): Turn any topic into a time-boxed learning path from real lessons: searches Coursera, Udemy Business and O'Reilly through their connectors, vets each source, adds practice and checkpoints, then (on request) creates flashcards in Kuliko, schedules sessions in Google Calendar and exports the plan to Notion.",
      "enabled": true
    }
  },
  {
    "key": "mp-me-write-like-me",
    "kind": "skill",
    "name": "me — write like me",
    "vendor": "Community · Skill · ddutchie/write-like-me",
    "description": "Teaches your agent to write in your voice. /me init builds a style profile from your own writing; /me applies it to emails, Slack, PRs and posts.",
    "brandId": "slack",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-me-write-like-me",
      "name": "me — write like me",
      "description": "Teaches your agent to write in your voice. /me init builds a style profile from your own writing; /me applies it to emails, Slack, PRs and posts.",
      "instructions": "Apply the \"me — write like me\" plugin skill (ddutchie/write-like-me · Skill): Teaches your agent to write in your voice. /me init builds a style profile from your own writing; /me applies it to emails, Slack, PRs and posts.",
      "enabled": true
    }
  },
  {
    "key": "mp-equibles",
    "kind": "skill",
    "name": "Equibles",
    "vendor": "New · Connector & skill · By Equibles, Lda",
    "description": "Stock research on live market data: prices, options, financials, filings with line citations, earnings calls, 13F and insider ownership, screens and valuations, every figure dated and sourced.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-equibles",
      "name": "Equibles",
      "description": "Stock research on live market data: prices, options, financials, filings with line citations, earnings calls, 13F and insider ownership, screens and valuations, every figure dated and sourced.",
      "instructions": "Apply the \"Equibles\" plugin skill (By Equibles, Lda · Connector & skill): Stock research on live market data: prices, options, financials, filings with line citations, earnings calls, 13F and insider ownership, screens and valuations, every figure dated and sourced.",
      "enabled": true
    }
  },
  {
    "key": "mp-wikipedia",
    "kind": "skill",
    "name": "wikipedia",
    "vendor": "Community · Skill · andyrosa/claude-code-wikipedia-plugin",
    "description": "Fetch Wikipedia articles and data. WebFetch returns 403 on all Wikipedia URLs due to Python user-agent blocking — this plugin provides the curl workaround.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-wikipedia",
      "name": "wikipedia",
      "description": "Fetch Wikipedia articles and data. WebFetch returns 403 on all Wikipedia URLs due to Python user-agent blocking — this plugin provides the curl workaround.",
      "instructions": "Apply the \"wikipedia\" plugin skill (andyrosa/claude-code-wikipedia-plugin · Skill): Fetch Wikipedia articles and data. WebFetch returns 403 on all Wikipedia URLs due to Python user-agent blocking — this plugin provides the curl workaround.",
      "enabled": true
    }
  },
  {
    "key": "mp-perception-first-design",
    "kind": "skill",
    "name": "perception-first-design",
    "vendor": "Community · Commands & skill · skovalik/perception-first-design",
    "description": "Perception-First Design (PFD) — psychology-backed design framework. 5-layer dependency stack derives requirements from cognitive constraints before proposing solutions. Auto-activates on design, marketing, copywriting, and communication tasks.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-perception-first-design",
      "name": "perception-first-design",
      "description": "Perception-First Design (PFD) — psychology-backed design framework. 5-layer dependency stack derives requirements from cognitive constraints before proposing solutions. Auto-activates on design, marketing, copywriting, and communication tas",
      "instructions": "Apply the \"perception-first-design\" plugin skill (skovalik/perception-first-design · Commands & skill): Perception-First Design (PFD) — psychology-backed design framework. 5-layer dependency stack derives requirements from cognitive constraints before proposing solutions. Auto-activates on design, marketing, copywriting, and communication tasks.",
      "enabled": true
    }
  },
  {
    "key": "mp-venture-capital-intelligence",
    "kind": "skill",
    "name": "venture-capital-intelligence",
    "vendor": "Community · Skills · isanthoshgandhi/venture-capital-intelligence",
    "description": "9 skills for venture capital intelligence. 3 run on pure Claude reasoning. 6 run Claude + Python for deterministic outputs — screening startups, modeling financials, sizing markets, computing cap table waterfalls, scanning deal signals, and generating LP fund reports. Built from the best open-source VC tools.",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-venture-capital-intelligence",
      "name": "venture-capital-intelligence",
      "description": "9 skills for venture capital intelligence. 3 run on pure Claude reasoning. 6 run Claude + Python for deterministic outputs — screening startups, modeling financials, sizing markets, computing cap table waterfalls, scanning deal signals, and",
      "instructions": "Apply the \"venture-capital-intelligence\" plugin skill (isanthoshgandhi/venture-capital-intelligence · Skills): 9 skills for venture capital intelligence. 3 run on pure Claude reasoning. 6 run Claude + Python for deterministic outputs — screening startups, modeling financials, sizing markets, computing cap table waterfalls, scanning deal signals, and generating LP fund reports. Built from the best open-source VC tools.",
      "enabled": true
    }
  },
  {
    "key": "mp-8b-ai-website-builder",
    "kind": "skill",
    "name": "8B AI Website Builder",
    "vendor": "Community · Connector & skill · 8bsite/8b-ai-website-builder",
    "description": "Create animated websites and landing pages right in the Claude chat. Describe it, see it live, change it in plain words, download the HTML. No sign-up, no API key.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-8b-ai-website-builder",
      "name": "8B AI Website Builder",
      "description": "Create animated websites and landing pages right in the Claude chat. Describe it, see it live, change it in plain words, download the HTML. No sign-up, no API key.",
      "instructions": "Apply the \"8B AI Website Builder\" plugin skill (8bsite/8b-ai-website-builder · Connector & skill): Create animated websites and landing pages right in the Claude chat. Describe it, see it live, change it in plain words, download the HTML. No sign-up, no API key.",
      "enabled": true
    }
  },
  {
    "key": "mp-coding-skills",
    "kind": "skill",
    "name": "coding-skills",
    "vendor": "Community · Command & skills · auralshin/coding-skills",
    "description": "Engineering skills for the bugs that pass code review and fail in production: write skew, coordinated omission, retry storms, index locality.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-coding-skills",
      "name": "coding-skills",
      "description": "Engineering skills for the bugs that pass code review and fail in production: write skew, coordinated omission, retry storms, index locality.",
      "instructions": "Apply the \"coding-skills\" plugin skill (auralshin/coding-skills · Command & skills): Engineering skills for the bugs that pass code review and fail in production: write skew, coordinated omission, retry storms, index locality.",
      "enabled": true
    }
  },
  {
    "key": "mp-shepherd",
    "kind": "skill",
    "name": "Shepherd",
    "vendor": "Community · Agents & skill · omkar273/shepherd",
    "description": "Makes your coding agent write the smallest change that works, and stops it from deleting the checks that matter.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-shepherd",
      "name": "Shepherd",
      "description": "Makes your coding agent write the smallest change that works, and stops it from deleting the checks that matter.",
      "instructions": "Apply the \"Shepherd\" plugin skill (omkar273/shepherd · Agents & skill): Makes your coding agent write the smallest change that works, and stops it from deleting the checks that matter.",
      "enabled": true
    }
  },
  {
    "key": "mp-n8n-knowledge-base",
    "kind": "skill",
    "name": "n8n Knowledge Base",
    "vendor": "Community · Hooks & skill · dbenn8/n8n-knowledge",
    "description": "Auto-recalls n8n documentation and community knowledge when working on n8n projects. Powered by a Hindsight graph memory database with 315+ pages of official n8n docs.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-n8n-knowledge-base",
      "name": "n8n Knowledge Base",
      "description": "Auto-recalls n8n documentation and community knowledge when working on n8n projects. Powered by a Hindsight graph memory database with 315+ pages of official n8n docs.",
      "instructions": "Apply the \"n8n Knowledge Base\" plugin skill (dbenn8/n8n-knowledge · Hooks & skill): Auto-recalls n8n documentation and community knowledge when working on n8n projects. Powered by a Hindsight graph memory database with 315+ pages of official n8n docs.",
      "enabled": true
    }
  },
  {
    "key": "mp-proofread",
    "kind": "skill",
    "name": "Proofread",
    "vendor": "Community · Skill · kikearciniegas/proofread",
    "description": "Conservative proofreading and translation review that preserve meaning, voice, and protected content.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-proofread",
      "name": "Proofread",
      "description": "Conservative proofreading and translation review that preserve meaning, voice, and protected content.",
      "instructions": "Apply the \"Proofread\" plugin skill (kikearciniegas/proofread · Skill): Conservative proofreading and translation review that preserve meaning, voice, and protected content.",
      "enabled": true
    }
  },
  {
    "key": "mp-analytics-office",
    "kind": "skill",
    "name": "analytics-office",
    "vendor": "Community · Skills · debabsah/analytics-office",
    "description": "A discipline harness for AI-assisted analytics, a bench of skills that grows by accretion — each read-only, all writing to one living knowledge base you (or the next agent) resume from. Skills:'groundwork' (orient on an inherited estate and build a living knowledge base), 'requirements-interrogator' (drive a solution-shaped request to the real decision before building), 'kpi-contract' (pin a metric's exact definition and lock it as a versioned contract), 'defend-my-number' (rehearse defending a",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-analytics-office",
      "name": "analytics-office",
      "description": "A discipline harness for AI-assisted analytics, a bench of skills that grows by accretion — each read-only, all writing to one living knowledge base you (or the next agent) resume from. Skills:'groundwork' (orient on an inherited estate and",
      "instructions": "Apply the \"analytics-office\" plugin skill (debabsah/analytics-office · Skills): A discipline harness for AI-assisted analytics, a bench of skills that grows by accretion — each read-only, all writing to one living knowledge base you (or the next agent) resume from. Skills:'groundwork' (orient on an inherited estate and build a living knowledge base), 'requirements-interrogator' (drive a solution-shaped request to the real decision before building), 'kpi-contract' (pin a metric's exact definition and lock it as a versioned contract), 'defend-my-number' (rehearse defending a",
      "enabled": true
    }
  },
  {
    "key": "mp-16minds",
    "kind": "skill",
    "name": "16minds",
    "vendor": "Community · Agents, commands & skills · yukurash/16minds-plugin",
    "description": "Summon 16 personality-type agents to debate, decide, vote, write, or question — for any topic, review, or stress-test",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-16minds",
      "name": "16minds",
      "description": "Summon 16 personality-type agents to debate, decide, vote, write, or question — for any topic, review, or stress-test",
      "instructions": "Apply the \"16minds\" plugin skill (yukurash/16minds-plugin · Agents, commands & skills): Summon 16 personality-type agents to debate, decide, vote, write, or question — for any topic, review, or stress-test",
      "enabled": true
    }
  },
  {
    "key": "mp-sonar-aso",
    "kind": "skill",
    "name": "Sonar ASO",
    "vendor": "Community · Connector & skills · trysonar/skills",
    "description": "App Store Optimization for the App Store and Google Play: keyword research, metadata optimization, competitor analysis, ASO audits, review mining, revenue estimates, top charts, rank tracking, and Screenshot Studio. Ten workflow skills on top of Sonar's hosted MCP server, which works without an account on its free tier.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-sonar-aso",
      "name": "Sonar ASO",
      "description": "App Store Optimization for the App Store and Google Play: keyword research, metadata optimization, competitor analysis, ASO audits, review mining, revenue estimates, top charts, rank tracking, and Screenshot Studio. Ten workflow skills on t",
      "instructions": "Apply the \"Sonar ASO\" plugin skill (trysonar/skills · Connector & skills): App Store Optimization for the App Store and Google Play: keyword research, metadata optimization, competitor analysis, ASO audits, review mining, revenue estimates, top charts, rank tracking, and Screenshot Studio. Ten workflow skills on top of Sonar's hosted MCP server, which works without an account on its free tier.",
      "enabled": true
    }
  },
  {
    "key": "mp-cofounders",
    "kind": "skill",
    "name": "cofounders",
    "vendor": "Community · Commands & skills · asaferdman23/founder-toolkit",
    "description": "Your AI co-founder suite — ROI calculator, market intel, GTM playbook, pitch prep, investor agent, and social marketing for founders and solopreneurs.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cofounders",
      "name": "cofounders",
      "description": "Your AI co-founder suite — ROI calculator, market intel, GTM playbook, pitch prep, investor agent, and social marketing for founders and solopreneurs.",
      "instructions": "Apply the \"cofounders\" plugin skill (asaferdman23/founder-toolkit · Commands & skills): Your AI co-founder suite — ROI calculator, market intel, GTM playbook, pitch prep, investor agent, and social marketing for founders and solopreneurs.",
      "enabled": true
    }
  },
  {
    "key": "mp-gora-learning",
    "kind": "skill",
    "name": "Ágora Learning",
    "vendor": "Community · Skill · mlle-londong/agora-skill",
    "description": "Learning system for deep understanding and applied reasoning, in any language: diagnostic, 12-week plan, daily sessions, Socratic tutor, metrics, FSRS spaced repetition and an ADHD-friendly attention mode.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-gora-learning",
      "name": "Ágora Learning",
      "description": "Learning system for deep understanding and applied reasoning, in any language: diagnostic, 12-week plan, daily sessions, Socratic tutor, metrics, FSRS spaced repetition and an ADHD-friendly attention mode.",
      "instructions": "Apply the \"Ágora Learning\" plugin skill (mlle-londong/agora-skill · Skill): Learning system for deep understanding and applied reasoning, in any language: diagnostic, 12-week plan, daily sessions, Socratic tutor, metrics, FSRS spaced repetition and an ADHD-friendly attention mode.",
      "enabled": true
    }
  },
  {
    "key": "mp-aeotester-ai-seo-audit-and-fix",
    "kind": "skill",
    "name": "AEOTester: AI SEO Audit and Fix",
    "vendor": "Community · Skills · shapito27/aeotester-site-audit",
    "description": "AI SEO audit and auto-fix for websites. Scores AI search visibility (AEO / GEO) with 26 checks, from your site code or a live URL, then adds schema markup, llms.txt, AI crawler rules and meta tags in your code, with a diff before every change.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-aeotester-ai-seo-audit-and-fix",
      "name": "AEOTester: AI SEO Audit and Fix",
      "description": "AI SEO audit and auto-fix for websites. Scores AI search visibility (AEO / GEO) with 26 checks, from your site code or a live URL, then adds schema markup, llms.txt, AI crawler rules and meta tags in your code, with a diff before every chan",
      "instructions": "Apply the \"AEOTester: AI SEO Audit and Fix\" plugin skill (shapito27/aeotester-site-audit · Skills): AI SEO audit and auto-fix for websites. Scores AI search visibility (AEO / GEO) with 26 checks, from your site code or a live URL, then adds schema markup, llms.txt, AI crawler rules and meta tags in your code, with a diff before every change.",
      "enabled": true
    }
  },
  {
    "key": "mp-vibeleads-b2b-lead-finder",
    "kind": "skill",
    "name": "VibeLeads: B2B Lead Finder",
    "vendor": "Community · Skills · khadinakbarlabs/vibeleads-plugin",
    "description": "Context-aware B2B prospecting, enrichment, email quality, feedback, visual reports and bounded recurring research skills.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-vibeleads-b2b-lead-finder",
      "name": "VibeLeads: B2B Lead Finder",
      "description": "Context-aware B2B prospecting, enrichment, email quality, feedback, visual reports and bounded recurring research skills.",
      "instructions": "Apply the \"VibeLeads: B2B Lead Finder\" plugin skill (khadinakbarlabs/vibeleads-plugin · Skills): Context-aware B2B prospecting, enrichment, email quality, feedback, visual reports and bounded recurring research skills.",
      "enabled": true
    }
  },
  {
    "key": "mp-video-to-code-skill",
    "kind": "skill",
    "name": "video-to-code-skill",
    "vendor": "Community · Skills · piotrlason/video-to-code-skill",
    "description": "Transforms video content (screen recordings, demos, bug reports) into structured multimodal data — keyframes synced with audio transcription — for AI analysis.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-video-to-code-skill",
      "name": "video-to-code-skill",
      "description": "Transforms video content (screen recordings, demos, bug reports) into structured multimodal data — keyframes synced with audio transcription — for AI analysis.",
      "instructions": "Apply the \"video-to-code-skill\" plugin skill (piotrlason/video-to-code-skill · Skills): Transforms video content (screen recordings, demos, bug reports) into structured multimodal data — keyframes synced with audio transcription — for AI analysis.",
      "enabled": true
    }
  },
  {
    "key": "mp-math-olympiad",
    "kind": "skill",
    "name": "math-olympiad",
    "vendor": "Skill · anthropics/claude-plugins-official",
    "description": "Solve competition math (IMO, Putnam, USAMO) with adversarial verification that catches what self-verification misses. Fresh-context verifiers attack proofs with specific failure patterns. Calibrated abstention over bluffing.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-math-olympiad",
      "name": "math-olympiad",
      "description": "Solve competition math (IMO, Putnam, USAMO) with adversarial verification that catches what self-verification misses. Fresh-context verifiers attack proofs with specific failure patterns. Calibrated abstention over bluffing.",
      "instructions": "Apply the \"math-olympiad\" plugin skill (anthropics/claude-plugins-official · Skill): Solve competition math (IMO, Putnam, USAMO) with adversarial verification that catches what self-verification misses. Fresh-context verifiers attack proofs with specific failure patterns. Calibrated abstention over bluffing.",
      "enabled": true
    }
  },
  {
    "key": "mp-cfdagent",
    "kind": "skill",
    "name": "CFDAgent",
    "vendor": "Community · Skill · xuzhaoyue1995/cfdagent",
    "description": "An open-ended CFD companion for modeling, solver choice, execution, validation, and reproducible working notes.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cfdagent",
      "name": "CFDAgent",
      "description": "An open-ended CFD companion for modeling, solver choice, execution, validation, and reproducible working notes.",
      "instructions": "Apply the \"CFDAgent\" plugin skill (xuzhaoyue1995/cfdagent · Skill): An open-ended CFD companion for modeling, solver choice, execution, validation, and reproducible working notes.",
      "enabled": true
    }
  },
  {
    "key": "mp-gdprgard-compliance-skills",
    "kind": "skill",
    "name": "GDPRGard Compliance Skills",
    "vendor": "Community · Commands & skills · zsrrica-pixel/gdpr-compliance-plugin",
    "description": "GDPR compliance toolkit: DPIAs, records of processing, privacy policy review, breach response and data subject requests",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-gdprgard-compliance-skills",
      "name": "GDPRGard Compliance Skills",
      "description": "GDPR compliance toolkit: DPIAs, records of processing, privacy policy review, breach response and data subject requests",
      "instructions": "Apply the \"GDPRGard Compliance Skills\" plugin skill (zsrrica-pixel/gdpr-compliance-plugin · Commands & skills): GDPR compliance toolkit: DPIAs, records of processing, privacy policy review, breach response and data subject requests",
      "enabled": true
    }
  },
  {
    "key": "mp-coach",
    "kind": "skill",
    "name": "coach",
    "vendor": "Community · Hook, agents & skills · nikitavovch/claude-gym-coach",
    "description": "A personal strength coach: designs your programme, plans each session from your own history, logs what you dictate and reviews every block — in plain markdown you own.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-coach",
      "name": "coach",
      "description": "A personal strength coach: designs your programme, plans each session from your own history, logs what you dictate and reviews every block — in plain markdown you own.",
      "instructions": "Apply the \"coach\" plugin skill (nikitavovch/claude-gym-coach · Hook, agents & skills): A personal strength coach: designs your programme, plans each session from your own history, logs what you dictate and reviews every block — in plain markdown you own.",
      "enabled": true
    }
  },
  {
    "key": "mp-thinking-partner",
    "kind": "skill",
    "name": "thinking-partner",
    "vendor": "Community · Skill · mattnowdev/thinking-partner",
    "description": "A deterministic thinking partner that challenges assumptions and applies 150+ mental models to sharpen decisions, solve problems, and think more clearly. Features orientation detection, cognitive operations framework, and structured diagnostic workflows.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-thinking-partner",
      "name": "thinking-partner",
      "description": "A deterministic thinking partner that challenges assumptions and applies 150+ mental models to sharpen decisions, solve problems, and think more clearly. Features orientation detection, cognitive operations framework, and structured diagnos",
      "instructions": "Apply the \"thinking-partner\" plugin skill (mattnowdev/thinking-partner · Skill): A deterministic thinking partner that challenges assumptions and applies 150+ mental models to sharpen decisions, solve problems, and think more clearly. Features orientation detection, cognitive operations framework, and structured diagnostic workflows.",
      "enabled": true
    }
  },
  {
    "key": "mp-writing-process",
    "kind": "skill",
    "name": "Writing Process",
    "vendor": "Community · Skills · natejungtechcomm/writing-process",
    "description": "A staged writing workflow for any written or spoken composition, however big or small - essays, proposals, cover letters, speeches, and more - Prewriting, Writing, Postwriting - built on the process described in 'The Process of Generative AI Writing' by Nathan A. Jung.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-writing-process",
      "name": "Writing Process",
      "description": "A staged writing workflow for any written or spoken composition, however big or small - essays, proposals, cover letters, speeches, and more - Prewriting, Writing, Postwriting - built on the process described in 'The Process of Generative A",
      "instructions": "Apply the \"Writing Process\" plugin skill (natejungtechcomm/writing-process · Skills): A staged writing workflow for any written or spoken composition, however big or small - essays, proposals, cover letters, speeches, and more - Prewriting, Writing, Postwriting - built on the process described in 'The Process of Generative AI Writing' by Nathan A. Jung.",
      "enabled": true
    }
  },
  {
    "key": "mp-go-deeper",
    "kind": "skill",
    "name": "Go Deeper",
    "vendor": "Community · Skill · traction-ai-labs/skills",
    "description": "Rewrites a task to be more ambitious before doing it: what a top professional would do, the rawest material they'd start from, the methods they'd use and an outside judge, plus altitude (the outcome behind the deliverable) and range (methods borrowed from other fields).",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-go-deeper",
      "name": "Go Deeper",
      "description": "Rewrites a task to be more ambitious before doing it: what a top professional would do, the rawest material they'd start from, the methods they'd use and an outside judge, plus altitude (the outcome behind the deliverable) and range (method",
      "instructions": "Apply the \"Go Deeper\" plugin skill (traction-ai-labs/skills · Skill): Rewrites a task to be more ambitious before doing it: what a top professional would do, the rawest material they'd start from, the methods they'd use and an outside judge, plus altitude (the outcome behind the deliverable) and range (methods borrowed from other fields).",
      "enabled": true
    }
  },
  {
    "key": "mp-swiftui-guidance-for-macos",
    "kind": "skill",
    "name": "SwiftUI guidance for macOS",
    "vendor": "Community · Skill · kageroumado/swiftui-macos-skill",
    "description": "Expert SwiftUI guidance for macOS apps — runtime-level understanding of observation, concurrency, view identity, and platform integration. Built from developing a production macOS browser.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-swiftui-guidance-for-macos",
      "name": "SwiftUI guidance for macOS",
      "description": "Expert SwiftUI guidance for macOS apps — runtime-level understanding of observation, concurrency, view identity, and platform integration. Built from developing a production macOS browser.",
      "instructions": "Apply the \"SwiftUI guidance for macOS\" plugin skill (kageroumado/swiftui-macos-skill · Skill): Expert SwiftUI guidance for macOS apps — runtime-level understanding of observation, concurrency, view identity, and platform integration. Built from developing a production macOS browser.",
      "enabled": true
    }
  },
  {
    "key": "mp-litigaci-n-civil-espa-a",
    "kind": "skill",
    "name": "Litigación Civil España",
    "vendor": "Community · Connectors & skills · derechovirtual/jurisprudenciator",
    "description": "Plugin de litigación civil, mercantil y de familia para despachos de abogados en España. Gestiona la cartera de asuntos y redacta escritos: demandas, contestaciones, recursos (reposición, apelación, casación y queja), ejecución forzosa y oposición a la ejecución, declinatoria, medidas cautelares, nulidad de cláusulas abusivas, conclusiones y prueba, incidente de nulidad de actuaciones, terminación anticipada, impugnación de tasación de costas, MASC, cronologías, cuadros de elementos",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-litigaci-n-civil-espa-a",
      "name": "Litigación Civil España",
      "description": "Plugin de litigación civil, mercantil y de familia para despachos de abogados en España. Gestiona la cartera de asuntos y redacta escritos: demandas, contestaciones, recursos (reposición, apelación, casación y queja), ejecución forzosa y op",
      "instructions": "Apply the \"Litigación Civil España\" plugin skill (derechovirtual/jurisprudenciator · Connectors & skills): Plugin de litigación civil, mercantil y de familia para despachos de abogados en España. Gestiona la cartera de asuntos y redacta escritos: demandas, contestaciones, recursos (reposición, apelación, casación y queja), ejecución forzosa y oposición a la ejecución, declinatoria, medidas cautelares, nulidad de cláusulas abusivas, conclusiones y prueba, incidente de nulidad de actuaciones, terminación anticipada, impugnación de tasación de costas, MASC, cronologías, cuadros de elementos",
      "enabled": true
    }
  },
  {
    "key": "mp-datarobot-agent-skills",
    "kind": "skill",
    "name": "DataRobot Agent Skills",
    "vendor": "Skills · datarobot-oss/datarobot-agent-skills",
    "description": "DataRobot skills for AI/ML workflows — model training, deployment, predictions, feature engineering, monitoring, explainability, data preparation, App Framework CI/CD, and external agent monitoring.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-datarobot-agent-skills",
      "name": "DataRobot Agent Skills",
      "description": "DataRobot skills for AI/ML workflows — model training, deployment, predictions, feature engineering, monitoring, explainability, data preparation, App Framework CI/CD, and external agent monitoring.",
      "instructions": "Apply the \"DataRobot Agent Skills\" plugin skill (datarobot-oss/datarobot-agent-skills · Skills): DataRobot skills for AI/ML workflows — model training, deployment, predictions, feature engineering, monitoring, explainability, data preparation, App Framework CI/CD, and external agent monitoring.",
      "enabled": true
    }
  },
  {
    "key": "mp-token-efficiency-audit",
    "kind": "skill",
    "name": "token-efficiency-audit",
    "vendor": "Community · Skills · msapps-mobile/claude-plugins",
    "description": "SOSA Level 3 plugin that audits and optimizes token usage across skills, scheduled tasks, plugins, and MCP connectors. Enforces the Orchestrated pillar's efficiency requirements (O6).",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-token-efficiency-audit",
      "name": "token-efficiency-audit",
      "description": "SOSA Level 3 plugin that audits and optimizes token usage across skills, scheduled tasks, plugins, and MCP connectors. Enforces the Orchestrated pillar's efficiency requirements (O6).",
      "instructions": "Apply the \"token-efficiency-audit\" plugin skill (msapps-mobile/claude-plugins · Skills): SOSA Level 3 plugin that audits and optimizes token usage across skills, scheduled tasks, plugins, and MCP connectors. Enforces the Orchestrated pillar's efficiency requirements (O6).",
      "enabled": true
    }
  },
  {
    "key": "mp-riverside",
    "kind": "skill",
    "name": "Riverside",
    "vendor": "Connector & skills · riversidefm/riverside-mcp-public",
    "description": "Riverside podcast and recording platform. Browse recordings, search transcripts, manage content, and publish clips to YouTube, TikTok, and Instagram.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-riverside",
      "name": "Riverside",
      "description": "Riverside podcast and recording platform. Browse recordings, search transcripts, manage content, and publish clips to YouTube, TikTok, and Instagram.",
      "instructions": "Apply the \"Riverside\" plugin skill (riversidefm/riverside-mcp-public · Connector & skills): Riverside podcast and recording platform. Browse recordings, search transcripts, manage content, and publish clips to YouTube, TikTok, and Instagram.",
      "enabled": true
    }
  },
  {
    "key": "mp-writing-with-agents",
    "kind": "skill",
    "name": "Writing With Agents",
    "vendor": "Community · Commands & skills · jeffallan/writing-with-agents",
    "description": "10 specialized writing skills implementing Betty Flowers' Madman-Architect-Carpenter-Judge framework with Bryan Garner's whirlybird technique, SEO optimization, quality rubric, and multi-article content strategy. Features collaborative oscillation between AI and human across all phases.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-writing-with-agents",
      "name": "Writing With Agents",
      "description": "10 specialized writing skills implementing Betty Flowers' Madman-Architect-Carpenter-Judge framework with Bryan Garner's whirlybird technique, SEO optimization, quality rubric, and multi-article content strategy. Features collaborative osci",
      "instructions": "Apply the \"Writing With Agents\" plugin skill (jeffallan/writing-with-agents · Commands & skills): 10 specialized writing skills implementing Betty Flowers' Madman-Architect-Carpenter-Judge framework with Bryan Garner's whirlybird technique, SEO optimization, quality rubric, and multi-article content strategy. Features collaborative oscillation between AI and human across all phases.",
      "enabled": true
    }
  },
  {
    "key": "mp-cognee-memory",
    "kind": "skill",
    "name": "Cognee Memory",
    "vendor": "Hooks, agent & skills · topoteretes/cognee-integrations",
    "description": "Cognee knowledge graph memory for Claude Code — session-aware storage, auto-routing recall, and persistent learning across sessions. Supports local mode and Cognee Cloud.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cognee-memory",
      "name": "Cognee Memory",
      "description": "Cognee knowledge graph memory for Claude Code — session-aware storage, auto-routing recall, and persistent learning across sessions. Supports local mode and Cognee Cloud.",
      "instructions": "Apply the \"Cognee Memory\" plugin skill (topoteretes/cognee-integrations · Hooks, agent & skills): Cognee knowledge graph memory for Claude Code — session-aware storage, auto-routing recall, and persistent learning across sessions. Supports local mode and Cognee Cloud.",
      "enabled": true
    }
  },
  {
    "key": "mp-atlassian-teamwork-graph-cli",
    "kind": "skill",
    "name": "Atlassian Teamwork Graph CLI",
    "vendor": "Skill · atlassian-labs/twg-plugins",
    "description": "Your code lives in your repo. The reasons behind it live in Jira work items, Confluence specs, PRs, Loom videos and Slack threads. Teamwork Graph CLI (twg) gives Claude Code one command-line interface to that context. Claude runs twg commands, gets structured JSON back, and pulls in only what the task needs. Commands use your Atlassian sign-in, so Claude can only access what you have permission to see. Run /twg-setup to get started. How it works: 1. Install the plugin. 2. Run /twg-setup to",
    "brandId": "slack",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-atlassian-teamwork-graph-cli",
      "name": "Atlassian Teamwork Graph CLI",
      "description": "Your code lives in your repo. The reasons behind it live in Jira work items, Confluence specs, PRs, Loom videos and Slack threads. Teamwork Graph CLI (twg) gives Claude Code one command-line interface to that context. Claude runs twg comman",
      "instructions": "Apply the \"Atlassian Teamwork Graph CLI\" plugin skill (atlassian-labs/twg-plugins · Skill): Your code lives in your repo. The reasons behind it live in Jira work items, Confluence specs, PRs, Loom videos and Slack threads. Teamwork Graph CLI (twg) gives Claude Code one command-line interface to that context. Claude runs twg commands, gets structured JSON back, and pulls in only what the task needs. Commands use your Atlassian sign-in, so Claude can only access what you have permission to see. Run /twg-setup to get started. How it works: 1. Install the plugin. 2. Run /twg-setup to",
      "enabled": true
    }
  },
  {
    "key": "mp-castellano-rae",
    "kind": "skill",
    "name": "Castellano-RAE",
    "vendor": "Community · Skill · willdma95/castellano-rae-skill",
    "description": "Spanish language expert for Spain — RAE-compliant correction, grammar analysis, and academic text evaluation at bachillerato level. Activates automatically when writing, correcting, or reviewing Spanish text.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-castellano-rae",
      "name": "Castellano-RAE",
      "description": "Spanish language expert for Spain — RAE-compliant correction, grammar analysis, and academic text evaluation at bachillerato level. Activates automatically when writing, correcting, or reviewing Spanish text.",
      "instructions": "Apply the \"Castellano-RAE\" plugin skill (willdma95/castellano-rae-skill · Skill): Spanish language expert for Spain — RAE-compliant correction, grammar analysis, and academic text evaluation at bachillerato level. Activates automatically when writing, correcting, or reviewing Spanish text.",
      "enabled": true
    }
  },
  {
    "key": "mp-searchfit-seo",
    "kind": "skill",
    "name": "SearchFit SEO",
    "vendor": "Community · Agents, commands & skills · searchfit/searchfit-seo",
    "description": "Free AI-powered SEO toolkit — audit websites, plan content strategy, optimize pages, generate schema markup, cluster keywords, and track AI visibility. Works with any website or codebase.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-searchfit-seo",
      "name": "SearchFit SEO",
      "description": "Free AI-powered SEO toolkit — audit websites, plan content strategy, optimize pages, generate schema markup, cluster keywords, and track AI visibility. Works with any website or codebase.",
      "instructions": "Apply the \"SearchFit SEO\" plugin skill (searchfit/searchfit-seo · Agents, commands & skills): Free AI-powered SEO toolkit — audit websites, plan content strategy, optimize pages, generate schema markup, cluster keywords, and track AI visibility. Works with any website or codebase.",
      "enabled": true
    }
  },
  {
    "key": "mp-doubleverify",
    "kind": "skill",
    "name": "DoubleVerify",
    "vendor": "Connector & skills · doubleverify/ai-marketplace",
    "description": "[Beta] The single plugin for all DoubleVerify agentic capabilities, connecting you to DV campaign performance data, insights, recommendations and workflows.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-doubleverify",
      "name": "DoubleVerify",
      "description": "[Beta] The single plugin for all DoubleVerify agentic capabilities, connecting you to DV campaign performance data, insights, recommendations and workflows.",
      "instructions": "Apply the \"DoubleVerify\" plugin skill (doubleverify/ai-marketplace · Connector & skills): [Beta] The single plugin for all DoubleVerify agentic capabilities, connecting you to DV campaign performance data, insights, recommendations and workflows.",
      "enabled": true
    }
  },
  {
    "key": "mp-authority-astrology",
    "kind": "skill",
    "name": "Authority Astrology",
    "vendor": "Community · Connector & skill · timalex85/authority-astrology-claude-plugin",
    "description": "Explore birth charts, transits and relationship charts in Claude with Swiss Ephemeris calculations. Preserve birth-time certainty and use your saved profiles with permission.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-authority-astrology",
      "name": "Authority Astrology",
      "description": "Explore birth charts, transits and relationship charts in Claude with Swiss Ephemeris calculations. Preserve birth-time certainty and use your saved profiles with permission.",
      "instructions": "Apply the \"Authority Astrology\" plugin skill (timalex85/authority-astrology-claude-plugin · Connector & skill): Explore birth charts, transits and relationship charts in Claude with Swiss Ephemeris calculations. Preserve birth-time certainty and use your saved profiles with permission.",
      "enabled": true
    }
  },
  {
    "key": "mp-qodo",
    "kind": "skill",
    "name": "Qodo",
    "vendor": "Skills · qodo-ai/qodo-skills",
    "description": "Bring Qodo's codebase intelligence, coding standards, and code review into your coding agent.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-qodo",
      "name": "Qodo",
      "description": "Bring Qodo's codebase intelligence, coding standards, and code review into your coding agent.",
      "instructions": "Apply the \"Qodo\" plugin skill (qodo-ai/qodo-skills · Skills): Bring Qodo's codebase intelligence, coding standards, and code review into your coding agent.",
      "enabled": true
    }
  },
  {
    "key": "mp-asodev",
    "kind": "skill",
    "name": "asodev",
    "vendor": "Community · Skills · asodevapp/skills",
    "description": "ASO.dev skills for App Store Optimization, App Store Connect workflows, Google Play ASO, metadata, localization, reviews, monetization, subscriptions, pricing, In-App Events, featuring nominations, local AI Companion MCP workflows, and ASO.dev public API workflows.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-asodev",
      "name": "asodev",
      "description": "ASO.dev skills for App Store Optimization, App Store Connect workflows, Google Play ASO, metadata, localization, reviews, monetization, subscriptions, pricing, In-App Events, featuring nominations, local AI Companion MCP workflows, and ASO.",
      "instructions": "Apply the \"asodev\" plugin skill (asodevapp/skills · Skills): ASO.dev skills for App Store Optimization, App Store Connect workflows, Google Play ASO, metadata, localization, reviews, monetization, subscriptions, pricing, In-App Events, featuring nominations, local AI Companion MCP workflows, and ASO.dev public API workflows.",
      "enabled": true
    }
  },
  {
    "key": "mp-catalyst-by-zoho",
    "kind": "skill",
    "name": "Catalyst by Zoho",
    "vendor": "Skill · johnericforte/claude-skill-hormozi-offer-audit",
    "description": "Official Claude Code plugin for Catalyst by Zoho — full-stack serverless cloud platform. With Skills that covers all services, SDKs, CLI, architecture patterns, pricing, migration guides, and Zoho MCP tool-based resource management. Hook, command, connector & skills catalystbyzoho/claude-plugin hormozi-offer-audit Community Audit and improve a sales offer (landing page, pricing tier, or lead magnet) using Alex Hormozi's frameworks from $100M Offers and $100M Leads. Returns a scored audit with prioritized fixes. Optional pre-audit research mode for deriving missing inputs.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-catalyst-by-zoho",
      "name": "Catalyst by Zoho",
      "description": "Official Claude Code plugin for Catalyst by Zoho — full-stack serverless cloud platform. With Skills that covers all services, SDKs, CLI, architecture patterns, pricing, migration guides, and Zoho MCP tool-based resource management. Hook, c",
      "instructions": "Apply the \"Catalyst by Zoho\" plugin skill (johnericforte/claude-skill-hormozi-offer-audit · Skill): Official Claude Code plugin for Catalyst by Zoho — full-stack serverless cloud platform. With Skills that covers all services, SDKs, CLI, architecture patterns, pricing, migration guides, and Zoho MCP tool-based resource management. Hook, command, connector & skills catalystbyzoho/claude-plugin hormozi-offer-audit Community Audit and improve a sales offer (landing page, pricing tier, or lead magnet) using Alex Hormozi's frameworks from $100M Offers and $100M Leads. Returns a scored audit with prioritized fixes. Optional pre-audit research mode for deriving missing inputs.",
      "enabled": true
    }
  },
  {
    "key": "mp-agent-army",
    "kind": "skill",
    "name": "Agent Army",
    "vendor": "Community · Skill · onewave-ai/claude-skills",
    "description": "Deploy a 2-layer parallel agent hierarchy for large, parallelizable work: big refactors, multi-file migrations, codebase-wide audits, and bulk generation. Pick an army size and power level; includes git checkpoints, a pre-deploy gate, phantom-completion checks, and multi-wave follow-up.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-agent-army",
      "name": "Agent Army",
      "description": "Deploy a 2-layer parallel agent hierarchy for large, parallelizable work: big refactors, multi-file migrations, codebase-wide audits, and bulk generation. Pick an army size and power level; includes git checkpoints, a pre-deploy gate, phant",
      "instructions": "Apply the \"Agent Army\" plugin skill (onewave-ai/claude-skills · Skill): Deploy a 2-layer parallel agent hierarchy for large, parallelizable work: big refactors, multi-file migrations, codebase-wide audits, and bulk generation. Pick an army size and power level; includes git checkpoints, a pre-deploy gate, phantom-completion checks, and multi-wave follow-up.",
      "enabled": true
    }
  },
  {
    "key": "mp-content-studio",
    "kind": "skill",
    "name": "Content Studio",
    "vendor": "Skills · techwolf-ai/ai-first-toolkit",
    "description": "Content studio for managing thought leadership content with a visual editor, Claude Code skills, and utility scripts.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-content-studio",
      "name": "Content Studio",
      "description": "Content studio for managing thought leadership content with a visual editor, Claude Code skills, and utility scripts.",
      "instructions": "Apply the \"Content Studio\" plugin skill (techwolf-ai/ai-first-toolkit · Skills): Content studio for managing thought leadership content with a visual editor, Claude Code skills, and utility scripts.",
      "enabled": true
    }
  },
  {
    "key": "mp-stockportfolio-pro-verified-financial-data",
    "kind": "skill",
    "name": "StockPortfolio.pro — Verified Financial Data",
    "vendor": "Community · Command, connector & skill · avisre/stockportfolio-claude-plugin",
    "description": "SEC-filing-grounded financials for US-listed companies. Every value keeps its fiscal period and the filing it came from; nothing is estimated.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-stockportfolio-pro-verified-financial-data",
      "name": "StockPortfolio.pro — Verified Financial Data",
      "description": "SEC-filing-grounded financials for US-listed companies. Every value keeps its fiscal period and the filing it came from; nothing is estimated.",
      "instructions": "Apply the \"StockPortfolio.pro — Verified Financial Data\" plugin skill (avisre/stockportfolio-claude-plugin · Command, connector & skill): SEC-filing-grounded financials for US-listed companies. Every value keeps its fiscal period and the filing it came from; nothing is estimated.",
      "enabled": true
    }
  },
  {
    "key": "mp-fix-cv-find-job-skill",
    "kind": "skill",
    "name": "fix-cv-find-job-skill",
    "vendor": "Community · Skill · atarico/fix-cv-find-job-skill",
    "description": "Fixes your CV and finds you a job. Audits and rewrites your resume for ATS, searches openings across the job boards you use, applies for you, aligns your LinkedIn, and triages your inbox for replies. Works for any industry.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-fix-cv-find-job-skill",
      "name": "fix-cv-find-job-skill",
      "description": "Fixes your CV and finds you a job. Audits and rewrites your resume for ATS, searches openings across the job boards you use, applies for you, aligns your LinkedIn, and triages your inbox for replies. Works for any industry.",
      "instructions": "Apply the \"fix-cv-find-job-skill\" plugin skill (atarico/fix-cv-find-job-skill · Skill): Fixes your CV and finds you a job. Audits and rewrites your resume for ATS, searches openings across the job boards you use, applies for you, aligns your LinkedIn, and triages your inbox for replies. Works for any industry.",
      "enabled": true
    }
  },
  {
    "key": "mp-socratic-mentor",
    "kind": "skill",
    "name": "socratic-mentor",
    "vendor": "Community · Agent & skill · hitarthtrivedi/socratic-mentor",
    "description": "Turns Claude into a Socratic tutor — it guides you to the answer with hints, guiding questions, and real YouTube videos and courses found via web search, but never hands you the solution. Built to make you think for yourself again.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-socratic-mentor",
      "name": "socratic-mentor",
      "description": "Turns Claude into a Socratic tutor — it guides you to the answer with hints, guiding questions, and real YouTube videos and courses found via web search, but never hands you the solution. Built to make you think for yourself again.",
      "instructions": "Apply the \"socratic-mentor\" plugin skill (hitarthtrivedi/socratic-mentor · Agent & skill): Turns Claude into a Socratic tutor — it guides you to the answer with hints, guiding questions, and real YouTube videos and courses found via web search, but never hands you the solution. Built to make you think for yourself again.",
      "enabled": true
    }
  },
  {
    "key": "mp-cartographer",
    "kind": "skill",
    "name": "cartographer",
    "vendor": "Community · Agents, commands & skill · roeimichael/cartographer",
    "description": "Map, audit, and refactor large codebases. Builds a dependency + call graph, segments by integration, dispatches 17 specialist reviewers in waves, synthesizes a P0–P3 backlog, optionally applies surgical fixes.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cartographer",
      "name": "cartographer",
      "description": "Map, audit, and refactor large codebases. Builds a dependency + call graph, segments by integration, dispatches 17 specialist reviewers in waves, synthesizes a P0–P3 backlog, optionally applies surgical fixes.",
      "instructions": "Apply the \"cartographer\" plugin skill (roeimichael/cartographer · Agents, commands & skill): Map, audit, and refactor large codebases. Builds a dependency + call graph, segments by integration, dispatches 17 specialist reviewers in waves, synthesizes a P0–P3 backlog, optionally applies surgical fixes.",
      "enabled": true
    }
  },
  {
    "key": "mp-toggl-time-tracker",
    "kind": "skill",
    "name": "Toggl Time Tracker",
    "vendor": "Community · Skill · msapps-mobile/claude-plugins",
    "description": "Track time and pull reports from Toggl Track — start/stop timers, log hours, weekly summaries",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-toggl-time-tracker",
      "name": "Toggl Time Tracker",
      "description": "Track time and pull reports from Toggl Track — start/stop timers, log hours, weekly summaries",
      "instructions": "Apply the \"Toggl Time Tracker\" plugin skill (msapps-mobile/claude-plugins · Skill): Track time and pull reports from Toggl Track — start/stop timers, log hours, weekly summaries",
      "enabled": true
    }
  },
  {
    "key": "mp-shopify-app-builder",
    "kind": "skill",
    "name": "Shopify App Builder",
    "vendor": "Community · Agents, commands & skills · khadinakbarlabs/shopify-app-builder",
    "description": "Shopify app development with 36 skills, 17 guided commands and 8 specialist agents; local context, resume, feedback and visual reports. No bundled MCP or tracking.",
    "brandId": "shopify",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-shopify-app-builder",
      "name": "Shopify App Builder",
      "description": "Shopify app development with 36 skills, 17 guided commands and 8 specialist agents; local context, resume, feedback and visual reports. No bundled MCP or tracking.",
      "instructions": "Apply the \"Shopify App Builder\" plugin skill (khadinakbarlabs/shopify-app-builder · Agents, commands & skills): Shopify app development with 36 skills, 17 guided commands and 8 specialist agents; local context, resume, feedback and visual reports. No bundled MCP or tracking.",
      "enabled": true
    }
  },
  {
    "key": "mp-semgrep-guardian",
    "kind": "skill",
    "name": "Semgrep Guardian",
    "vendor": "Community · Hooks, local MCP server & skills · semgrep/mcp-marketplace",
    "description": "Semgrep Guardian: Scans agent-generated code for security vulnerabilities.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-semgrep-guardian",
      "name": "Semgrep Guardian",
      "description": "Semgrep Guardian: Scans agent-generated code for security vulnerabilities.",
      "instructions": "Apply the \"Semgrep Guardian\" plugin skill (semgrep/mcp-marketplace · Hooks, local MCP server & skills): Semgrep Guardian: Scans agent-generated code for security vulnerabilities.",
      "enabled": true
    }
  },
  {
    "key": "mp-laravel-best-practices",
    "kind": "skill",
    "name": "laravel-best-practices",
    "vendor": "Community · Skills · masterfermin02/laravel-agent-skill",
    "description": "Laravel framework skill for writing, reviewing, and testing Laravel applications — controllers, FormRequests, Eloquent, service classes, Blade, Policies, naming conventions, and Inertia (React + Vue) conventions.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-laravel-best-practices",
      "name": "laravel-best-practices",
      "description": "Laravel framework skill for writing, reviewing, and testing Laravel applications — controllers, FormRequests, Eloquent, service classes, Blade, Policies, naming conventions, and Inertia (React + Vue) conventions.",
      "instructions": "Apply the \"laravel-best-practices\" plugin skill (masterfermin02/laravel-agent-skill · Skills): Laravel framework skill for writing, reviewing, and testing Laravel applications — controllers, FormRequests, Eloquent, service classes, Blade, Policies, naming conventions, and Inertia (React + Vue) conventions.",
      "enabled": true
    }
  },
  {
    "key": "mp-social-media-studio",
    "kind": "skill",
    "name": "Social media studio",
    "vendor": "Community · Connector & skill · 7t1-studio/social-media-scheduler-claude-connector",
    "description": "Draft, publish, and schedule social posts with images, videos, thread chains, and automatic first comments on the social accounts connected to your So-me Studio workspace.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-social-media-studio",
      "name": "Social media studio",
      "description": "Draft, publish, and schedule social posts with images, videos, thread chains, and automatic first comments on the social accounts connected to your So-me Studio workspace.",
      "instructions": "Apply the \"Social media studio\" plugin skill (7t1-studio/social-media-scheduler-claude-connector · Connector & skill): Draft, publish, and schedule social posts with images, videos, thread chains, and automatic first comments on the social accounts connected to your So-me Studio workspace.",
      "enabled": true
    }
  },
  {
    "key": "mp-ansvar-compliance-skills",
    "kind": "skill",
    "name": "Ansvar Compliance Skills",
    "vendor": "Community · Connector & skills · ansvar-systems/ansvar-compliance-skills",
    "description": "Fourteen Ansvar agent skills for EU security and compliance work. Four standalone skills: STRIDE/LINDDUN regulatory threat modeling, incident-reporting navigation across NIS2/GDPR/DORA/CRA, CRA vulnerability obligations, and cited clause-level ISO standards support (ISO/IEC 27001, 27002, 27005, 42001, ISO/SAE 21434). Plus the Ansvar workflow skill library: using-ansvar for cited legal and standards questions, and family skills for gap analysis, threat modelling, DPIA and FRIA, TARA, tender",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ansvar-compliance-skills",
      "name": "Ansvar Compliance Skills",
      "description": "Fourteen Ansvar agent skills for EU security and compliance work. Four standalone skills: STRIDE/LINDDUN regulatory threat modeling, incident-reporting navigation across NIS2/GDPR/DORA/CRA, CRA vulnerability obligations, and cited clause-le",
      "instructions": "Apply the \"Ansvar Compliance Skills\" plugin skill (ansvar-systems/ansvar-compliance-skills · Connector & skills): Fourteen Ansvar agent skills for EU security and compliance work. Four standalone skills: STRIDE/LINDDUN regulatory threat modeling, incident-reporting navigation across NIS2/GDPR/DORA/CRA, CRA vulnerability obligations, and cited clause-level ISO standards support (ISO/IEC 27001, 27002, 27005, 42001, ISO/SAE 21434). Plus the Ansvar workflow skill library: using-ansvar for cited legal and standards questions, and family skills for gap analysis, threat modelling, DPIA and FRIA, TARA, tender",
      "enabled": true
    }
  },
  {
    "key": "mp-astro-jyotish",
    "kind": "skill",
    "name": "Astro Jyotish",
    "vendor": "Community · Commands, connector & skills · kotowolod/astro-jyotish-claude",
    "description": "Vedic astrology (Jyotish) in Claude: your birth chart, D-1 and D-9 chart images, natal reading, a complete natal PDF report, transit forecasts, Prashna, Panchanga, Sade Sati, a free lunar calendar and horoscope questions to Kraine AI. By astrologer Volodymyr Kraine, 20+ years of experience, via your Hidden World account.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-astro-jyotish",
      "name": "Astro Jyotish",
      "description": "Vedic astrology (Jyotish) in Claude: your birth chart, D-1 and D-9 chart images, natal reading, a complete natal PDF report, transit forecasts, Prashna, Panchanga, Sade Sati, a free lunar calendar and horoscope questions to Kraine AI. By as",
      "instructions": "Apply the \"Astro Jyotish\" plugin skill (kotowolod/astro-jyotish-claude · Commands, connector & skills): Vedic astrology (Jyotish) in Claude: your birth chart, D-1 and D-9 chart images, natal reading, a complete natal PDF report, transit forecasts, Prashna, Panchanga, Sade Sati, a free lunar calendar and horoscope questions to Kraine AI. By astrologer Volodymyr Kraine, 20+ years of experience, via your Hidden World account.",
      "enabled": true
    }
  },
  {
    "key": "mp-meeting-prep-agent",
    "kind": "skill",
    "name": "meeting-prep-agent",
    "vendor": "Agent & skills · anthropics/financial-services",
    "description": "Briefing pack before every client meeting",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-meeting-prep-agent",
      "name": "meeting-prep-agent",
      "description": "Briefing pack before every client meeting",
      "instructions": "Apply the \"meeting-prep-agent\" plugin skill (anthropics/financial-services · Agent & skills): Briefing pack before every client meeting",
      "enabled": true
    }
  },
  {
    "key": "mp-honeycomb",
    "kind": "skill",
    "name": "Honeycomb",
    "vendor": "Connector & skills · agencystew/postclick-mcp",
    "description": "Skills, agents, and workflows for Honeycomb observability — query patterns, production investigations, SLOs, OpenTelemetry instrumentation, and Beeline migration. Designed to complement the Honeycomb MCP server. Hooks, agents, command, connector & skills honeycombio/agent-skill paper-review-system Community Automated academic paper review system with venue-adaptive review, competitive paper analysis, rebuttal assistance, PDF parsing, reference verification, SOTA comparison, and 8-dimension scoring powered by 10 top-conference reviewer methodologies Hook, agents, commands, local MCP servers & skill lidapengpeng/paper-review-system Postclick: Landing Page CRO Community Landing page CRO for paid ads. Find what to fix first and check the page matches its ad, answer buyer objections, rewrite copy and brief a designer. Works on page copy you paste in. Connect Postclick to audit pages, draw new designs and build new landing pages.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-honeycomb",
      "name": "Honeycomb",
      "description": "Skills, agents, and workflows for Honeycomb observability — query patterns, production investigations, SLOs, OpenTelemetry instrumentation, and Beeline migration. Designed to complement the Honeycomb MCP server. Hooks, agents, command, conn",
      "instructions": "Apply the \"Honeycomb\" plugin skill (agencystew/postclick-mcp · Connector & skills): Skills, agents, and workflows for Honeycomb observability — query patterns, production investigations, SLOs, OpenTelemetry instrumentation, and Beeline migration. Designed to complement the Honeycomb MCP server. Hooks, agents, command, connector & skills honeycombio/agent-skill paper-review-system Community Automated academic paper review system with venue-adaptive review, competitive paper analysis, rebuttal assistance, PDF parsing, reference verification, SOTA comparison, and 8-dimension scoring powered by 10 top-conference reviewer methodologies Hook, agents, commands, local MCP servers & skill lidapengpeng/paper-review-system Postclick: Landing Page CRO Community Landing page CRO for paid ads. Find what to fix first and check the page matches its ad, answer buyer objections, rewrite copy and brief a designer. Works on page copy you paste in. Connect Postclick to audit pages, draw new designs and build new landing pages.",
      "enabled": true
    }
  },
  {
    "key": "mp-blog-content-strategy-content-calendar-content-audit",
    "kind": "skill",
    "name": "Blog Content Strategy, Content Calendar & Content Audit",
    "vendor": "Community · Skills · grayskripko/marketing-skills",
    "description": "Decide what your team should publish next: plan blog topics and content marketing priorities around your goals and company evidence, and turn your backlog into a weekly editorial calendar that fits your writers' hours, for your own team or your agency's clients. From your existing article list, recommend which old articles to update, merge or retire; turn a chosen topic and research findings you provide into a writer's brief, and plan lead magnets for your topic clusters. It plans; it does not",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-blog-content-strategy-content-calendar-content-audit",
      "name": "Blog Content Strategy, Content Calendar & Content Audit",
      "description": "Decide what your team should publish next: plan blog topics and content marketing priorities around your goals and company evidence, and turn your backlog into a weekly editorial calendar that fits your writers' hours, for your own team or ",
      "instructions": "Apply the \"Blog Content Strategy, Content Calendar & Content Audit\" plugin skill (grayskripko/marketing-skills · Skills): Decide what your team should publish next: plan blog topics and content marketing priorities around your goals and company evidence, and turn your backlog into a weekly editorial calendar that fits your writers' hours, for your own team or your agency's clients. From your existing article list, recommend which old articles to update, merge or retire; turn a chosen topic and research findings you provide into a writer's brief, and plan lead magnets for your topic clusters. It plans; it does not",
      "enabled": true
    }
  },
  {
    "key": "mp-ai-video-enhancer-studio",
    "kind": "skill",
    "name": "AI Video Enhancer Studio",
    "vendor": "Local MCP server & skill · By ContentaSoft AB",
    "description": "AI Video Enhancer Studio on your Windows PC from your AI agent: upscaling, stabilizing, denoising and frame-rate conversion of videos on an NVIDIA RTX GPU. Runs locally on your files.",
    "brandId": "nvidia",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ai-video-enhancer-studio",
      "name": "AI Video Enhancer Studio",
      "description": "AI Video Enhancer Studio on your Windows PC from your AI agent: upscaling, stabilizing, denoising and frame-rate conversion of videos on an NVIDIA RTX GPU. Runs locally on your files.",
      "instructions": "Apply the \"AI Video Enhancer Studio\" plugin skill (By ContentaSoft AB · Local MCP server & skill): AI Video Enhancer Studio on your Windows PC from your AI agent: upscaling, stabilizing, denoising and frame-rate conversion of videos on an NVIDIA RTX GPU. Runs locally on your files.",
      "enabled": true
    }
  },
  {
    "key": "mp-figma-to-code-design-to-react-vue-and-html",
    "kind": "skill",
    "name": "Figma to Code: Design to React, Vue and HTML",
    "vendor": "Community · Command, connector & skill · petrovicistefan/claude-code-plugins",
    "description": "Turn Figma frames into React, Vue or HTML components that reuse your design tokens and existing components, responsive and accessible. Uses Figma's official MCP server.",
    "brandId": "figma",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-figma-to-code-design-to-react-vue-and-html",
      "name": "Figma to Code: Design to React, Vue and HTML",
      "description": "Turn Figma frames into React, Vue or HTML components that reuse your design tokens and existing components, responsive and accessible. Uses Figma's official MCP server.",
      "instructions": "Apply the \"Figma to Code: Design to React, Vue and HTML\" plugin skill (petrovicistefan/claude-code-plugins · Command, connector & skill): Turn Figma frames into React, Vue or HTML components that reuse your design tokens and existing components, responsive and accessible. Uses Figma's official MCP server.",
      "enabled": true
    }
  },
  {
    "key": "mp-amd-skills",
    "kind": "skill",
    "name": "amd-skills",
    "vendor": "Skills · amd/skills",
    "description": "AMD's verified Agent Skills in one plugin: route image/audio through local AI on Ryzen AI, serve LLMs on AMD Instinct GPUs with vLLM, optimize inference throughput with Hyperloom, and analyze GPU kernel and PyTorch trace performance.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-amd-skills",
      "name": "amd-skills",
      "description": "AMD's verified Agent Skills in one plugin: route image/audio through local AI on Ryzen AI, serve LLMs on AMD Instinct GPUs with vLLM, optimize inference throughput with Hyperloom, and analyze GPU kernel and PyTorch trace performance.",
      "instructions": "Apply the \"amd-skills\" plugin skill (amd/skills · Skills): AMD's verified Agent Skills in one plugin: route image/audio through local AI on Ryzen AI, serve LLMs on AMD Instinct GPUs with vLLM, optimize inference throughput with Hyperloom, and analyze GPU kernel and PyTorch trace performance.",
      "enabled": true
    }
  },
  {
    "key": "mp-ifc-skills",
    "kind": "skill",
    "name": "Ifc Skills",
    "vendor": "Community · Skill · nbharathik/ifc-skills",
    "description": "Work with IFC building models and openBIM standards: query, explain, check and safely edit .ifc files with IfcOpenShell.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ifc-skills",
      "name": "Ifc Skills",
      "description": "Work with IFC building models and openBIM standards: query, explain, check and safely edit .ifc files with IfcOpenShell.",
      "instructions": "Apply the \"Ifc Skills\" plugin skill (nbharathik/ifc-skills · Skill): Work with IFC building models and openBIM standards: query, explain, check and safely edit .ifc files with IfcOpenShell.",
      "enabled": true
    }
  },
  {
    "key": "mp-b2b-research-market-and-account",
    "kind": "skill",
    "name": "B2B Research: Market and Account",
    "vendor": "Community · Skills · shashwatgtm/b2b-research-market-and-account",
    "description": "Research target accounts and build, audit or enrich ABM lists with a one account brief, probe questions and verified and unverified lists; turn reports and surveys into research assets, white papers, case studies and benchmarks with every number locked to its source; fact check every claim, screenshot and date before you publish; and judge another AI model's critique point by point to one final version.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-b2b-research-market-and-account",
      "name": "B2B Research: Market and Account",
      "description": "Research target accounts and build, audit or enrich ABM lists with a one account brief, probe questions and verified and unverified lists; turn reports and surveys into research assets, white papers, case studies and benchmarks with every n",
      "instructions": "Apply the \"B2B Research: Market and Account\" plugin skill (shashwatgtm/b2b-research-market-and-account · Skills): Research target accounts and build, audit or enrich ABM lists with a one account brief, probe questions and verified and unverified lists; turn reports and surveys into research assets, white papers, case studies and benchmarks with every number locked to its source; fact check every claim, screenshot and date before you publish; and judge another AI model's critique point by point to one final version.",
      "enabled": true
    }
  },
  {
    "key": "mp-product-marketing-toolkit",
    "kind": "skill",
    "name": "Product Marketing Toolkit",
    "vendor": "Community · Skills · hyde-and-larkin/product-marketing-toolkit",
    "description": "Product marketing skills for AI agents: competitive intel, positioning review, claims audit, launch readiness, enablement, messaging, battlecards, and discovery.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-product-marketing-toolkit",
      "name": "Product Marketing Toolkit",
      "description": "Product marketing skills for AI agents: competitive intel, positioning review, claims audit, launch readiness, enablement, messaging, battlecards, and discovery.",
      "instructions": "Apply the \"Product Marketing Toolkit\" plugin skill (hyde-and-larkin/product-marketing-toolkit · Skills): Product marketing skills for AI agents: competitive intel, positioning review, claims audit, launch readiness, enablement, messaging, battlecards, and discovery.",
      "enabled": true
    }
  },
  {
    "key": "mp-regai-vietnamese-legal-consultant",
    "kind": "skill",
    "name": "regai — Vietnamese Legal Consultant",
    "vendor": "Community · Command, connector & skills · infina-pm/regai-plugin",
    "description": "Your in-house Vietnamese legal consultant in Claude Code, Claude on the web, Cowork and the Claude desktop app. Answers are grounded in a curated, always-current corpus of Vietnamese law — with in-force status and related documents enforced on every answer, and every claim cited — instead of a general model's outdated, unsourced training data. Ships with workflows and templates for drafting, review, memos and compliance, and learns your industry and house style over time.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-regai-vietnamese-legal-consultant",
      "name": "regai — Vietnamese Legal Consultant",
      "description": "Your in-house Vietnamese legal consultant in Claude Code, Claude on the web, Cowork and the Claude desktop app. Answers are grounded in a curated, always-current corpus of Vietnamese law — with in-force status and related documents enforced",
      "instructions": "Apply the \"regai — Vietnamese Legal Consultant\" plugin skill (infina-pm/regai-plugin · Command, connector & skills): Your in-house Vietnamese legal consultant in Claude Code, Claude on the web, Cowork and the Claude desktop app. Answers are grounded in a curated, always-current corpus of Vietnamese law — with in-force status and related documents enforced on every answer, and every claim cited — instead of a general model's outdated, unsourced training data. Ships with workflows and templates for drafting, review, memos and compliance, and learns your industry and house style over time.",
      "enabled": true
    }
  },
  {
    "key": "mp-website-quality-checker",
    "kind": "skill",
    "name": "website-quality-checker",
    "vendor": "Community · Skill · llqqssttyy/website-quality-checker",
    "description": "Webpage quality evaluator based on Google Search Quality Rater Guidelines (QRG). Inspects page purpose, MC quality, E-E-A-T, reputation, and spam signals to produce a graded report (S/A/B/C/D).",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-website-quality-checker",
      "name": "website-quality-checker",
      "description": "Webpage quality evaluator based on Google Search Quality Rater Guidelines (QRG). Inspects page purpose, MC quality, E-E-A-T, reputation, and spam signals to produce a graded report (S/A/B/C/D).",
      "instructions": "Apply the \"website-quality-checker\" plugin skill (llqqssttyy/website-quality-checker · Skill): Webpage quality evaluator based on Google Search Quality Rater Guidelines (QRG). Inspects page purpose, MC quality, E-E-A-T, reputation, and spam signals to produce a graded report (S/A/B/C/D).",
      "enabled": true
    }
  },
  {
    "key": "mp-ancestralfire",
    "kind": "skill",
    "name": "AncestralFire",
    "vendor": "Community · Connector & skills · catalyst-fire-com/ancestralfire-plugin",
    "description": "There's more to your family tree than names and dates. Genealogy and family history with Claude: bring your family in free, from FamilySearch or a GEDCOM file, then meet your ancestors: their lives, places and stories, and the sources behind them.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ancestralfire",
      "name": "AncestralFire",
      "description": "There's more to your family tree than names and dates. Genealogy and family history with Claude: bring your family in free, from FamilySearch or a GEDCOM file, then meet your ancestors: their lives, places and stories, and the sources behin",
      "instructions": "Apply the \"AncestralFire\" plugin skill (catalyst-fire-com/ancestralfire-plugin · Connector & skills): There's more to your family tree than names and dates. Genealogy and family history with Claude: bring your family in free, from FamilySearch or a GEDCOM file, then meet your ancestors: their lives, places and stories, and the sources behind them.",
      "enabled": true
    }
  },
  {
    "key": "mp-guide-instructional-design",
    "kind": "skill",
    "name": "GUIDE Instructional Design",
    "vendor": "Community · Agents & skill · jermn007/guide",
    "description": "Design and evaluate instructional content with GUIDE: 10 learning-science archetypes and 60 theory-grounded dimensions mapped to the ADDIE lifecycle. Bundles the GUIDE skill plus a 13-agent ADDIE pipeline (router, 10 archetype specialists, curriculum-alignment gate, synthesizer, reviser) for end-to-end design and evaluation.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-guide-instructional-design",
      "name": "GUIDE Instructional Design",
      "description": "Design and evaluate instructional content with GUIDE: 10 learning-science archetypes and 60 theory-grounded dimensions mapped to the ADDIE lifecycle. Bundles the GUIDE skill plus a 13-agent ADDIE pipeline (router, 10 archetype specialists, ",
      "instructions": "Apply the \"GUIDE Instructional Design\" plugin skill (jermn007/guide · Agents & skill): Design and evaluate instructional content with GUIDE: 10 learning-science archetypes and 60 theory-grounded dimensions mapped to the ADDIE lifecycle. Bundles the GUIDE skill plus a 13-agent ADDIE pipeline (router, 10 archetype specialists, curriculum-alignment gate, synthesizer, reviser) for end-to-end design and evaluation.",
      "enabled": true
    }
  },
  {
    "key": "mp-sentry-cli",
    "kind": "skill",
    "name": "sentry-cli",
    "vendor": "Skill · getsentry/cli",
    "description": "Skills for using the Sentry CLI to interact with Sentry from the command line",
    "brandId": "sentry",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-sentry-cli",
      "name": "sentry-cli",
      "description": "Skills for using the Sentry CLI to interact with Sentry from the command line",
      "instructions": "Apply the \"sentry-cli\" plugin skill (getsentry/cli · Skill): Skills for using the Sentry CLI to interact with Sentry from the command line",
      "enabled": true
    }
  },
  {
    "key": "mp-icon-creator",
    "kind": "skill",
    "name": "Icon Creator",
    "vendor": "Community · Agent, command & skill · ultrathinker/icon-creator",
    "description": "Turn a plain-language app description, or your own image file, into a finished cross-platform icon set: reviewed at real sizes through headless-browser renders, exported as Windows .ico, macOS .icns, the Linux hicolor tree, web favicons and master files.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-icon-creator",
      "name": "Icon Creator",
      "description": "Turn a plain-language app description, or your own image file, into a finished cross-platform icon set: reviewed at real sizes through headless-browser renders, exported as Windows .ico, macOS .icns, the Linux hicolor tree, web favicons and",
      "instructions": "Apply the \"Icon Creator\" plugin skill (ultrathinker/icon-creator · Agent, command & skill): Turn a plain-language app description, or your own image file, into a finished cross-platform icon set: reviewed at real sizes through headless-browser renders, exported as Windows .ico, macOS .icns, the Linux hicolor tree, web favicons and master files.",
      "enabled": true
    }
  },
  {
    "key": "mp-devil-advocate",
    "kind": "skill",
    "name": "devil-advocate",
    "vendor": "Community · Agent, command & skill · hadicancatak-coder/devils-advocate",
    "description": "Play devil's advocate on a decision before you commit. A cold-context adversary returns one kill shot, three ranked attacks each with a check you can run in under an hour, the cheaper alternative, and a probability you're wrong. You answer with evidence or concede, then a forced verdict. For rewrites, budget moves, launches, and any call that is expensive to reverse.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-devil-advocate",
      "name": "devil-advocate",
      "description": "Play devil's advocate on a decision before you commit. A cold-context adversary returns one kill shot, three ranked attacks each with a check you can run in under an hour, the cheaper alternative, and a probability you're wrong. You answer ",
      "instructions": "Apply the \"devil-advocate\" plugin skill (hadicancatak-coder/devils-advocate · Agent, command & skill): Play devil's advocate on a decision before you commit. A cold-context adversary returns one kill shot, three ranked attacks each with a check you can run in under an hour, the cheaper alternative, and a probability you're wrong. You answer with evidence or concede, then a forced verdict. For rewrites, budget moves, launches, and any call that is expensive to reverse.",
      "enabled": true
    }
  },
  {
    "key": "mp-sales-skills-by-arrows",
    "kind": "skill",
    "name": "Sales Skills by Arrows",
    "vendor": "Community · Skills · arrowshq/arrows-sales-skills",
    "description": "Learns how you sell from your own calls, emails, and CRM, then runs your daily brief, pre-call prep, and post-call follow-ups in your voice. Free, from Arrows.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-sales-skills-by-arrows",
      "name": "Sales Skills by Arrows",
      "description": "Learns how you sell from your own calls, emails, and CRM, then runs your daily brief, pre-call prep, and post-call follow-ups in your voice. Free, from Arrows.",
      "instructions": "Apply the \"Sales Skills by Arrows\" plugin skill (arrowshq/arrows-sales-skills · Skills): Learns how you sell from your own calls, emails, and CRM, then runs your daily brief, pre-call prep, and post-call follow-ups in your voice. Free, from Arrows.",
      "enabled": true
    }
  },
  {
    "key": "mp-teamcity-cli",
    "kind": "skill",
    "name": "teamcity-cli",
    "vendor": "Skills · jetbrains/teamcity-cli",
    "description": "Agent skill for interacting with TeamCity CI/CD using the teamcity CLI. Enables Claude to explore builds, view logs, start jobs, manage queues, agents, and more.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-teamcity-cli",
      "name": "teamcity-cli",
      "description": "Agent skill for interacting with TeamCity CI/CD using the teamcity CLI. Enables Claude to explore builds, view logs, start jobs, manage queues, agents, and more.",
      "instructions": "Apply the \"teamcity-cli\" plugin skill (jetbrains/teamcity-cli · Skills): Agent skill for interacting with TeamCity CI/CD using the teamcity CLI. Enables Claude to explore builds, view logs, start jobs, manage queues, agents, and more.",
      "enabled": true
    }
  },
  {
    "key": "mp-job-hunt-hq",
    "kind": "skill",
    "name": "Job Hunt HQ",
    "vendor": "Community · Skills · zaridan/job-hunt-hq",
    "description": "A complete local-first job-hunt system: a kanban tracker app that lives in your own folder, plus skills that find matching openings, monitor your email for replies, tailor your resume and cover letter per role, and keep your application materials organized.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-job-hunt-hq",
      "name": "Job Hunt HQ",
      "description": "A complete local-first job-hunt system: a kanban tracker app that lives in your own folder, plus skills that find matching openings, monitor your email for replies, tailor your resume and cover letter per role, and keep your application mat",
      "instructions": "Apply the \"Job Hunt HQ\" plugin skill (zaridan/job-hunt-hq · Skills): A complete local-first job-hunt system: a kanban tracker app that lives in your own folder, plus skills that find matching openings, monitor your email for replies, tailor your resume and cover letter per role, and keep your application materials organized.",
      "enabled": true
    }
  },
  {
    "key": "mp-designs-drift",
    "kind": "skill",
    "name": "designs-drift",
    "vendor": "Community · Hook, agent & skills · ihlamury/design-drift",
    "description": "Lock your design system, prevent drift. 121 brands. Enforces constraints on every UI write via PostToolUse hooks. Powered by ihlamury/design-skills + VoltAgent/awesome-design-md.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-designs-drift",
      "name": "designs-drift",
      "description": "Lock your design system, prevent drift. 121 brands. Enforces constraints on every UI write via PostToolUse hooks. Powered by ihlamury/design-skills + VoltAgent/awesome-design-md.",
      "instructions": "Apply the \"designs-drift\" plugin skill (ihlamury/design-drift · Hook, agent & skills): Lock your design system, prevent drift. 121 brands. Enforces constraints on every UI write via PostToolUse hooks. Powered by ihlamury/design-skills + VoltAgent/awesome-design-md.",
      "enabled": true
    }
  },
  {
    "key": "mp-scout",
    "kind": "skill",
    "name": "scout",
    "vendor": "Community · Hooks, connector & skills · shidoyu/scout",
    "description": "Web research plugin that thinks before it searches. Query design, multi-engine search, privacy-aware fetching.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-scout",
      "name": "scout",
      "description": "Web research plugin that thinks before it searches. Query design, multi-engine search, privacy-aware fetching.",
      "instructions": "Apply the \"scout\" plugin skill (shidoyu/scout · Hooks, connector & skills): Web research plugin that thinks before it searches. Query design, multi-engine search, privacy-aware fetching.",
      "enabled": true
    }
  },
  {
    "key": "mp-wordpress-devkit",
    "kind": "skill",
    "name": "WordPress DevKit",
    "vendor": "Community · Agents & skills · mjbae/novel-studio",
    "description": "Practical WordPress workflows for secure plugin and theme scaffolds, fatal-error diagnosis, Gutenberg blocks, safe migrations, and release checks. Hooks, agents, commands & skills mohitkale/wordpress-devkit novel-studio Community AI 웹소설 창작 하네스. 18개 전문 에이전트와 10개 스킬로 기획→설계→집필→윤문→재작성 전 과정을 자동화. Web novel creation harness with end-to-end automation from planning to publishing.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-wordpress-devkit",
      "name": "WordPress DevKit",
      "description": "Practical WordPress workflows for secure plugin and theme scaffolds, fatal-error diagnosis, Gutenberg blocks, safe migrations, and release checks. Hooks, agents, commands & skills mohitkale/wordpress-devkit novel-studio Community AI 웹소설 창작 ",
      "instructions": "Apply the \"WordPress DevKit\" plugin skill (mjbae/novel-studio · Agents & skills): Practical WordPress workflows for secure plugin and theme scaffolds, fatal-error diagnosis, Gutenberg blocks, safe migrations, and release checks. Hooks, agents, commands & skills mohitkale/wordpress-devkit novel-studio Community AI 웹소설 창작 하네스. 18개 전문 에이전트와 10개 스킬로 기획→설계→집필→윤문→재작성 전 과정을 자동화. Web novel creation harness with end-to-end automation from planning to publishing.",
      "enabled": true
    }
  },
  {
    "key": "mp-pdf-to-excel",
    "kind": "skill",
    "name": "Pdf To Excel",
    "vendor": "Community · Skill · cavada76/pdf-to-excel",
    "description": "Convert PDF to Excel: extract tables from bank statements, invoices and reports into a clean .xlsx with real numbers, dates and merged multi-page tables.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-pdf-to-excel",
      "name": "Pdf To Excel",
      "description": "Convert PDF to Excel: extract tables from bank statements, invoices and reports into a clean .xlsx with real numbers, dates and merged multi-page tables.",
      "instructions": "Apply the \"Pdf To Excel\" plugin skill (cavada76/pdf-to-excel · Skill): Convert PDF to Excel: extract tables from bank statements, invoices and reports into a clean .xlsx with real numbers, dates and merged multi-page tables.",
      "enabled": true
    }
  },
  {
    "key": "mp-smooth-ux",
    "kind": "skill",
    "name": "Smooth UX",
    "vendor": "Community · Skill · thinhledev/smooth-ux",
    "description": "Make a web app feel responsive: every click answers (pressed, busy, done), optimistic UI with revert, content-shaped skeletons, instant route feedback and cheap motion. For React and Next.js front ends.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-smooth-ux",
      "name": "Smooth UX",
      "description": "Make a web app feel responsive: every click answers (pressed, busy, done), optimistic UI with revert, content-shaped skeletons, instant route feedback and cheap motion. For React and Next.js front ends.",
      "instructions": "Apply the \"Smooth UX\" plugin skill (thinhledev/smooth-ux · Skill): Make a web app feel responsive: every click answers (pressed, busy, done), optimistic UI with revert, content-shaped skeletons, instant route feedback and cheap motion. For React and Next.js front ends.",
      "enabled": true
    }
  },
  {
    "key": "mp-code-graph",
    "kind": "skill",
    "name": "code-graph",
    "vendor": "Community · Skill · jsnavarroc/code-graph",
    "description": "Builds a hybrid code graph for understanding a complex subsystem - AST extracts structure automatically, you read the code and curate meaning, and it renders as a self-contained HTML viewer.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-code-graph",
      "name": "code-graph",
      "description": "Builds a hybrid code graph for understanding a complex subsystem - AST extracts structure automatically, you read the code and curate meaning, and it renders as a self-contained HTML viewer.",
      "instructions": "Apply the \"code-graph\" plugin skill (jsnavarroc/code-graph · Skill): Builds a hybrid code graph for understanding a complex subsystem - AST extracts structure automatically, you read the code and curate meaning, and it renders as a self-contained HTML viewer.",
      "enabled": true
    }
  },
  {
    "key": "mp-the-hard-half",
    "kind": "skill",
    "name": "The Hard Half",
    "vendor": "Community · Skills · mmoranodevelop/hard-half",
    "description": "Skills for the hard half of professional work: the decisions, delivery, communication, and judgment that writing code never was. First-principles attack on stuck problems, plus the operating disciplines for strategy, deals, accounts, projects, and rooms that decide.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-the-hard-half",
      "name": "The Hard Half",
      "description": "Skills for the hard half of professional work: the decisions, delivery, communication, and judgment that writing code never was. First-principles attack on stuck problems, plus the operating disciplines for strategy, deals, accounts, projec",
      "instructions": "Apply the \"The Hard Half\" plugin skill (mmoranodevelop/hard-half · Skills): Skills for the hard half of professional work: the decisions, delivery, communication, and judgment that writing code never was. First-principles attack on stuck problems, plus the operating disciplines for strategy, deals, accounts, projects, and rooms that decide.",
      "enabled": true
    }
  },
  {
    "key": "mp-customer-success-churn-and-qbrs",
    "kind": "skill",
    "name": "Customer Success: Churn and QBRs",
    "vendor": "Community · Skills · shashwatgtm/b2b-customer-success",
    "description": "For B2B customer success managers: decide which accounts are at risk of churn and why, what to show in a QBR, how to onboard a new customer, when to pitch an upsell and how to save a renewal. Give it your notes, a CRM export or a plain conversation; get health scores, plans, review briefs and conversation guides. Built on Helix's GUARD method.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-customer-success-churn-and-qbrs",
      "name": "Customer Success: Churn and QBRs",
      "description": "For B2B customer success managers: decide which accounts are at risk of churn and why, what to show in a QBR, how to onboard a new customer, when to pitch an upsell and how to save a renewal. Give it your notes, a CRM export or a plain conv",
      "instructions": "Apply the \"Customer Success: Churn and QBRs\" plugin skill (shashwatgtm/b2b-customer-success · Skills): For B2B customer success managers: decide which accounts are at risk of churn and why, what to show in a QBR, how to onboard a new customer, when to pitch an upsell and how to save a renewal. Give it your notes, a CRM export or a plain conversation; get health scores, plans, review briefs and conversation guides. Built on Helix's GUARD method.",
      "enabled": true
    }
  },
  {
    "key": "mp-thesis-examiner",
    "kind": "skill",
    "name": "Thesis Examiner",
    "vendor": "Community · Agent & skill · ma-abuelmagd/thesis-examiner",
    "description": "Universal thesis-defense examiner: exhaustive viva question bank, model answers, grading kit, optional slides cross-examination, and a live two-way defense console in your browser.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-thesis-examiner",
      "name": "Thesis Examiner",
      "description": "Universal thesis-defense examiner: exhaustive viva question bank, model answers, grading kit, optional slides cross-examination, and a live two-way defense console in your browser.",
      "instructions": "Apply the \"Thesis Examiner\" plugin skill (ma-abuelmagd/thesis-examiner · Agent & skill): Universal thesis-defense examiner: exhaustive viva question bank, model answers, grading kit, optional slides cross-examination, and a live two-way defense console in your browser.",
      "enabled": true
    }
  },
  {
    "key": "mp-hasdata",
    "kind": "skill",
    "name": "HasData",
    "vendor": "Community · Commands & skills · hasdata/hasdata-claude-plugin",
    "description": "Real-time web data in Claude Code, with dedicated APIs returning structured JSON for search, e-commerce, real estate, local business, jobs, travel and social, plus scraping any URL to markdown or AI-extracted fields. Ships slash commands for local lead lists, cross-retailer price comparison and B2B company enrichment.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-hasdata",
      "name": "HasData",
      "description": "Real-time web data in Claude Code, with dedicated APIs returning structured JSON for search, e-commerce, real estate, local business, jobs, travel and social, plus scraping any URL to markdown or AI-extracted fields. Ships slash commands fo",
      "instructions": "Apply the \"HasData\" plugin skill (hasdata/hasdata-claude-plugin · Commands & skills): Real-time web data in Claude Code, with dedicated APIs returning structured JSON for search, e-commerce, real estate, local business, jobs, travel and social, plus scraping any URL to markdown or AI-extracted fields. Ships slash commands for local lead lists, cross-retailer price comparison and B2B company enrichment.",
      "enabled": true
    }
  },
  {
    "key": "mp-read-aloud",
    "kind": "skill",
    "name": "read-aloud",
    "vendor": "Community · Hook & skills · michaelpgifford/claude-read-aloud",
    "description": "Read Claude's replies aloud — free system voices out of the box, premium voices (Speechify, ElevenLabs, OpenAI) with your own API key. Chunked playback starts speaking in seconds, even on long replies.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-read-aloud",
      "name": "read-aloud",
      "description": "Read Claude's replies aloud — free system voices out of the box, premium voices (Speechify, ElevenLabs, OpenAI) with your own API key. Chunked playback starts speaking in seconds, even on long replies.",
      "instructions": "Apply the \"read-aloud\" plugin skill (michaelpgifford/claude-read-aloud · Hook & skills): Read Claude's replies aloud — free system voices out of the box, premium voices (Speechify, ElevenLabs, OpenAI) with your own API key. Chunked playback starts speaking in seconds, even on long replies.",
      "enabled": true
    }
  },
  {
    "key": "mp-citation-needed",
    "kind": "skill",
    "name": "Citation Needed",
    "vendor": "Community · Hook & skill · aliradid/citation-needed",
    "description": "No claim without a receipt. Verifies every factual claim in a draft against live sources and returns an evidence ledger. Never silently rewrites.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-citation-needed",
      "name": "Citation Needed",
      "description": "No claim without a receipt. Verifies every factual claim in a draft against live sources and returns an evidence ledger. Never silently rewrites.",
      "instructions": "Apply the \"Citation Needed\" plugin skill (aliradid/citation-needed · Hook & skill): No claim without a receipt. Verifies every factual claim in a draft against live sources and returns an evidence ledger. Never silently rewrites.",
      "enabled": true
    }
  },
  {
    "key": "mp-ayrshare-unified-social-media-api-for-ai-agents",
    "kind": "skill",
    "name": "Ayrshare - Unified Social Media API for AI Agents",
    "vendor": "Community · Hook & skills · nykooi1/vibe-wise",
    "description": "The unified social media API for AI agents. Publish, schedule, and analyze across 13+ networks from Claude Code, with post history for brand voice and content validation against each platform's rules before every post. Hook, agents, command, connector & skills ayrshare/ayrshare-social-media-api-claude-plugin Vibe Wise Community You build. AI writes. Learn how to build software while Claude writes the code.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ayrshare-unified-social-media-api-for-ai-agents",
      "name": "Ayrshare - Unified Social Media API for AI Agents",
      "description": "The unified social media API for AI agents. Publish, schedule, and analyze across 13+ networks from Claude Code, with post history for brand voice and content validation against each platform's rules before every post. Hook, agents, command",
      "instructions": "Apply the \"Ayrshare - Unified Social Media API for AI Agents\" plugin skill (nykooi1/vibe-wise · Hook & skills): The unified social media API for AI agents. Publish, schedule, and analyze across 13+ networks from Claude Code, with post history for brand voice and content validation against each platform's rules before every post. Hook, agents, command, connector & skills ayrshare/ayrshare-social-media-api-claude-plugin Vibe Wise Community You build. AI writes. Learn how to build software while Claude writes the code.",
      "enabled": true
    }
  },
  {
    "key": "mp-unifapi",
    "kind": "skill",
    "name": "UnifAPI",
    "vendor": "Community · Connector & skills · unifapi-agent/skills",
    "description": "Marketing agents and public-data skills for Claude, Codex, and any MCP client. Read-only research over UnifAPI's SEO, social, local, and AI-visibility APIs.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-unifapi",
      "name": "UnifAPI",
      "description": "Marketing agents and public-data skills for Claude, Codex, and any MCP client. Read-only research over UnifAPI's SEO, social, local, and AI-visibility APIs.",
      "instructions": "Apply the \"UnifAPI\" plugin skill (unifapi-agent/skills · Connector & skills): Marketing agents and public-data skills for Claude, Codex, and any MCP client. Read-only research over UnifAPI's SEO, social, local, and AI-visibility APIs.",
      "enabled": true
    }
  },
  {
    "key": "mp-nickture-skills-for-interface-polish-russian-copy-and-ai",
    "kind": "skill",
    "name": "Nickture Skills for interface polish, Russian copy and AI deslop",
    "vendor": "Community · Skills · nickture/skills",
    "description": "Checkable rules for interface design and for Russian text. The agent applies them when it edits UI or copy and reviews finished work against them, including the signs of AI-generated design and writing. The rules are in Russian, and the interface skill works for an interface in any language.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-nickture-skills-for-interface-polish-russian-copy-and-ai",
      "name": "Nickture Skills for interface polish, Russian copy and AI deslop",
      "description": "Checkable rules for interface design and for Russian text. The agent applies them when it edits UI or copy and reviews finished work against them, including the signs of AI-generated design and writing. The rules are in Russian, and the int",
      "instructions": "Apply the \"Nickture Skills for interface polish, Russian copy and AI deslop\" plugin skill (nickture/skills · Skills): Checkable rules for interface design and for Russian text. The agent applies them when it edits UI or copy and reviews finished work against them, including the signs of AI-generated design and writing. The rules are in Russian, and the interface skill works for an interface in any language.",
      "enabled": true
    }
  },
  {
    "key": "mp-ploxs-presentations",
    "kind": "skill",
    "name": "Ploxs Presentations",
    "vendor": "Community · Connector & skill · vipinsanthosh/ploxs-presentations-plugin",
    "description": "Create and edit designed Google Slides decks with Ploxs, including agent-authored HTML frames.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ploxs-presentations",
      "name": "Ploxs Presentations",
      "description": "Create and edit designed Google Slides decks with Ploxs, including agent-authored HTML frames.",
      "instructions": "Apply the \"Ploxs Presentations\" plugin skill (vipinsanthosh/ploxs-presentations-plugin · Connector & skill): Create and edit designed Google Slides decks with Ploxs, including agent-authored HTML frames.",
      "enabled": true
    }
  },
  {
    "key": "mp-coding-agent-skills",
    "kind": "skill",
    "name": "coding-agent-skills",
    "vendor": "Community · Commands & skills · mhihasan/coding-agent-skills",
    "description": "Skills for coding agents: software craft (clean architecture, DDD, design patterns, pragmatic engineering) and an agentic dev workflow (ticket fetching, planning, task generation, TDD implementation, and code review).",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-coding-agent-skills",
      "name": "coding-agent-skills",
      "description": "Skills for coding agents: software craft (clean architecture, DDD, design patterns, pragmatic engineering) and an agentic dev workflow (ticket fetching, planning, task generation, TDD implementation, and code review).",
      "instructions": "Apply the \"coding-agent-skills\" plugin skill (mhihasan/coding-agent-skills · Commands & skills): Skills for coding agents: software craft (clean architecture, DDD, design patterns, pragmatic engineering) and an agentic dev workflow (ticket fetching, planning, task generation, TDD implementation, and code review).",
      "enabled": true
    }
  },
  {
    "key": "mp-infrastructure-change-readiness",
    "kind": "skill",
    "name": "Infrastructure change readiness",
    "vendor": "Community · Agents & skill · youdede/toolkit",
    "description": "Plan a staged infrastructure change and independently review lifecycle, blast-radius, and recovery evidence.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-infrastructure-change-readiness",
      "name": "Infrastructure change readiness",
      "description": "Plan a staged infrastructure change and independently review lifecycle, blast-radius, and recovery evidence.",
      "instructions": "Apply the \"Infrastructure change readiness\" plugin skill (youdede/toolkit · Agents & skill): Plan a staged infrastructure change and independently review lifecycle, blast-radius, and recovery evidence.",
      "enabled": true
    }
  },
  {
    "key": "mp-streamline-icons",
    "kind": "skill",
    "name": "Streamline Icons",
    "vendor": "Community · Connector & skill · webalys-hq/agent-plugins",
    "description": "Insert PNG and SVG icons, illustrations, elements and emojis from Streamline, plus open-source sets like Lucide, Heroicons, Phosphor and Font Awesome.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-streamline-icons",
      "name": "Streamline Icons",
      "description": "Insert PNG and SVG icons, illustrations, elements and emojis from Streamline, plus open-source sets like Lucide, Heroicons, Phosphor and Font Awesome.",
      "instructions": "Apply the \"Streamline Icons\" plugin skill (webalys-hq/agent-plugins · Connector & skill): Insert PNG and SVG icons, illustrations, elements and emojis from Streamline, plus open-source sets like Lucide, Heroicons, Phosphor and Font Awesome.",
      "enabled": true
    }
  },
  {
    "key": "mp-positioning-gtm-and-deal-strategy",
    "kind": "skill",
    "name": "Positioning, GTM and Deal Strategy",
    "vendor": "Community · Skills · shashwatgtm/gtm-claude-skills",
    "description": "For B2B founders, CMOs, product marketers and sellers: decide which go-to-market motion should lead (product-led, sales-led, partner or community), which category to own, what your core message is, and whether a live deal is on track and what to do next. Give it your product, buyers, stage and market, or your own deal facts; get the four motions scored, a positioning and message hierarchy, vague AI prompts made specific, and, from the four Deal Execution skills, a deal health score, a close",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-positioning-gtm-and-deal-strategy",
      "name": "Positioning, GTM and Deal Strategy",
      "description": "For B2B founders, CMOs, product marketers and sellers: decide which go-to-market motion should lead (product-led, sales-led, partner or community), which category to own, what your core message is, and whether a live deal is on track and wh",
      "instructions": "Apply the \"Positioning, GTM and Deal Strategy\" plugin skill (shashwatgtm/gtm-claude-skills · Skills): For B2B founders, CMOs, product marketers and sellers: decide which go-to-market motion should lead (product-led, sales-led, partner or community), which category to own, what your core message is, and whether a live deal is on track and what to do next. Give it your product, buyers, stage and market, or your own deal facts; get the four motions scored, a positioning and message hierarchy, vague AI prompts made specific, and, from the four Deal Execution skills, a deal health score, a close",
      "enabled": true
    }
  },
  {
    "key": "mp-month-end-closer",
    "kind": "skill",
    "name": "month-end-closer",
    "vendor": "Agent & skills · anthropics/financial-services",
    "description": "Accruals, roll-forwards, variance commentary",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-month-end-closer",
      "name": "month-end-closer",
      "description": "Accruals, roll-forwards, variance commentary",
      "instructions": "Apply the \"month-end-closer\" plugin skill (anthropics/financial-services · Agent & skills): Accruals, roll-forwards, variance commentary",
      "enabled": true
    }
  },
  {
    "key": "mp-customer-io",
    "kind": "skill",
    "name": "Customer.io",
    "vendor": "Connector & skill · customerio/claude-plugin",
    "description": "Connect Claude to Customer.io with the official MCP connector: build and analyze automations, segments and profiles in Journeys, draft Design Studio emails, add the SDKs to your apps, and set up integrations with your data warehouse, CRM and other tools. New to Customer.io? Create your account while you connect.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-customer-io",
      "name": "Customer.io",
      "description": "Connect Claude to Customer.io with the official MCP connector: build and analyze automations, segments and profiles in Journeys, draft Design Studio emails, add the SDKs to your apps, and set up integrations with your data warehouse, CRM an",
      "instructions": "Apply the \"Customer.io\" plugin skill (customerio/claude-plugin · Connector & skill): Connect Claude to Customer.io with the official MCP connector: build and analyze automations, segments and profiles in Journeys, draft Design Studio emails, add the SDKs to your apps, and set up integrations with your data warehouse, CRM and other tools. New to Customer.io? Create your account while you connect.",
      "enabled": true
    }
  },
  {
    "key": "mp-jp-web-design-guardrails",
    "kind": "skill",
    "name": "jp-web-design-guardrails",
    "vendor": "Community · Skill · mrslbt/jp-web-design-guardrails",
    "description": "Build Japanese-ready web interfaces with correct CJK typography, cultural UI patterns, and localization best practices. Covers font stacks, line-height, kinsoku shori, vertical text, form design (furigana, postal codes, Imperial era dates), honorific-aware UX copy, seasonal color themes, accessibility (JIS X 8341-3), and production-ready CSS snippets.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-jp-web-design-guardrails",
      "name": "jp-web-design-guardrails",
      "description": "Build Japanese-ready web interfaces with correct CJK typography, cultural UI patterns, and localization best practices. Covers font stacks, line-height, kinsoku shori, vertical text, form design (furigana, postal codes, Imperial era dates),",
      "instructions": "Apply the \"jp-web-design-guardrails\" plugin skill (mrslbt/jp-web-design-guardrails · Skill): Build Japanese-ready web interfaces with correct CJK typography, cultural UI patterns, and localization best practices. Covers font stacks, line-height, kinsoku shori, vertical text, form design (furigana, postal codes, Imperial era dates), honorific-aware UX copy, seasonal color themes, accessibility (JIS X 8341-3), and production-ready CSS snippets.",
      "enabled": true
    }
  },
  {
    "key": "mp-lark",
    "kind": "skill",
    "name": "lark",
    "vendor": "Community · Local MCP server & skills · moca-love/claude-code-lark",
    "description": "Lark (Larksuite / Feishu) channel for Claude Code — messaging bridge with built-in access control. Manage pairing, allowlists, and policy via /lark:access.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-lark",
      "name": "lark",
      "description": "Lark (Larksuite / Feishu) channel for Claude Code — messaging bridge with built-in access control. Manage pairing, allowlists, and policy via /lark:access.",
      "instructions": "Apply the \"lark\" plugin skill (moca-love/claude-code-lark · Local MCP server & skills): Lark (Larksuite / Feishu) channel for Claude Code — messaging bridge with built-in access control. Manage pairing, allowlists, and policy via /lark:access.",
      "enabled": true
    }
  },
  {
    "key": "mp-code-review",
    "kind": "skill",
    "name": "Code Review",
    "vendor": "Community · Skill · 16urls/code-review-plugin",
    "description": "AI-powered code review skill for Claude Code. Auto-detects git diff and produces a structured Markdown report with severity-tagged findings and fix snippets.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-code-review",
      "name": "Code Review",
      "description": "AI-powered code review skill for Claude Code. Auto-detects git diff and produces a structured Markdown report with severity-tagged findings and fix snippets.",
      "instructions": "Apply the \"Code Review\" plugin skill (16urls/code-review-plugin · Skill): AI-powered code review skill for Claude Code. Auto-detects git diff and produces a structured Markdown report with severity-tagged findings and fix snippets.",
      "enabled": true
    }
  },
  {
    "key": "mp-excalidraw-plugin",
    "kind": "skill",
    "name": "excalidraw-plugin",
    "vendor": "Community · Agent, command & skill · yogsma/excalidraw-plugin",
    "description": "Generate architecture diagrams as Excalidraw files from natural language",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-excalidraw-plugin",
      "name": "excalidraw-plugin",
      "description": "Generate architecture diagrams as Excalidraw files from natural language",
      "instructions": "Apply the \"excalidraw-plugin\" plugin skill (yogsma/excalidraw-plugin · Agent, command & skill): Generate architecture diagrams as Excalidraw files from natural language",
      "enabled": true
    }
  },
  {
    "key": "mp-homelab-docker-ops",
    "kind": "skill",
    "name": "Homelab Docker Ops",
    "vendor": "Community · Skill · bruiserb0z/jarvis-skills",
    "description": "Run, fix and update other people's containers on a small self-hosted Docker host (a home lab or small office, with or without Portainer and Compose) without the quiet failures: data that dies with the container, containers that cannot find each other, scheduled containers, logs that grow for ever, and images that cannot be reproduced.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-homelab-docker-ops",
      "name": "Homelab Docker Ops",
      "description": "Run, fix and update other people's containers on a small self-hosted Docker host (a home lab or small office, with or without Portainer and Compose) without the quiet failures: data that dies with the container, containers that cannot find ",
      "instructions": "Apply the \"Homelab Docker Ops\" plugin skill (bruiserb0z/jarvis-skills · Skill): Run, fix and update other people's containers on a small self-hosted Docker host (a home lab or small office, with or without Portainer and Compose) without the quiet failures: data that dies with the container, containers that cannot find each other, scheduled containers, logs that grow for ever, and images that cannot be reproduced.",
      "enabled": true
    }
  },
  {
    "key": "mp-contratos-civiles-y-mercantiles",
    "kind": "skill",
    "name": "Contratos Civiles y Mercantiles",
    "vendor": "Community · Connectors & skills · derechovirtual/jurisprudenciator",
    "description": "Contratos civiles y mercantiles para despachos en España: redacción de los contratos más habituales (compraventa y arras, arrendamientos de vivienda y de local, servicios, obra, préstamo, agencia, distribución y franquicia, pacto de socios, compraventa de participaciones, confidencialidad, propiedad intelectual y encargo de tratamiento), revisión con semáforo de riesgos, negociación con contrapropuesta y reclamaciones por incumplimiento (requerimiento, resolución, vicios ocultos, monitorio y",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-contratos-civiles-y-mercantiles",
      "name": "Contratos Civiles y Mercantiles",
      "description": "Contratos civiles y mercantiles para despachos en España: redacción de los contratos más habituales (compraventa y arras, arrendamientos de vivienda y de local, servicios, obra, préstamo, agencia, distribución y franquicia, pacto de socios,",
      "instructions": "Apply the \"Contratos Civiles y Mercantiles\" plugin skill (derechovirtual/jurisprudenciator · Connectors & skills): Contratos civiles y mercantiles para despachos en España: redacción de los contratos más habituales (compraventa y arras, arrendamientos de vivienda y de local, servicios, obra, préstamo, agencia, distribución y franquicia, pacto de socios, compraventa de participaciones, confidencialidad, propiedad intelectual y encargo de tratamiento), revisión con semáforo de riesgos, negociación con contrapropuesta y reclamaciones por incumplimiento (requerimiento, resolución, vicios ocultos, monitorio y",
      "enabled": true
    }
  },
  {
    "key": "mp-agentic-user-research-at-scale",
    "kind": "skill",
    "name": "Agentic user research at scale",
    "vendor": "Community · Commands, connector & skills · usermuse/em-plugin",
    "description": "Product-management skills grounded in real customer evidence. Feature specs, dev plans, customer research, gap analysis, and PR reviews backed by verbatim customer quotes with source links via the Evermuse MCP.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-agentic-user-research-at-scale",
      "name": "Agentic user research at scale",
      "description": "Product-management skills grounded in real customer evidence. Feature specs, dev plans, customer research, gap analysis, and PR reviews backed by verbatim customer quotes with source links via the Evermuse MCP.",
      "instructions": "Apply the \"Agentic user research at scale\" plugin skill (usermuse/em-plugin · Commands, connector & skills): Product-management skills grounded in real customer evidence. Feature specs, dev plans, customer research, gap analysis, and PR reviews backed by verbatim customer quotes with source links via the Evermuse MCP.",
      "enabled": true
    }
  },
  {
    "key": "mp-upload-post",
    "kind": "skill",
    "name": "Upload-Post",
    "vendor": "Community · Agents, connector & skills · upload-post/upload-post-plugin",
    "description": "Publish and schedule posts to TikTok, Instagram, YouTube, LinkedIn, X and 17 more platforms from Claude. Turn long videos into shorts, reply to comments, run Instagram comment-to-DM funnels and track analytics. One-click OAuth, free plan with no credit card.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-upload-post",
      "name": "Upload-Post",
      "description": "Publish and schedule posts to TikTok, Instagram, YouTube, LinkedIn, X and 17 more platforms from Claude. Turn long videos into shorts, reply to comments, run Instagram comment-to-DM funnels and track analytics. One-click OAuth, free plan wi",
      "instructions": "Apply the \"Upload-Post\" plugin skill (upload-post/upload-post-plugin · Agents, connector & skills): Publish and schedule posts to TikTok, Instagram, YouTube, LinkedIn, X and 17 more platforms from Claude. Turn long videos into shorts, reply to comments, run Instagram comment-to-DM funnels and track analytics. One-click OAuth, free plan with no credit card.",
      "enabled": true
    }
  },
  {
    "key": "mp-go-to-market-planner",
    "kind": "skill",
    "name": "Go-to-Market Planner",
    "vendor": "Community · Agents, connectors & skills · revops-studio/claude-cowork-gtm-planner-plugin",
    "description": "Build a defensible go-to-market plan — positioning, demand engines and a 90-day roadmap — through five gated decisions, with open questions instead of invented data.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-go-to-market-planner",
      "name": "Go-to-Market Planner",
      "description": "Build a defensible go-to-market plan — positioning, demand engines and a 90-day roadmap — through five gated decisions, with open questions instead of invented data.",
      "instructions": "Apply the \"Go-to-Market Planner\" plugin skill (revops-studio/claude-cowork-gtm-planner-plugin · Agents, connectors & skills): Build a defensible go-to-market plan — positioning, demand engines and a 90-day roadmap — through five gated decisions, with open questions instead of invented data.",
      "enabled": true
    }
  },
  {
    "key": "mp-axe-accessibility",
    "kind": "skill",
    "name": "Axe Accessibility",
    "vendor": "Local MCP server & skills · dequelabs/axe-accessibility",
    "description": "Deque's accessibility toolkit for coding agents. Get accessible UI effortlessly - your agent builds, tests, and remediates accessibility in the loop, so it's never a separate, manual chore. Currently powers the Axe MCP Server scan -> remediate -> verify workflow, including keyboard guided tests; expanding over time.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-axe-accessibility",
      "name": "Axe Accessibility",
      "description": "Deque's accessibility toolkit for coding agents. Get accessible UI effortlessly - your agent builds, tests, and remediates accessibility in the loop, so it's never a separate, manual chore. Currently powers the Axe MCP Server scan -> remedi",
      "instructions": "Apply the \"Axe Accessibility\" plugin skill (dequelabs/axe-accessibility · Local MCP server & skills): Deque's accessibility toolkit for coding agents. Get accessible UI effortlessly - your agent builds, tests, and remediates accessibility in the loop, so it's never a separate, manual chore. Currently powers the Axe MCP Server scan -> remediate -> verify workflow, including keyboard guided tests; expanding over time.",
      "enabled": true
    }
  },
  {
    "key": "mp-everwrite",
    "kind": "skill",
    "name": "Everwrite",
    "vendor": "Community · Skill · m4bwav/everwrite",
    "description": "Makes prose read as written by a person: removes AI writing tells (dashes, stock words, not-X-but-Y contrasts, staged setups, inflated significance, chatbot residue), keeps sentences readable, and checks the result with a bundled stdlib script instead of a reread. Evergreen: it re-researches the signs of AI writing on a schedule and carries the evals that prove it works.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-everwrite",
      "name": "Everwrite",
      "description": "Makes prose read as written by a person: removes AI writing tells (dashes, stock words, not-X-but-Y contrasts, staged setups, inflated significance, chatbot residue), keeps sentences readable, and checks the result with a bundled stdlib scr",
      "instructions": "Apply the \"Everwrite\" plugin skill (m4bwav/everwrite · Skill): Makes prose read as written by a person: removes AI writing tells (dashes, stock words, not-X-but-Y contrasts, staged setups, inflated significance, chatbot residue), keeps sentences readable, and checks the result with a bundled stdlib script instead of a reread. Evergreen: it re-researches the signs of AI writing on a schedule and carries the evals that prove it works.",
      "enabled": true
    }
  },
  {
    "key": "mp-snagly",
    "kind": "skill",
    "name": "Snagly",
    "vendor": "Community · Skills · softwaretestingtrends/snagly",
    "description": "Web QA testing skills for AI coding agents — browser flows, accessibility, visual regression, performance, SEO, i18n, bug triage, and Jira filing, driven by Playwright.",
    "brandId": "atlassian",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-snagly",
      "name": "Snagly",
      "description": "Web QA testing skills for AI coding agents — browser flows, accessibility, visual regression, performance, SEO, i18n, bug triage, and Jira filing, driven by Playwright.",
      "instructions": "Apply the \"Snagly\" plugin skill (softwaretestingtrends/snagly · Skills): Web QA testing skills for AI coding agents — browser flows, accessibility, visual regression, performance, SEO, i18n, bug triage, and Jira filing, driven by Playwright.",
      "enabled": true
    }
  },
  {
    "key": "mp-prompt-coach",
    "kind": "skill",
    "name": "Prompt Coach",
    "vendor": "Community · Agent & skill · msathiyakeerthi/claude-code-prompt-coach",
    "description": "A Claude Code subagent that reviews your rough request, learns your project, keeps a living project brief, and writes a best-practice prompt with context, scope, and verification.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-prompt-coach",
      "name": "Prompt Coach",
      "description": "A Claude Code subagent that reviews your rough request, learns your project, keeps a living project brief, and writes a best-practice prompt with context, scope, and verification.",
      "instructions": "Apply the \"Prompt Coach\" plugin skill (msathiyakeerthi/claude-code-prompt-coach · Agent & skill): A Claude Code subagent that reviews your rough request, learns your project, keeps a living project brief, and writes a best-practice prompt with context, scope, and verification.",
      "enabled": true
    }
  },
  {
    "key": "mp-howtotalk",
    "kind": "skill",
    "name": "howtotalk",
    "vendor": "Community · Skills · ironyjk/howtotalk",
    "description": "Meta Communication Agent — routes among 14 communication frameworks (NVC, Getting to Yes, Never Split the Difference, Radical Candor, Crucial Conversations, Difficult Conversations, Active Listening, DESC, Influence, Motivational Interviewing, SCARF, Socratic Method, Storytelling). Invoke /howtotalk.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-howtotalk",
      "name": "howtotalk",
      "description": "Meta Communication Agent — routes among 14 communication frameworks (NVC, Getting to Yes, Never Split the Difference, Radical Candor, Crucial Conversations, Difficult Conversations, Active Listening, DESC, Influence, Motivational Interviewi",
      "instructions": "Apply the \"howtotalk\" plugin skill (ironyjk/howtotalk · Skills): Meta Communication Agent — routes among 14 communication frameworks (NVC, Getting to Yes, Never Split the Difference, Radical Candor, Crucial Conversations, Difficult Conversations, Active Listening, DESC, Influence, Motivational Interviewing, SCARF, Socratic Method, Storytelling). Invoke /howtotalk.",
      "enabled": true
    }
  },
  {
    "key": "mp-perf-profiler-lighthouse-and-core-web-vitals",
    "kind": "skill",
    "name": "Perf Profiler: Lighthouse and Core Web Vitals",
    "vendor": "Community · Commands & skill · petrovicistefan/claude-code-plugins",
    "description": "Find out why a page is slow: Lighthouse and PageSpeed Insights results explained, LCP, INP and CLS causes, biggest savings first, plus React and Vue re-render and memory leak checks.",
    "brandId": "render",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-perf-profiler-lighthouse-and-core-web-vitals",
      "name": "Perf Profiler: Lighthouse and Core Web Vitals",
      "description": "Find out why a page is slow: Lighthouse and PageSpeed Insights results explained, LCP, INP and CLS causes, biggest savings first, plus React and Vue re-render and memory leak checks.",
      "instructions": "Apply the \"Perf Profiler: Lighthouse and Core Web Vitals\" plugin skill (petrovicistefan/claude-code-plugins · Commands & skill): Find out why a page is slow: Lighthouse and PageSpeed Insights results explained, LCP, INP and CLS causes, biggest savings first, plus React and Vue re-render and memory leak checks.",
      "enabled": true
    }
  },
  {
    "key": "mp-postbarrel-scripts",
    "kind": "skill",
    "name": "Postbarrel scripts",
    "vendor": "Community · Skill · lagudafuadtosin/postbarrel-scripts",
    "description": "Writes short-form video scripts (TikTok, Reels, Shorts) that sound like the creator, not like an AI. Interviews first, writes only from their answers.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-postbarrel-scripts",
      "name": "Postbarrel scripts",
      "description": "Writes short-form video scripts (TikTok, Reels, Shorts) that sound like the creator, not like an AI. Interviews first, writes only from their answers.",
      "instructions": "Apply the \"Postbarrel scripts\" plugin skill (lagudafuadtosin/postbarrel-scripts · Skill): Writes short-form video scripts (TikTok, Reels, Shorts) that sound like the creator, not like an AI. Interviews first, writes only from their answers.",
      "enabled": true
    }
  },
  {
    "key": "mp-workflow-audit",
    "kind": "skill",
    "name": "/workflow-audit",
    "vendor": "Community · Skills · terryc21/workflow-audit",
    "description": "SwiftUI workflow audit — find dead ends, broken promises, and UX friction. Bundled with a phased plan generator.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-workflow-audit",
      "name": "/workflow-audit",
      "description": "SwiftUI workflow audit — find dead ends, broken promises, and UX friction. Bundled with a phased plan generator.",
      "instructions": "Apply the \"/workflow-audit\" plugin skill (terryc21/workflow-audit · Skills): SwiftUI workflow audit — find dead ends, broken promises, and UX friction. Bundled with a phased plan generator.",
      "enabled": true
    }
  },
  {
    "key": "mp-context-compactor-faster-long-sessions",
    "kind": "skill",
    "name": "Context Compactor: Faster Long Sessions",
    "vendor": "Community · Command & skill · petrovicistefan/claude-code-plugins",
    "description": "Keep long Claude Code sessions fast and under the context limit: read less, summarize state, and get the exact /compact command that keeps what matters.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-context-compactor-faster-long-sessions",
      "name": "Context Compactor: Faster Long Sessions",
      "description": "Keep long Claude Code sessions fast and under the context limit: read less, summarize state, and get the exact /compact command that keeps what matters.",
      "instructions": "Apply the \"Context Compactor: Faster Long Sessions\" plugin skill (petrovicistefan/claude-code-plugins · Command & skill): Keep long Claude Code sessions fast and under the context limit: read less, summarize state, and get the exact /compact command that keeps what matters.",
      "enabled": true
    }
  },
  {
    "key": "mp-website-check-up-by-seo-records",
    "kind": "skill",
    "name": "Website Check-up by SEO Records",
    "vendor": "Community · Connectors & skills · europetechnologie/seo-records-website-checkup",
    "description": "A complete website check-up in one conversation: SEO, page corrections, readiness for AI assistants and security basics, turned into a prioritized action plan. Uses the SEO Records and AI Website Security connectors.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-website-check-up-by-seo-records",
      "name": "Website Check-up by SEO Records",
      "description": "A complete website check-up in one conversation: SEO, page corrections, readiness for AI assistants and security basics, turned into a prioritized action plan. Uses the SEO Records and AI Website Security connectors.",
      "instructions": "Apply the \"Website Check-up by SEO Records\" plugin skill (europetechnologie/seo-records-website-checkup · Connectors & skills): A complete website check-up in one conversation: SEO, page corrections, readiness for AI assistants and security basics, turned into a prioritized action plan. Uses the SEO Records and AI Website Security connectors.",
      "enabled": true
    }
  },
  {
    "key": "mp-sprout-ai-finance-cash-flow",
    "kind": "skill",
    "name": "Sprout: AI Finance & Cash Flow",
    "vendor": "Community · Connector & skills · mindcraftersgroup/sprout-claude-plugin",
    "description": "AI finance assistant for personal finance and business finance. Analyze connected bank and credit card accounts for cash flow, income, expenses, spending categories, merchant and vendor payments, subscriptions, recurring bills, duplicate or unusual charges, and transaction history. Built for individuals, freelancers, self-employed professionals, founders, and small-business owners. Read-only: Sprout cannot move money.",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-sprout-ai-finance-cash-flow",
      "name": "Sprout: AI Finance & Cash Flow",
      "description": "AI finance assistant for personal finance and business finance. Analyze connected bank and credit card accounts for cash flow, income, expenses, spending categories, merchant and vendor payments, subscriptions, recurring bills, duplicate or",
      "instructions": "Apply the \"Sprout: AI Finance & Cash Flow\" plugin skill (mindcraftersgroup/sprout-claude-plugin · Connector & skills): AI finance assistant for personal finance and business finance. Analyze connected bank and credit card accounts for cash flow, income, expenses, spending categories, merchant and vendor payments, subscriptions, recurring bills, duplicate or unusual charges, and transaction history. Built for individuals, freelancers, self-employed professionals, founders, and small-business owners. Read-only: Sprout cannot move money.",
      "enabled": true
    }
  },
  {
    "key": "mp-fullenrich",
    "kind": "skill",
    "name": "FullEnrich",
    "vendor": "Connector & skills · fullenrich/fullenrich-skills",
    "description": "FullEnrich MCP search, enrichment, and CSV/JSON export for AI agents. Find prospects, enrich verified emails and phone numbers via waterfall enrichment (25+ data providers), and export results. Includes 9 guided skills for prospecting, CSV enrichment, outreach, sequences, meeting prep, talent sourcing, lookalikes, org charts, and optional orchestration of a separately connected CRM MCP.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-fullenrich",
      "name": "FullEnrich",
      "description": "FullEnrich MCP search, enrichment, and CSV/JSON export for AI agents. Find prospects, enrich verified emails and phone numbers via waterfall enrichment (25+ data providers), and export results. Includes 9 guided skills for prospecting, CSV ",
      "instructions": "Apply the \"FullEnrich\" plugin skill (fullenrich/fullenrich-skills · Connector & skills): FullEnrich MCP search, enrichment, and CSV/JSON export for AI agents. Find prospects, enrich verified emails and phone numbers via waterfall enrichment (25+ data providers), and export results. Includes 9 guided skills for prospecting, CSV enrichment, outreach, sequences, meeting prep, talent sourcing, lookalikes, org charts, and optional orchestration of a separately connected CRM MCP.",
      "enabled": true
    }
  },
  {
    "key": "mp-serpapi-claude-plugin",
    "kind": "skill",
    "name": "SerpApi Claude Plugin",
    "vendor": "Community · Skill · serpapi/serpapi-claude-plugin",
    "description": "Search Google, Amazon, Walmart, YouTube, and 100+ engines via SerpApi",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-serpapi-claude-plugin",
      "name": "SerpApi Claude Plugin",
      "description": "Search Google, Amazon, Walmart, YouTube, and 100+ engines via SerpApi",
      "instructions": "Apply the \"SerpApi Claude Plugin\" plugin skill (serpapi/serpapi-claude-plugin · Skill): Search Google, Amazon, Walmart, YouTube, and 100+ engines via SerpApi",
      "enabled": true
    }
  },
  {
    "key": "mp-quanterlab",
    "kind": "skill",
    "name": "QuanterLab",
    "vendor": "Community · Connector & skills · quanterlab-ug/quanterlab-claude-plugin",
    "description": "Backtest trading rules, check them with walk-forwards, scan for candidates, run your saved canvas strategies and read QuanterLab's published studies, through your QuanterLab account.",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-quanterlab",
      "name": "QuanterLab",
      "description": "Backtest trading rules, check them with walk-forwards, scan for candidates, run your saved canvas strategies and read QuanterLab's published studies, through your QuanterLab account.",
      "instructions": "Apply the \"QuanterLab\" plugin skill (quanterlab-ug/quanterlab-claude-plugin · Connector & skills): Backtest trading rules, check them with walk-forwards, scan for candidates, run your saved canvas strategies and read QuanterLab's published studies, through your QuanterLab account.",
      "enabled": true
    }
  },
  {
    "key": "mp-achriom",
    "kind": "skill",
    "name": "Achriom",
    "vendor": "Community · Connector & skills · achriom/achriom-claude-plugin",
    "description": "Personal librarian for your media collection. Deep analysis of books, movies, albums, TV shows, anime, podcasts, and games with curated lists, cross-media recommendations, and pattern recognition.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-achriom",
      "name": "Achriom",
      "description": "Personal librarian for your media collection. Deep analysis of books, movies, albums, TV shows, anime, podcasts, and games with curated lists, cross-media recommendations, and pattern recognition.",
      "instructions": "Apply the \"Achriom\" plugin skill (achriom/achriom-claude-plugin · Connector & skills): Personal librarian for your media collection. Deep analysis of books, movies, albums, TV shows, anime, podcasts, and games with curated lists, cross-media recommendations, and pattern recognition.",
      "enabled": true
    }
  },
  {
    "key": "mp-opencode",
    "kind": "skill",
    "name": "opencode",
    "vendor": "Community · Skill · 111vandit111/ai-dev-team",
    "description": "Use OpenCode from Claude Code to review code or delegate tasks. Hooks, agent, commands & skills therealdinghydog/opencode-plugin-cc Recruiter Panel Community Resume review panel and interview prep for any AI coding agent: independent recruiter reviews, ATS-style scoring and mock interviewer",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-opencode",
      "name": "opencode",
      "description": "Use OpenCode from Claude Code to review code or delegate tasks. Hooks, agent, commands & skills therealdinghydog/opencode-plugin-cc Recruiter Panel Community Resume review panel and interview prep for any AI coding agent: independent recrui",
      "instructions": "Apply the \"opencode\" plugin skill (111vandit111/ai-dev-team · Skill): Use OpenCode from Claude Code to review code or delegate tasks. Hooks, agent, commands & skills therealdinghydog/opencode-plugin-cc Recruiter Panel Community Resume review panel and interview prep for any AI coding agent: independent recruiter reviews, ATS-style scoring and mock interviewer",
      "enabled": true
    }
  },
  {
    "key": "mp-spec-security-review",
    "kind": "skill",
    "name": "Spec Security Review",
    "vendor": "Community · Skill · trackmind-ai/spec-security-review",
    "description": "Structured, evidence-based security reviews: SAST, SCA, authorization, XSS, supply-chain and AI/LLM tracks, with exact files, lines, source-to-sink traces, impact and remediation. Read-only by default.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-spec-security-review",
      "name": "Spec Security Review",
      "description": "Structured, evidence-based security reviews: SAST, SCA, authorization, XSS, supply-chain and AI/LLM tracks, with exact files, lines, source-to-sink traces, impact and remediation. Read-only by default.",
      "instructions": "Apply the \"Spec Security Review\" plugin skill (trackmind-ai/spec-security-review · Skill): Structured, evidence-based security reviews: SAST, SCA, authorization, XSS, supply-chain and AI/LLM tracks, with exact files, lines, source-to-sink traces, impact and remediation. Read-only by default.",
      "enabled": true
    }
  },
  {
    "key": "mp-htmldeck",
    "kind": "skill",
    "name": "htmldeck",
    "vendor": "Community · Skill · uchimata2/htmldeck",
    "description": "Single-file HTML presentations that don't look generated. One .html that renders offline with zero external references: real diagrams, progressive disclosure, considered typography. Asks two questions and nothing else.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-htmldeck",
      "name": "htmldeck",
      "description": "Single-file HTML presentations that don't look generated. One .html that renders offline with zero external references: real diagrams, progressive disclosure, considered typography. Asks two questions and nothing else.",
      "instructions": "Apply the \"htmldeck\" plugin skill (uchimata2/htmldeck · Skill): Single-file HTML presentations that don't look generated. One .html that renders offline with zero external references: real diagrams, progressive disclosure, considered typography. Asks two questions and nothing else.",
      "enabled": true
    }
  },
  {
    "key": "mp-polskie-prawo",
    "kind": "skill",
    "name": "Polskie Prawo",
    "vendor": "Community · Connector & skills · umowyai/polskie-prawo",
    "description": "Polish law database (Dziennik Ustaw) for AI assistants: full text of codes, statutes and regulations, daily in-force status, wording as of any date. Skills teach the assistant to quote provisions from the source instead of memory. Polska baza prawna z Dziennika Ustaw dla asystentów AI.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-polskie-prawo",
      "name": "Polskie Prawo",
      "description": "Polish law database (Dziennik Ustaw) for AI assistants: full text of codes, statutes and regulations, daily in-force status, wording as of any date. Skills teach the assistant to quote provisions from the source instead of memory. Polska ba",
      "instructions": "Apply the \"Polskie Prawo\" plugin skill (umowyai/polskie-prawo · Connector & skills): Polish law database (Dziennik Ustaw) for AI assistants: full text of codes, statutes and regulations, daily in-force status, wording as of any date. Skills teach the assistant to quote provisions from the source instead of memory. Polska baza prawna z Dziennika Ustaw dla asystentów AI.",
      "enabled": true
    }
  },
  {
    "key": "mp-award-travel-finder",
    "kind": "skill",
    "name": "award-travel-finder",
    "vendor": "Community · Commands, connector & skills · awardtravelfinder/mcp",
    "description": "Search award flight availability across 28 airlines, award-chart pricing for 23 loyalty programs, and award nights at Marriott, Hilton, IHG and Hyatt. 127 tools, OAuth sign-in, no API key.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-award-travel-finder",
      "name": "award-travel-finder",
      "description": "Search award flight availability across 28 airlines, award-chart pricing for 23 loyalty programs, and award nights at Marriott, Hilton, IHG and Hyatt. 127 tools, OAuth sign-in, no API key.",
      "instructions": "Apply the \"award-travel-finder\" plugin skill (awardtravelfinder/mcp · Commands, connector & skills): Search award flight availability across 28 airlines, award-chart pricing for 23 loyalty programs, and award nights at Marriott, Hilton, IHG and Hyatt. 127 tools, OAuth sign-in, no API key.",
      "enabled": true
    }
  },
  {
    "key": "mp-samautomation-workflows",
    "kind": "skill",
    "name": "Samautomation Workflows",
    "vendor": "Community · Skill · smrht/samautomation-workflows",
    "description": "Build or repair importable n8n workflow JSON, check its structure and test valid, duplicate and invalid events in isolation. Includes a read-only checker and a manual fixture tested on n8n 2.23.4. No account connection, network requests or activation by the bundled checker.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-samautomation-workflows",
      "name": "Samautomation Workflows",
      "description": "Build or repair importable n8n workflow JSON, check its structure and test valid, duplicate and invalid events in isolation. Includes a read-only checker and a manual fixture tested on n8n 2.23.4. No account connection, network requests or ",
      "instructions": "Apply the \"Samautomation Workflows\" plugin skill (smrht/samautomation-workflows · Skill): Build or repair importable n8n workflow JSON, check its structure and test valid, duplicate and invalid events in isolation. Includes a read-only checker and a manual fixture tested on n8n 2.23.4. No account connection, network requests or activation by the bundled checker.",
      "enabled": true
    }
  },
  {
    "key": "mp-make-poster",
    "kind": "skill",
    "name": "Make Poster",
    "vendor": "Community · Skill · amolvenkataraman/make-poster",
    "description": "Design print-ready posters advertising the project you built, exported as PDF at any paper size.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-make-poster",
      "name": "Make Poster",
      "description": "Design print-ready posters advertising the project you built, exported as PDF at any paper size.",
      "instructions": "Apply the \"Make Poster\" plugin skill (amolvenkataraman/make-poster · Skill): Design print-ready posters advertising the project you built, exported as PDF at any paper size.",
      "enabled": true
    }
  },
  {
    "key": "mp-ai-firstify",
    "kind": "skill",
    "name": "AI-Firstify",
    "vendor": "Skill · techwolf-ai/ai-first-toolkit",
    "description": "AI-first project auditor and re-engineer based on the 9 design principles and 7 design patterns from the TechWolf AI-First Bootcamp",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ai-firstify",
      "name": "AI-Firstify",
      "description": "AI-first project auditor and re-engineer based on the 9 design principles and 7 design patterns from the TechWolf AI-First Bootcamp",
      "instructions": "Apply the \"AI-Firstify\" plugin skill (techwolf-ai/ai-first-toolkit · Skill): AI-first project auditor and re-engineer based on the 9 design principles and 7 design patterns from the TechWolf AI-First Bootcamp",
      "enabled": true
    }
  },
  {
    "key": "mp-email-triage",
    "kind": "skill",
    "name": "Email Triage",
    "vendor": "Community · Agent, command & skill · novanoticia/email-triage-plugin",
    "description": "Epistemic email triage with 30 Bayesian rationality criteria (LessWrong Sequences). Multi-axis scoring, 4-tier routing with color indicators (🔴🟡🔵⚪) and explanations, prompt-injection defense, dry-run and undo, and a calibration feedback loop. Works with Mail.app on macOS (iCloud, via AppleScript) or a Gmail connector. Includes routine mode for scheduled runs and an opt-in low-token fast mode.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-email-triage",
      "name": "Email Triage",
      "description": "Epistemic email triage with 30 Bayesian rationality criteria (LessWrong Sequences). Multi-axis scoring, 4-tier routing with color indicators (🔴🟡🔵⚪) and explanations, prompt-injection defense, dry-run and undo, and a calibration feedback ",
      "instructions": "Apply the \"Email Triage\" plugin skill (novanoticia/email-triage-plugin · Agent, command & skill): Epistemic email triage with 30 Bayesian rationality criteria (LessWrong Sequences). Multi-axis scoring, 4-tier routing with color indicators (🔴🟡🔵⚪) and explanations, prompt-injection defense, dry-run and undo, and a calibration feedback loop. Works with Mail.app on macOS (iCloud, via AppleScript) or a Gmail connector. Includes routine mode for scheduled runs and an opt-in low-token fast mode.",
      "enabled": true
    }
  },
  {
    "key": "mp-a1-gallery",
    "kind": "skill",
    "name": "A1 Gallery",
    "vendor": "Community · Connector & skills · adplane/claude-plugin",
    "description": "Ground design work in real websites — search 1,100+ live sites by style, font, colour and section, and read the type scale, spacing and palette measured off the page. Agent, commands, connector & skills bryntay/a1-mcp adplane Community Manage Google Ads and Meta Ads (Facebook, Instagram) from chat: pull reports, find wasted spend, add negative keywords, and build paused campaigns on your own ad accounts. Connects to Adplane's remote MCP server (mcp.adplane.ai) with OAuth. Skills only, no hooks, no telemetry. Everything the write tools create starts paused and nothing spends without an explicit yes.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-a1-gallery",
      "name": "A1 Gallery",
      "description": "Ground design work in real websites — search 1,100+ live sites by style, font, colour and section, and read the type scale, spacing and palette measured off the page. Agent, commands, connector & skills bryntay/a1-mcp adplane Community Mana",
      "instructions": "Apply the \"A1 Gallery\" plugin skill (adplane/claude-plugin · Connector & skills): Ground design work in real websites — search 1,100+ live sites by style, font, colour and section, and read the type scale, spacing and palette measured off the page. Agent, commands, connector & skills bryntay/a1-mcp adplane Community Manage Google Ads and Meta Ads (Facebook, Instagram) from chat: pull reports, find wasted spend, add negative keywords, and build paused campaigns on your own ad accounts. Connects to Adplane's remote MCP server (mcp.adplane.ai) with OAuth. Skills only, no hooks, no telemetry. Everything the write tools create starts paused and nothing spends without an explicit yes.",
      "enabled": true
    }
  },
  {
    "key": "mp-react-native-best-practices",
    "kind": "skill",
    "name": "react-native-best-practices",
    "vendor": "Community · Skill · petro-nazarenko/mobile-skills",
    "description": "React Native performance, Metro bundler optimization, FlatList/ScrollView guidance, Expo vs bare workflow decision matrix, and React Navigation patterns for Claude Code.",
    "brandId": "expo",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-react-native-best-practices",
      "name": "react-native-best-practices",
      "description": "React Native performance, Metro bundler optimization, FlatList/ScrollView guidance, Expo vs bare workflow decision matrix, and React Navigation patterns for Claude Code.",
      "instructions": "Apply the \"react-native-best-practices\" plugin skill (petro-nazarenko/mobile-skills · Skill): React Native performance, Metro bundler optimization, FlatList/ScrollView guidance, Expo vs bare workflow decision matrix, and React Navigation patterns for Claude Code.",
      "enabled": true
    }
  },
  {
    "key": "mp-meeting-ai",
    "kind": "skill",
    "name": "Meeting.ai",
    "vendor": "Connector & skills · meeting-ai/memo-claude-plugin",
    "description": "Meeting.ai is the AI that works before, during, and after your meeting. It prepares decks and research before, records and writes the notes during, and turns what was actually said into minutes, documents, spreadsheets, follow-up decks, audio briefs, and Visual Notes after.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-meeting-ai",
      "name": "Meeting.ai",
      "description": "Meeting.ai is the AI that works before, during, and after your meeting. It prepares decks and research before, records and writes the notes during, and turns what was actually said into minutes, documents, spreadsheets, follow-up decks, aud",
      "instructions": "Apply the \"Meeting.ai\" plugin skill (meeting-ai/memo-claude-plugin · Connector & skills): Meeting.ai is the AI that works before, during, and after your meeting. It prepares decks and research before, records and writes the notes during, and turns what was actually said into minutes, documents, spreadsheets, follow-up decks, audio briefs, and Visual Notes after.",
      "enabled": true
    }
  },
  {
    "key": "mp-metafloor-supply-chain",
    "kind": "skill",
    "name": "MetaFloor Supply Chain",
    "vendor": "Community · Skills · colineberhardt/claude-running-coach",
    "description": "Deep supply-chain operator expertise for Claude Code: 55 enterprise-system skills (SAP, Oracle, Kinaxis, Manhattan, Coupa, Veeva, and more) across ERP, planning, warehouse, transportation, procurement, quality, MES, maintenance, customs, risk, PLM, and CRM; 16 end-to-end business workflows grounded in real supply-chain decisions; four independent-review agents; and a deterministic policy gate with an autonomy dial. The plugin owns expertise + safety policy, never the tool/integration layer. Hooks, agents, commands & skills metafloor-ai/metafloor-scm-plugin Running Race Coach Community A running coach plugin that builds tailored training plans, uses Strava to track your progress and provides advice and plan adaptation as you pursue your goals",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-metafloor-supply-chain",
      "name": "MetaFloor Supply Chain",
      "description": "Deep supply-chain operator expertise for Claude Code: 55 enterprise-system skills (SAP, Oracle, Kinaxis, Manhattan, Coupa, Veeva, and more) across ERP, planning, warehouse, transportation, procurement, quality, MES, maintenance, customs, ri",
      "instructions": "Apply the \"MetaFloor Supply Chain\" plugin skill (colineberhardt/claude-running-coach · Skills): Deep supply-chain operator expertise for Claude Code: 55 enterprise-system skills (SAP, Oracle, Kinaxis, Manhattan, Coupa, Veeva, and more) across ERP, planning, warehouse, transportation, procurement, quality, MES, maintenance, customs, risk, PLM, and CRM; 16 end-to-end business workflows grounded in real supply-chain decisions; four independent-review agents; and a deterministic policy gate with an autonomy dial. The plugin owns expertise + safety policy, never the tool/integration layer. Hooks, agents, commands & skills metafloor-ai/metafloor-scm-plugin Running Race Coach Community A running coach plugin that builds tailored training plans, uses Strava to track your progress and provides advice and plan adaptation as you pursue your goals",
      "enabled": true
    }
  },
  {
    "key": "mp-nonprofit-grant-operations",
    "kind": "skill",
    "name": "Nonprofit Grant Operations",
    "vendor": "Community · Skill · revuitysystems/revuity-nonprofit-grant-operations",
    "description": "A nonprofit grant operations system for managing the full lifecycle from opportunity intake and qualification through applications, awards, reporting, renewals, and closeout.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-nonprofit-grant-operations",
      "name": "Nonprofit Grant Operations",
      "description": "A nonprofit grant operations system for managing the full lifecycle from opportunity intake and qualification through applications, awards, reporting, renewals, and closeout.",
      "instructions": "Apply the \"Nonprofit Grant Operations\" plugin skill (revuitysystems/revuity-nonprofit-grant-operations · Skill): A nonprofit grant operations system for managing the full lifecycle from opportunity intake and qualification through applications, awards, reporting, renewals, and closeout.",
      "enabled": true
    }
  },
  {
    "key": "mp-boomi-integration",
    "kind": "skill",
    "name": "boomi-integration",
    "vendor": "Community · Agent, commands & skill · officialboomi/bc-integration",
    "description": "Boomi development tools: skills, commands, and agents for building integrations",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-boomi-integration",
      "name": "boomi-integration",
      "description": "Boomi development tools: skills, commands, and agents for building integrations",
      "instructions": "Apply the \"boomi-integration\" plugin skill (officialboomi/bc-integration · Agent, commands & skill): Boomi development tools: skills, commands, and agents for building integrations",
      "enabled": true
    }
  },
  {
    "key": "mp-agentone-token-compression",
    "kind": "skill",
    "name": "AgentOne Token Compression",
    "vendor": "Community · Commands, connector & skills · poppify/poppify-claude-plugin",
    "description": "AgentOne Token Compression by Iterate.ai. Automatic token compression for Claude Code (terminal CLI + IDE) via hooks, plus on-demand compression for Claude Desktop via a bundled MCP server. Reduces token usage 40–90% on verbose/repetitive tool output (less on prose) by compressing prompts, tool outputs, and file reads with mask-union protection for API keys, UUIDs, and high-entropy content. Part of the AgentOne platform family alongside AgentWatch. Hooks, commands, local MCP server & skill iterateai/compression Poppify Community Make reels worth sharing — the AI video generator and reels maker for Instagram, TikTok, YouTube Shorts and Facebook, driven from your AI assistant. Give it 1–10 photos or just a topic and get back a captioned 9:16 reel: Live Motion that animates the subject inside a still, AI-generated scenes you don't already have, cinematic camera moves, AI voiceover and music, all assembled into one edit and published to your channels. 34 MCP tools covering plan, generate, edit, render, schedule and publish.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-agentone-token-compression",
      "name": "AgentOne Token Compression",
      "description": "AgentOne Token Compression by Iterate.ai. Automatic token compression for Claude Code (terminal CLI + IDE) via hooks, plus on-demand compression for Claude Desktop via a bundled MCP server. Reduces token usage 40–90% on verbose/repetitive t",
      "instructions": "Apply the \"AgentOne Token Compression\" plugin skill (poppify/poppify-claude-plugin · Commands, connector & skills): AgentOne Token Compression by Iterate.ai. Automatic token compression for Claude Code (terminal CLI + IDE) via hooks, plus on-demand compression for Claude Desktop via a bundled MCP server. Reduces token usage 40–90% on verbose/repetitive tool output (less on prose) by compressing prompts, tool outputs, and file reads with mask-union protection for API keys, UUIDs, and high-entropy content. Part of the AgentOne platform family alongside AgentWatch. Hooks, commands, local MCP server & skill iterateai/compression Poppify Community Make reels worth sharing — the AI video generator and reels maker for Instagram, TikTok, YouTube Shorts and Facebook, driven from your AI assistant. Give it 1–10 photos or just a topic and get back a captioned 9:16 reel: Live Motion that animates the subject inside a still, AI-generated scenes you don't already have, cinematic camera moves, AI voiceover and music, all assembled into one edit and published to your channels. 34 MCP tools covering plan, generate, edit, render, schedule and publish.",
      "enabled": true
    }
  },
  {
    "key": "mp-mcp-apps",
    "kind": "skill",
    "name": "mcp-apps",
    "vendor": "Skills · modelcontextprotocol/ext-apps",
    "description": "Claude Code skill for building MCP Apps with interactive UIs",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-mcp-apps",
      "name": "mcp-apps",
      "description": "Claude Code skill for building MCP Apps with interactive UIs",
      "instructions": "Apply the \"mcp-apps\" plugin skill (modelcontextprotocol/ext-apps · Skills): Claude Code skill for building MCP Apps with interactive UIs",
      "enabled": true
    }
  },
  {
    "key": "mp-marketing-for-life-sciences",
    "kind": "skill",
    "name": "Marketing for Life Sciences",
    "vendor": "Community · Skill · kaerez/skills-plugins",
    "description": "Life sciences adaptation of the marketing plugin for pharma, biotech, and medtech teams. Adds regulatory compliance (FDA/EMA), MLR review workflows, HCP engagement, KOL strategy, congress marketing, and pharma-specific KPIs on top of the full general marketing toolkit. Commands, local MCP server, connectors & skills rationaleyes/claude-business-plugins PUML - PlantUML Community Full-stack PlantUML expert: create PUML from descriptions, convert images to PUML (vision reverse engineering), and render locally (PNG/SVG/PDF) offline. Auto-installs PlantUML + Java. Covers all 27 chapters of the PlantUML Language Reference Guide.",
    "brandId": "render",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-marketing-for-life-sciences",
      "name": "Marketing for Life Sciences",
      "description": "Life sciences adaptation of the marketing plugin for pharma, biotech, and medtech teams. Adds regulatory compliance (FDA/EMA), MLR review workflows, HCP engagement, KOL strategy, congress marketing, and pharma-specific KPIs on top of the fu",
      "instructions": "Apply the \"Marketing for Life Sciences\" plugin skill (kaerez/skills-plugins · Skill): Life sciences adaptation of the marketing plugin for pharma, biotech, and medtech teams. Adds regulatory compliance (FDA/EMA), MLR review workflows, HCP engagement, KOL strategy, congress marketing, and pharma-specific KPIs on top of the full general marketing toolkit. Commands, local MCP server, connectors & skills rationaleyes/claude-business-plugins PUML - PlantUML Community Full-stack PlantUML expert: create PUML from descriptions, convert images to PUML (vision reverse engineering), and render locally (PNG/SVG/PDF) offline. Auto-installs PlantUML + Java. Covers all 27 chapters of the PlantUML Language Reference Guide.",
      "enabled": true
    }
  },
  {
    "key": "mp-magicpath",
    "kind": "skill",
    "name": "MagicPath",
    "vendor": "Community · Skill · magicpathai/agent-skills",
    "description": "Search, preview, install, and author MagicPath UI components (designs) from Claude Code via the magicpath-ai CLI. Create new MagicPath projects, edit canvas components directly from local code, apply design-system themes, and work across personal and team workspaces.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-magicpath",
      "name": "MagicPath",
      "description": "Search, preview, install, and author MagicPath UI components (designs) from Claude Code via the magicpath-ai CLI. Create new MagicPath projects, edit canvas components directly from local code, apply design-system themes, and work across pe",
      "instructions": "Apply the \"MagicPath\" plugin skill (magicpathai/agent-skills · Skill): Search, preview, install, and author MagicPath UI components (designs) from Claude Code via the magicpath-ai CLI. Create new MagicPath projects, edit canvas components directly from local code, apply design-system themes, and work across personal and team workspaces.",
      "enabled": true
    }
  },
  {
    "key": "mp-the-pragmatic-pm-toolkit",
    "kind": "skill",
    "name": "The Pragmatic PM Toolkit",
    "vendor": "Community · Hooks, agents & skills · marfoerst/the-pragmatic-pm",
    "description": "PM leadership toolkit: 48 skills + 5 agents + 6 workflows + 4 hooks for product teams. Enforces problem clarity, leading+lagging metrics, and scope discipline. Domain-agnostic — customize via domain-context.md for your company, industry, and compliance requirements.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-the-pragmatic-pm-toolkit",
      "name": "The Pragmatic PM Toolkit",
      "description": "PM leadership toolkit: 48 skills + 5 agents + 6 workflows + 4 hooks for product teams. Enforces problem clarity, leading+lagging metrics, and scope discipline. Domain-agnostic — customize via domain-context.md for your company, industry, an",
      "instructions": "Apply the \"The Pragmatic PM Toolkit\" plugin skill (marfoerst/the-pragmatic-pm · Hooks, agents & skills): PM leadership toolkit: 48 skills + 5 agents + 6 workflows + 4 hooks for product teams. Enforces problem clarity, leading+lagging metrics, and scope discipline. Domain-agnostic — customize via domain-context.md for your company, industry, and compliance requirements.",
      "enabled": true
    }
  },
  {
    "key": "mp-flow-studio-power-automate",
    "kind": "skill",
    "name": "Flow Studio Power Automate",
    "vendor": "Community · Skills · ninihen1/power-automate-mcp-skills",
    "description": "Debug, build, manage, and govern Power Automate cloud flows via FlowStudio MCP. Five skills for diagnostics, deployment, tenant-wide monitoring, and compliance metadata.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-flow-studio-power-automate",
      "name": "Flow Studio Power Automate",
      "description": "Debug, build, manage, and govern Power Automate cloud flows via FlowStudio MCP. Five skills for diagnostics, deployment, tenant-wide monitoring, and compliance metadata.",
      "instructions": "Apply the \"Flow Studio Power Automate\" plugin skill (ninihen1/power-automate-mcp-skills · Skills): Debug, build, manage, and govern Power Automate cloud flows via FlowStudio MCP. Five skills for diagnostics, deployment, tenant-wide monitoring, and compliance metadata.",
      "enabled": true
    }
  },
  {
    "key": "mp-duda",
    "kind": "skill",
    "name": "Duda",
    "vendor": "Community · Commands, connector & skills · duda-co/duda-plugin",
    "description": "Build and manage Duda projects from Claude. Duda Editor sites: pages, navigation, popups, theme, collections, content library, blog, ecommerce, bookings, marketing, and URL rules. Vibe projects (websites and apps): build and change them with Duda's AI agent, view form submissions, and publish. Client accounts and site access work for both.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-duda",
      "name": "Duda",
      "description": "Build and manage Duda projects from Claude. Duda Editor sites: pages, navigation, popups, theme, collections, content library, blog, ecommerce, bookings, marketing, and URL rules. Vibe projects (websites and apps): build and change them wit",
      "instructions": "Apply the \"Duda\" plugin skill (duda-co/duda-plugin · Commands, connector & skills): Build and manage Duda projects from Claude. Duda Editor sites: pages, navigation, popups, theme, collections, content library, blog, ecommerce, bookings, marketing, and URL rules. Vibe projects (websites and apps): build and change them with Duda's AI agent, view form submissions, and publish. Client accounts and site access work for both.",
      "enabled": true
    }
  },
  {
    "key": "mp-truthstone-practices",
    "kind": "skill",
    "name": "Truthstone Practices",
    "vendor": "Community · Skills · tohin003/truthstone",
    "description": "Six instruction-only skills that guide a coding agent to show evidence before saying a task is done: a requirement ledger, file:line grounding, scope checks, proportional planning, a pre-flight for irreversible shell commands, and a review of the diff against the request.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-truthstone-practices",
      "name": "Truthstone Practices",
      "description": "Six instruction-only skills that guide a coding agent to show evidence before saying a task is done: a requirement ledger, file:line grounding, scope checks, proportional planning, a pre-flight for irreversible shell commands, and a review ",
      "instructions": "Apply the \"Truthstone Practices\" plugin skill (tohin003/truthstone · Skills): Six instruction-only skills that guide a coding agent to show evidence before saying a task is done: a requirement ledger, file:line grounding, scope checks, proportional planning, a pre-flight for irreversible shell commands, and a review of the diff against the request.",
      "enabled": true
    }
  },
  {
    "key": "mp-opencode-subagents",
    "kind": "skill",
    "name": "opencode subagents",
    "vendor": "Community · Local MCP server & skill · sebstaq/opencode-subagent-mcp",
    "description": "Run Claude Code subagents on cheaper opencode models (DeepSeek, opencode Go) through a local MCP server, with background runs, resume, worktree isolation and permission prompts.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-opencode-subagents",
      "name": "opencode subagents",
      "description": "Run Claude Code subagents on cheaper opencode models (DeepSeek, opencode Go) through a local MCP server, with background runs, resume, worktree isolation and permission prompts.",
      "instructions": "Apply the \"opencode subagents\" plugin skill (sebstaq/opencode-subagent-mcp · Local MCP server & skill): Run Claude Code subagents on cheaper opencode models (DeepSeek, opencode Go) through a local MCP server, with background runs, resume, worktree isolation and permission prompts.",
      "enabled": true
    }
  },
  {
    "key": "mp-awesome-ecom-skills",
    "kind": "skill",
    "name": "Awesome Ecom Skills",
    "vendor": "Community · Skills · kgelster/awesome-ecom-skills",
    "description": "Agent skills for running a Shopify store with a coding agent: catalog cleanup (category taxonomy, audits, SEO metadata, alt text, Matrixify), URL redirect mapping, JSON-LD structured data, and landing-page ideation. The playbook companion to Shopify's official AI toolkit. Distilled from real agency work.",
    "brandId": "shopify",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-awesome-ecom-skills",
      "name": "Awesome Ecom Skills",
      "description": "Agent skills for running a Shopify store with a coding agent: catalog cleanup (category taxonomy, audits, SEO metadata, alt text, Matrixify), URL redirect mapping, JSON-LD structured data, and landing-page ideation. The playbook companion t",
      "instructions": "Apply the \"Awesome Ecom Skills\" plugin skill (kgelster/awesome-ecom-skills · Skills): Agent skills for running a Shopify store with a coding agent: catalog cleanup (category taxonomy, audits, SEO metadata, alt text, Matrixify), URL redirect mapping, JSON-LD structured data, and landing-page ideation. The playbook companion to Shopify's official AI toolkit. Distilled from real agency work.",
      "enabled": true
    }
  },
  {
    "key": "mp-crowdstrike-falcon-fusion",
    "kind": "skill",
    "name": "crowdstrike-falcon-fusion",
    "vendor": "Hooks & skills · crowdstrike/fusion-skills",
    "description": "CrowdStrike Falcon Fusion skills for authoring, deploying, and executing Fusion workflows. Includes live action discovery, YAML authoring with schema validation, workflow import and release, execution monitoring, and Falcon Next-Gen SIEM lookup files.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-crowdstrike-falcon-fusion",
      "name": "crowdstrike-falcon-fusion",
      "description": "CrowdStrike Falcon Fusion skills for authoring, deploying, and executing Fusion workflows. Includes live action discovery, YAML authoring with schema validation, workflow import and release, execution monitoring, and Falcon Next-Gen SIEM lo",
      "instructions": "Apply the \"crowdstrike-falcon-fusion\" plugin skill (crowdstrike/fusion-skills · Hooks & skills): CrowdStrike Falcon Fusion skills for authoring, deploying, and executing Fusion workflows. Includes live action discovery, YAML authoring with schema validation, workflow import and release, execution monitoring, and Falcon Next-Gen SIEM lookup files.",
      "enabled": true
    }
  },
  {
    "key": "mp-cryptoetf-flows",
    "kind": "skill",
    "name": "CryptoETF Flows",
    "vendor": "Community · Commands, connector & skills · zerosix-studio/cryptoetf-plugin",
    "description": "Daily and weekly net flows for US spot crypto ETFs across 16 assets and every fund behind them, fund AUM, coins held against circulating supply, staking inside the funds, issuer fee revenue, holders' average entry, the CEFI sentiment index and spot prices, turned into clear market briefs. Data from cryptoetf.today.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cryptoetf-flows",
      "name": "CryptoETF Flows",
      "description": "Daily and weekly net flows for US spot crypto ETFs across 16 assets and every fund behind them, fund AUM, coins held against circulating supply, staking inside the funds, issuer fee revenue, holders' average entry, the CEFI sentiment index ",
      "instructions": "Apply the \"CryptoETF Flows\" plugin skill (zerosix-studio/cryptoetf-plugin · Commands, connector & skills): Daily and weekly net flows for US spot crypto ETFs across 16 assets and every fund behind them, fund AUM, coins held against circulating supply, staking inside the funds, issuer fee revenue, holders' average entry, the CEFI sentiment index and spot prices, turned into clear market briefs. Data from cryptoetf.today.",
      "enabled": true
    }
  },
  {
    "key": "mp-ai-youtube-os",
    "kind": "skill",
    "name": "AI YouTube OS",
    "vendor": "Community · Commands & skill · channelroom-studio/ai-youtube-os",
    "description": "AI 에이전트로 유튜브 영상을 매일 만드는 운영 구조: 채널 폴더 생성, 일일 제작, 업로드 전 검수.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ai-youtube-os",
      "name": "AI YouTube OS",
      "description": "AI 에이전트로 유튜브 영상을 매일 만드는 운영 구조: 채널 폴더 생성, 일일 제작, 업로드 전 검수.",
      "instructions": "Apply the \"AI YouTube OS\" plugin skill (channelroom-studio/ai-youtube-os · Commands & skill): AI 에이전트로 유튜브 영상을 매일 만드는 운영 구조: 채널 폴더 생성, 일일 제작, 업로드 전 검수.",
      "enabled": true
    }
  },
  {
    "key": "mp-penpot-atomic-design",
    "kind": "skill",
    "name": "penpot-atomic-design",
    "vendor": "Community · Skill · macsystems/penpot-atomic-design",
    "description": "Structure a Penpot file as a real design system using Atomic Design: token sets and themes, page layout, naming, components, variants, shared libraries, documentation and handoff.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-penpot-atomic-design",
      "name": "penpot-atomic-design",
      "description": "Structure a Penpot file as a real design system using Atomic Design: token sets and themes, page layout, naming, components, variants, shared libraries, documentation and handoff.",
      "instructions": "Apply the \"penpot-atomic-design\" plugin skill (macsystems/penpot-atomic-design · Skill): Structure a Penpot file as a real design system using Atomic Design: token sets and themes, page layout, naming, components, variants, shared libraries, documentation and handoff.",
      "enabled": true
    }
  },
  {
    "key": "mp-very-good-ai-flutter-plugin",
    "kind": "skill",
    "name": "Very Good AI Flutter Plugin",
    "vendor": "Community · Connector & skills · travelyalla-org/agent-kit",
    "description": "Best-practice skills for Flutter and Dart covering accessibility, animations, BLoC, testing, theming, navigation, security, internationalization, layered architecture, license compliance, UI packages, project creation, SDK/lint upgrades, and an autonomous quality-gate loop that drives analyze, format, test, and coverage to green — plus automated dart analyze and format hooks. Hooks, agent, local MCP servers & skills verygoodopensource/very_good_ai_flutter_plugin Travelyalla Community Find cheap flights and hotels with live TravelYalla prices across Egypt, Saudi Arabia and worldwide, then book on travelyalla.com.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-very-good-ai-flutter-plugin",
      "name": "Very Good AI Flutter Plugin",
      "description": "Best-practice skills for Flutter and Dart covering accessibility, animations, BLoC, testing, theming, navigation, security, internationalization, layered architecture, license compliance, UI packages, project creation, SDK/lint upgrades, an",
      "instructions": "Apply the \"Very Good AI Flutter Plugin\" plugin skill (travelyalla-org/agent-kit · Connector & skills): Best-practice skills for Flutter and Dart covering accessibility, animations, BLoC, testing, theming, navigation, security, internationalization, layered architecture, license compliance, UI packages, project creation, SDK/lint upgrades, and an autonomous quality-gate loop that drives analyze, format, test, and coverage to green — plus automated dart analyze and format hooks. Hooks, agent, local MCP servers & skills verygoodopensource/very_good_ai_flutter_plugin Travelyalla Community Find cheap flights and hotels with live TravelYalla prices across Egypt, Saudi Arabia and worldwide, then book on travelyalla.com.",
      "enabled": true
    }
  },
  {
    "key": "mp-ai-integration-architect",
    "kind": "skill",
    "name": "AI-Integration-Architect",
    "vendor": "Community · Skill · pfbarros2/ai-integration-architect-plugin",
    "description": "Design, plan, and scaffold AI integration into enterprise systems. Generates MCP servers, API connectors, RAG pipelines, and event-driven architectures with security, monitoring, and deployment plans built in.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ai-integration-architect",
      "name": "AI-Integration-Architect",
      "description": "Design, plan, and scaffold AI integration into enterprise systems. Generates MCP servers, API connectors, RAG pipelines, and event-driven architectures with security, monitoring, and deployment plans built in.",
      "instructions": "Apply the \"AI-Integration-Architect\" plugin skill (pfbarros2/ai-integration-architect-plugin · Skill): Design, plan, and scaffold AI integration into enterprise systems. Generates MCP servers, API connectors, RAG pipelines, and event-driven architectures with security, monitoring, and deployment plans built in.",
      "enabled": true
    }
  },
  {
    "key": "mp-agentic-sdlc-kit",
    "kind": "skill",
    "name": "Agentic SDLC Kit",
    "vendor": "Community · Skills · zeeshanhanif/agentic-sdlc-kit",
    "description": "Twelve SDLC Agent Skills that carry a project from idea to a deployed, verified system — requirements, architecture, UX foundations, implementation plan, repo scaffolding and deployment, then a per-feature loop of detailed design, UI design, implementation and independent acceptance verification. A shared ID vocabulary and an append-only traceability matrix keep the twelve behaving as one pipeline.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-agentic-sdlc-kit",
      "name": "Agentic SDLC Kit",
      "description": "Twelve SDLC Agent Skills that carry a project from idea to a deployed, verified system — requirements, architecture, UX foundations, implementation plan, repo scaffolding and deployment, then a per-feature loop of detailed design, UI design",
      "instructions": "Apply the \"Agentic SDLC Kit\" plugin skill (zeeshanhanif/agentic-sdlc-kit · Skills): Twelve SDLC Agent Skills that carry a project from idea to a deployed, verified system — requirements, architecture, UX foundations, implementation plan, repo scaffolding and deployment, then a per-feature loop of detailed design, UI design, implementation and independent acceptance verification. A shared ID vocabulary and an append-only traceability matrix keep the twelve behaving as one pipeline.",
      "enabled": true
    }
  },
  {
    "key": "mp-customer-research-kit",
    "kind": "skill",
    "name": "Customer Research Kit",
    "vendor": "Community · Skills · grayskripko/marketing-skills",
    "description": "Traceable customer research from text you paste, no connectors needed: a quote ledger with ids, a printed theme-by-source count table, a fixed evidence-strength rule, contradictions, and a self-check that every quote appears verbatim in your input, with participants pseudonymised. Also checks interview guides for leading questions, codes why customers cancel subscriptions (stated vs evidenced), and builds an ideal customer profile marked backed or assumed line by line.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-customer-research-kit",
      "name": "Customer Research Kit",
      "description": "Traceable customer research from text you paste, no connectors needed: a quote ledger with ids, a printed theme-by-source count table, a fixed evidence-strength rule, contradictions, and a self-check that every quote appears verbatim in you",
      "instructions": "Apply the \"Customer Research Kit\" plugin skill (grayskripko/marketing-skills · Skills): Traceable customer research from text you paste, no connectors needed: a quote ledger with ids, a printed theme-by-source count table, a fixed evidence-strength rule, contradictions, and a self-check that every quote appears verbatim in your input, with participants pseudonymised. Also checks interview guides for leading questions, codes why customers cancel subscriptions (stated vs evidenced), and builds an ideal customer profile marked backed or assumed line by line.",
      "enabled": true
    }
  },
  {
    "key": "mp-montage",
    "kind": "skill",
    "name": "Montage",
    "vendor": "Community · Agent, connector & skills · ukumi-ai/montage-plugin",
    "description": "Ingest videos into Montage and turn them into editable moments, via the Montage MCP server.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-montage",
      "name": "Montage",
      "description": "Ingest videos into Montage and turn them into editable moments, via the Montage MCP server.",
      "instructions": "Apply the \"Montage\" plugin skill (ukumi-ai/montage-plugin · Agent, connector & skills): Ingest videos into Montage and turn them into editable moments, via the Montage MCP server.",
      "enabled": true
    }
  },
  {
    "key": "mp-read-paper",
    "kind": "skill",
    "name": "read-paper",
    "vendor": "Community · Skill · xiaotianzhao/read-paper-plugin",
    "description": "Deep academic paper analysis with bilingual (English/Chinese) output. Analyzes research papers from PDF paths, pasted text, or arXiv links, producing structured reports covering background, related work, contributions, methods, and experiments — saved to ~/Papers/.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-read-paper",
      "name": "read-paper",
      "description": "Deep academic paper analysis with bilingual (English/Chinese) output. Analyzes research papers from PDF paths, pasted text, or arXiv links, producing structured reports covering background, related work, contributions, methods, and experime",
      "instructions": "Apply the \"read-paper\" plugin skill (xiaotianzhao/read-paper-plugin · Skill): Deep academic paper analysis with bilingual (English/Chinese) output. Analyzes research papers from PDF paths, pasted text, or arXiv links, producing structured reports covering background, related work, contributions, methods, and experiments — saved to ~/Papers/.",
      "enabled": true
    }
  },
  {
    "key": "mp-aeo-brand-scan",
    "kind": "skill",
    "name": "AEO Brand Scan",
    "vendor": "Community · Skill · wannabdad/aeo-brand-scan",
    "description": "Free AEO / GEO / AI search visibility check. Scores how ChatGPT, Claude, and Perplexity describe your brand vs competitors. Use when an agency, marketer, or business owner asks about brand visibility in AI search, answer engine optimization, generative engine optimization, share of voice in LLMs, ChatGPT brand mentions, or whether their brand shows up in AI-generated answers.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-aeo-brand-scan",
      "name": "AEO Brand Scan",
      "description": "Free AEO / GEO / AI search visibility check. Scores how ChatGPT, Claude, and Perplexity describe your brand vs competitors. Use when an agency, marketer, or business owner asks about brand visibility in AI search, answer engine optimization",
      "instructions": "Apply the \"AEO Brand Scan\" plugin skill (wannabdad/aeo-brand-scan · Skill): Free AEO / GEO / AI search visibility check. Scores how ChatGPT, Claude, and Perplexity describe your brand vs competitors. Use when an agency, marketer, or business owner asks about brand visibility in AI search, answer engine optimization, generative engine optimization, share of voice in LLMs, ChatGPT brand mentions, or whether their brand shows up in AI-generated answers.",
      "enabled": true
    }
  },
  {
    "key": "mp-inhabited-design",
    "kind": "skill",
    "name": "inhabited design",
    "vendor": "Community · Skill · shimin-zhang/inhabited-design",
    "description": "Builds polished, target-user-rated web apps/pages/tools/assets via Verbalized Sampling at every design input — framing, designer voice, seeds, constraint, competitors, typography. Grounded in the Verbalized Sampling (VS) and Intent Factored Generation (IFG) methods.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-inhabited-design",
      "name": "inhabited design",
      "description": "Builds polished, target-user-rated web apps/pages/tools/assets via Verbalized Sampling at every design input — framing, designer voice, seeds, constraint, competitors, typography. Grounded in the Verbalized Sampling (VS) and Intent Factored",
      "instructions": "Apply the \"inhabited design\" plugin skill (shimin-zhang/inhabited-design · Skill): Builds polished, target-user-rated web apps/pages/tools/assets via Verbalized Sampling at every design input — framing, designer voice, seeds, constraint, competitors, typography. Grounded in the Verbalized Sampling (VS) and Intent Factored Generation (IFG) methods.",
      "enabled": true
    }
  },
  {
    "key": "mp-save-to-spotify",
    "kind": "skill",
    "name": "save-to-spotify",
    "vendor": "Skills · spotify/save-to-spotify",
    "description": "Create polished audio episodes with TTS narration, rich timelines, cover images, and save them to Spotify via the save-to-spotify CLI.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-save-to-spotify",
      "name": "save-to-spotify",
      "description": "Create polished audio episodes with TTS narration, rich timelines, cover images, and save them to Spotify via the save-to-spotify CLI.",
      "instructions": "Apply the \"save-to-spotify\" plugin skill (spotify/save-to-spotify · Skills): Create polished audio episodes with TTS narration, rich timelines, cover images, and save them to Spotify via the save-to-spotify CLI.",
      "enabled": true
    }
  },
  {
    "key": "mp-theboardroom",
    "kind": "skill",
    "name": "TheBoardroom",
    "vendor": "Community · Skill · kevinmhorvath/theboardroom",
    "description": "An AI executive board of directors (CEO, CFO, COO, CLO, CISO sub-agent personas) that vets business ideas, debates them from each role's perspective, and delivers an integrated Go/No-Go board memo. Built to help executives pressure-test initiatives before presenting to a real board.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-theboardroom",
      "name": "TheBoardroom",
      "description": "An AI executive board of directors (CEO, CFO, COO, CLO, CISO sub-agent personas) that vets business ideas, debates them from each role's perspective, and delivers an integrated Go/No-Go board memo. Built to help executives pressure-test ini",
      "instructions": "Apply the \"TheBoardroom\" plugin skill (kevinmhorvath/theboardroom · Skill): An AI executive board of directors (CEO, CFO, COO, CLO, CISO sub-agent personas) that vets business ideas, debates them from each role's perspective, and delivers an integrated Go/No-Go board memo. Built to help executives pressure-test initiatives before presenting to a real board.",
      "enabled": true
    }
  },
  {
    "key": "mp-atria",
    "kind": "skill",
    "name": "Atria",
    "vendor": "Community · Connector & skills · joinscenius/atria-plugins",
    "description": "Research ads and brands, analyze ad performance, and create image and video ads in Atria. Edit creative, manage video projects, and review progress with Raya. Generation uses workspace credits.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-atria",
      "name": "Atria",
      "description": "Research ads and brands, analyze ad performance, and create image and video ads in Atria. Edit creative, manage video projects, and review progress with Raya. Generation uses workspace credits.",
      "instructions": "Apply the \"Atria\" plugin skill (joinscenius/atria-plugins · Connector & skills): Research ads and brands, analyze ad performance, and create image and video ads in Atria. Edit creative, manage video projects, and review progress with Raya. Generation uses workspace credits.",
      "enabled": true
    }
  },
  {
    "key": "mp-atlan",
    "kind": "skill",
    "name": "Atlan",
    "vendor": "Connector & skill · atlanhq/agent-toolkit",
    "description": "Atlan data catalog plugin for Claude Code. Search, explore, govern, and manage your data assets through natural language. Powered by the Atlan MCP server with semantic search, lineage traversal, glossary management, data quality rules, and more.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-atlan",
      "name": "Atlan",
      "description": "Atlan data catalog plugin for Claude Code. Search, explore, govern, and manage your data assets through natural language. Powered by the Atlan MCP server with semantic search, lineage traversal, glossary management, data quality rules, and ",
      "instructions": "Apply the \"Atlan\" plugin skill (atlanhq/agent-toolkit · Connector & skill): Atlan data catalog plugin for Claude Code. Search, explore, govern, and manage your data assets through natural language. Powered by the Atlan MCP server with semantic search, lineage traversal, glossary management, data quality rules, and more.",
      "enabled": true
    }
  },
  {
    "key": "mp-canopy",
    "kind": "skill",
    "name": "Canopy",
    "vendor": "Community · Connector & skills · canopy-api/canopy-plugin",
    "description": "Live Amazon product data from Canopy: search, prices, Buy Box offers, ratings, deals, best sellers, and ASIN lookup.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-canopy",
      "name": "Canopy",
      "description": "Live Amazon product data from Canopy: search, prices, Buy Box offers, ratings, deals, best sellers, and ASIN lookup.",
      "instructions": "Apply the \"Canopy\" plugin skill (canopy-api/canopy-plugin · Connector & skills): Live Amazon product data from Canopy: search, prices, Buy Box offers, ratings, deals, best sellers, and ASIN lookup.",
      "enabled": true
    }
  },
  {
    "key": "mp-infor-industry-ai-for-claude",
    "kind": "skill",
    "name": "Infor Industry AI for Claude",
    "vendor": "Skills · By Infor",
    "description": "For buyers, production planners and customer service reps in Infor M3: the buyer's morning view and delayed-PO impact analysis, the planner's at-risk manufacturing orders with fixes, and the rep's rush orders, all on live M3 data with every change behind an explicit yes. Requires the M3 connector (M3 BE MCP).",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-infor-industry-ai-for-claude",
      "name": "Infor Industry AI for Claude",
      "description": "For buyers, production planners and customer service reps in Infor M3: the buyer's morning view and delayed-PO impact analysis, the planner's at-risk manufacturing orders with fixes, and the rep's rush orders, all on live M3 data with every",
      "instructions": "Apply the \"Infor Industry AI for Claude\" plugin skill (By Infor · Skills): For buyers, production planners and customer service reps in Infor M3: the buyer's morning view and delayed-PO impact analysis, the planner's at-risk manufacturing orders with fixes, and the rep's rush orders, all on live M3 data with every change behind an explicit yes. Requires the M3 connector (M3 BE MCP).",
      "enabled": true
    }
  },
  {
    "key": "mp-carta-crm",
    "kind": "skill",
    "name": "Carta CRM",
    "vendor": "Skills · carta/plugins",
    "description": "Manage the Carta CRM conversationally — search, add, update, and enrich investors, companies, contacts, deals, notes, and fundraisings via the Carta CRM MCP Server",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-carta-crm",
      "name": "Carta CRM",
      "description": "Manage the Carta CRM conversationally — search, add, update, and enrich investors, companies, contacts, deals, notes, and fundraisings via the Carta CRM MCP Server",
      "instructions": "Apply the \"Carta CRM\" plugin skill (carta/plugins · Skills): Manage the Carta CRM conversationally — search, add, update, and enrich investors, companies, contacts, deals, notes, and fundraisings via the Carta CRM MCP Server",
      "enabled": true
    }
  },
  {
    "key": "mp-pickedjobs",
    "kind": "skill",
    "name": "PickedJobs",
    "vendor": "Community · Connector & skill · yashgandhe666/pickedjobs-plugins",
    "description": "Find and compare curated tech jobs by role, seniority, location, remote policy, stack and published salary, with full postings and application links.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-pickedjobs",
      "name": "PickedJobs",
      "description": "Find and compare curated tech jobs by role, seniority, location, remote policy, stack and published salary, with full postings and application links.",
      "instructions": "Apply the \"PickedJobs\" plugin skill (yashgandhe666/pickedjobs-plugins · Connector & skill): Find and compare curated tech jobs by role, seniority, location, remote policy, stack and published salary, with full postings and application links.",
      "enabled": true
    }
  },
  {
    "key": "mp-common-room",
    "kind": "skill",
    "name": "Common Room",
    "vendor": "Commands, connector & skills · anthropics/knowledge-work-plugins",
    "description": "Turn Common Room into your GTM copilot. Research accounts and contacts, prep for calls with attendee profiles and talking points, and draft personalized outreach across email, LinkedIn, and phone.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-common-room",
      "name": "Common Room",
      "description": "Turn Common Room into your GTM copilot. Research accounts and contacts, prep for calls with attendee profiles and talking points, and draft personalized outreach across email, LinkedIn, and phone.",
      "instructions": "Apply the \"Common Room\" plugin skill (anthropics/knowledge-work-plugins · Commands, connector & skills): Turn Common Room into your GTM copilot. Research accounts and contacts, prep for calls with attendee profiles and talking points, and draft personalized outreach across email, LinkedIn, and phone.",
      "enabled": true
    }
  },
  {
    "key": "mp-reaper-daemon",
    "kind": "skill",
    "name": "Reaper Daemon",
    "vendor": "Community · Local MCP server & skills · wretcher207/reaper-daemon",
    "description": "Lets Claude read your REAPER session, set FX, write automation and measure mix moves. Runs on your computer next to REAPER and needs a one-time local install.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-reaper-daemon",
      "name": "Reaper Daemon",
      "description": "Lets Claude read your REAPER session, set FX, write automation and measure mix moves. Runs on your computer next to REAPER and needs a one-time local install.",
      "instructions": "Apply the \"Reaper Daemon\" plugin skill (wretcher207/reaper-daemon · Local MCP server & skills): Lets Claude read your REAPER session, set FX, write automation and measure mix moves. Runs on your computer next to REAPER and needs a one-time local install.",
      "enabled": true
    }
  },
  {
    "key": "mp-prepkit-product",
    "kind": "skill",
    "name": "prepkit-product",
    "vendor": "Community · Agent, command & skills · namht1st/prepkit-product",
    "description": "Product management skills: discovery synthesis, user research design, opportunity mapping, PRD authoring, prioritization, metrics analysis, engagement design, and validation.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-prepkit-product",
      "name": "prepkit-product",
      "description": "Product management skills: discovery synthesis, user research design, opportunity mapping, PRD authoring, prioritization, metrics analysis, engagement design, and validation.",
      "instructions": "Apply the \"prepkit-product\" plugin skill (namht1st/prepkit-product · Agent, command & skills): Product management skills: discovery synthesis, user research design, opportunity mapping, PRD authoring, prioritization, metrics analysis, engagement design, and validation.",
      "enabled": true
    }
  },
  {
    "key": "mp-cashflow",
    "kind": "skill",
    "name": "cashflow",
    "vendor": "Community · Connector & skills · cashflow-tech/plugin",
    "description": "Personal finance ledger for AI agents. Connect your bank accounts via Plaid, then query spending, track recurring bills, categorize transactions, and get financial recaps — all through MCP tools with OAuth authentication.",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cashflow",
      "name": "cashflow",
      "description": "Personal finance ledger for AI agents. Connect your bank accounts via Plaid, then query spending, track recurring bills, categorize transactions, and get financial recaps — all through MCP tools with OAuth authentication.",
      "instructions": "Apply the \"cashflow\" plugin skill (cashflow-tech/plugin · Connector & skills): Personal finance ledger for AI agents. Connect your bank accounts via Plaid, then query spending, track recurring bills, categorize transactions, and get financial recaps — all through MCP tools with OAuth authentication.",
      "enabled": true
    }
  },
  {
    "key": "mp-planetscale",
    "kind": "skill",
    "name": "PlanetScale",
    "vendor": "Connector & skills · planetscale/claude-plugin",
    "description": "An authenticated hosted MCP server that accesses your PlanetScale organizations, databases, branches, schema, and Insights data. Query against your data, surface slow queries, and get organizational and account information.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-planetscale",
      "name": "PlanetScale",
      "description": "An authenticated hosted MCP server that accesses your PlanetScale organizations, databases, branches, schema, and Insights data. Query against your data, surface slow queries, and get organizational and account information.",
      "instructions": "Apply the \"PlanetScale\" plugin skill (planetscale/claude-plugin · Connector & skills): An authenticated hosted MCP server that accesses your PlanetScale organizations, databases, branches, schema, and Insights data. Query against your data, surface slow queries, and get organizational and account information.",
      "enabled": true
    }
  },
  {
    "key": "mp-partsplan",
    "kind": "skill",
    "name": "PartsPlan",
    "vendor": "Community · Connector & skills · bboinzg-dev/partsplan-plugin",
    "description": "Datasheet evidence for firmware, PCB design and circuit review: find a part's manufacturer datasheet and read the page with the register map, pinout, electrical table, graph or application circuit, with the document and page behind every answer.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-partsplan",
      "name": "PartsPlan",
      "description": "Datasheet evidence for firmware, PCB design and circuit review: find a part's manufacturer datasheet and read the page with the register map, pinout, electrical table, graph or application circuit, with the document and page behind every an",
      "instructions": "Apply the \"PartsPlan\" plugin skill (bboinzg-dev/partsplan-plugin · Connector & skills): Datasheet evidence for firmware, PCB design and circuit review: find a part's manufacturer datasheet and read the page with the register map, pinout, electrical table, graph or application circuit, with the document and page behind every answer.",
      "enabled": true
    }
  },
  {
    "key": "mp-sales-enablement-kit",
    "kind": "skill",
    "name": "Sales Enablement Kit",
    "vendor": "Community · Skills · grayskripko/marketing-skills",
    "description": "Get sellers ready and keep them sharp. Score a call you want coached against a behaviour rubric with a quoted line behind every score and recomputable talk and question counts; certify reps with a knowledge check keyed to your own material and a role-play buyer who keeps facts back until asked; plan a demo where every scene answers a pain the buyer stated; find which recurring buyer questions your sellers answer without proof, not at all, or differently; and plan a rep's path to selling alone",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-sales-enablement-kit",
      "name": "Sales Enablement Kit",
      "description": "Get sellers ready and keep them sharp. Score a call you want coached against a behaviour rubric with a quoted line behind every score and recomputable talk and question counts; certify reps with a knowledge check keyed to your own material ",
      "instructions": "Apply the \"Sales Enablement Kit\" plugin skill (grayskripko/marketing-skills · Skills): Get sellers ready and keep them sharp. Score a call you want coached against a behaviour rubric with a quoted line behind every score and recomputable talk and question counts; certify reps with a knowledge check keyed to your own material and a role-play buyer who keeps facts back until asked; plan a demo where every scene answers a pain the buyer stated; find which recurring buyer questions your sellers answer without proof, not at all, or differently; and plan a rep's path to selling alone",
      "enabled": true
    }
  },
  {
    "key": "mp-adb-mcp",
    "kind": "skill",
    "name": "adb-mcp",
    "vendor": "Community · Local MCP server & skills · iksnerd/adb-mcp",
    "description": "Drive an Android emulator or device over adb: screenshot, inspect UI, tap, type, build and test.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-adb-mcp",
      "name": "adb-mcp",
      "description": "Drive an Android emulator or device over adb: screenshot, inspect UI, tap, type, build and test.",
      "instructions": "Apply the \"adb-mcp\" plugin skill (iksnerd/adb-mcp · Local MCP server & skills): Drive an Android emulator or device over adb: screenshot, inspect UI, tap, type, build and test.",
      "enabled": true
    }
  },
  {
    "key": "mp-wem-price-compare",
    "kind": "skill",
    "name": "WEM Price Compare",
    "vendor": "Community · Commands, connector & skill · tonyxhufi/wem-price-compare-mcp",
    "description": "Compare a product's price across retailers with WEM — barcode-first matching, indicative prices, disclosed affiliate funding.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-wem-price-compare",
      "name": "WEM Price Compare",
      "description": "Compare a product's price across retailers with WEM — barcode-first matching, indicative prices, disclosed affiliate funding.",
      "instructions": "Apply the \"WEM Price Compare\" plugin skill (tonyxhufi/wem-price-compare-mcp · Commands, connector & skill): Compare a product's price across retailers with WEM — barcode-first matching, indicative prices, disclosed affiliate funding.",
      "enabled": true
    }
  },
  {
    "key": "mp-study-planner",
    "kind": "skill",
    "name": "Study Planner",
    "vendor": "Community · Skill · zothken/study-planner",
    "description": "Builds and maintains a personal study planner (Studienplaner) as a live artifact: this term's course catalogue with ratings, clash-checked timetable, wishlist and progress against the examination regulations. Imports from Stud.IP and other campus systems; German and English.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-study-planner",
      "name": "Study Planner",
      "description": "Builds and maintains a personal study planner (Studienplaner) as a live artifact: this term's course catalogue with ratings, clash-checked timetable, wishlist and progress against the examination regulations. Imports from Stud.IP and other ",
      "instructions": "Apply the \"Study Planner\" plugin skill (zothken/study-planner · Skill): Builds and maintains a personal study planner (Studienplaner) as a live artifact: this term's course catalogue with ratings, clash-checked timetable, wishlist and progress against the examination regulations. Imports from Stud.IP and other campus systems; German and English.",
      "enabled": true
    }
  },
  {
    "key": "mp-loopky-flashcards",
    "kind": "skill",
    "name": "Loopky flashcards",
    "vendor": "Community · Skill · jvsena42/loopky",
    "description": "Anki-style spaced-repetition flashcards from Claude: build a deck from any topic, import an Anki .apkg or a TSV, add pictures and a language pair for listening and speaking practice, then study it in the free Loopky app on Android and iOS.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-loopky-flashcards",
      "name": "Loopky flashcards",
      "description": "Anki-style spaced-repetition flashcards from Claude: build a deck from any topic, import an Anki .apkg or a TSV, add pictures and a language pair for listening and speaking practice, then study it in the free Loopky app on Android and iOS.",
      "instructions": "Apply the \"Loopky flashcards\" plugin skill (jvsena42/loopky · Skill): Anki-style spaced-repetition flashcards from Claude: build a deck from any topic, import an Anki .apkg or a TSV, add pictures and a language pair for listening and speaking practice, then study it in the free Loopky app on Android and iOS.",
      "enabled": true
    }
  },
  {
    "key": "mp-generative-art",
    "kind": "skill",
    "name": "Generative Art",
    "vendor": "Community · Skill · camilleroux/genart-skill",
    "description": "Create long-form generative art with Claude: deterministic hash-seeded rendering, resolution-agnostic output, traits and rarity design, preview capture, a determinism verification procedure, and platform guides for Art Blocks, ABX, 256ART, Verse, Highlight, Plottables, bootloader.art and Artpoint.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-generative-art",
      "name": "Generative Art",
      "description": "Create long-form generative art with Claude: deterministic hash-seeded rendering, resolution-agnostic output, traits and rarity design, preview capture, a determinism verification procedure, and platform guides for Art Blocks, ABX, 256ART, ",
      "instructions": "Apply the \"Generative Art\" plugin skill (camilleroux/genart-skill · Skill): Create long-form generative art with Claude: deterministic hash-seeded rendering, resolution-agnostic output, traits and rarity design, preview capture, a determinism verification procedure, and platform guides for Art Blocks, ABX, 256ART, Verse, Highlight, Plottables, bootloader.art and Artpoint.",
      "enabled": true
    }
  },
  {
    "key": "mp-slidely",
    "kind": "skill",
    "name": "Slidely",
    "vendor": "Community · Connector & skill · slidely-ai/slidely-claude-plugin",
    "description": "Create and edit slides in Claude.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-slidely",
      "name": "Slidely",
      "description": "Create and edit slides in Claude.",
      "instructions": "Apply the \"Slidely\" plugin skill (slidely-ai/slidely-claude-plugin · Connector & skill): Create and edit slides in Claude.",
      "enabled": true
    }
  },
  {
    "key": "mp-agentic-harness",
    "kind": "skill",
    "name": "agentic-harness",
    "vendor": "Community · Command & skills · mrbogomips/agentic-harness",
    "description": "Stand up, assess, and maintain an agentic harness in an existing repo. A meta-tool that generates project-specific agent teams and the skills they use, then assesses how effectively they are used. When a spec-driven development system or an issue tracker is present, the generated orchestrator coordinates with it — activating the spec workflow and resuming on hand-back, pulling ready work and writing status back. When a repo-native tracker and a human tracker (Jira, Linear, GitHub Issues)",
    "brandId": "atlassian",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-agentic-harness",
      "name": "agentic-harness",
      "description": "Stand up, assess, and maintain an agentic harness in an existing repo. A meta-tool that generates project-specific agent teams and the skills they use, then assesses how effectively they are used. When a spec-driven development system or an",
      "instructions": "Apply the \"agentic-harness\" plugin skill (mrbogomips/agentic-harness · Command & skills): Stand up, assess, and maintain an agentic harness in an existing repo. A meta-tool that generates project-specific agent teams and the skills they use, then assesses how effectively they are used. When a spec-driven development system or an issue tracker is present, the generated orchestrator coordinates with it — activating the spec workflow and resuming on hand-back, pulling ready work and writing status back. When a repo-native tracker and a human tracker (Jira, Linear, GitHub Issues)",
      "enabled": true
    }
  },
  {
    "key": "mp-assistantlabs-personal-assistant-for-business",
    "kind": "skill",
    "name": "AssistantLabs — Personal Assistant for Business",
    "vendor": "Community · Skill · aaddrick/attention-control",
    "description": "Your personal assistant for business. WhatsApp Business automation, Instagram and email replies, helpdesk and customer support, CRM and lead follow-up, appointment booking, social media, email marketing and Meta ads, for small businesses and Shopify stores. You approve everything that reaches a customer. Agents, commands, connectors & skills assistant-labs/claude-plugin attention-control Community Air traffic control discipline for Claude Code output, written for a reader with ADHD: action first, one meaning per word, state restated every turn.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-assistantlabs-personal-assistant-for-business",
      "name": "AssistantLabs — Personal Assistant for Business",
      "description": "Your personal assistant for business. WhatsApp Business automation, Instagram and email replies, helpdesk and customer support, CRM and lead follow-up, appointment booking, social media, email marketing and Meta ads, for small businesses an",
      "instructions": "Apply the \"AssistantLabs — Personal Assistant for Business\" plugin skill (aaddrick/attention-control · Skill): Your personal assistant for business. WhatsApp Business automation, Instagram and email replies, helpdesk and customer support, CRM and lead follow-up, appointment booking, social media, email marketing and Meta ads, for small businesses and Shopify stores. You approve everything that reaches a customer. Agents, commands, connectors & skills assistant-labs/claude-plugin attention-control Community Air traffic control discipline for Claude Code output, written for a reader with ADHD: action first, one meaning per word, state restated every turn.",
      "enabled": true
    }
  },
  {
    "key": "mp-property-management-operator",
    "kind": "skill",
    "name": "Property Management Operator",
    "vendor": "Community · Skill · revuitysystems/revuity-property-management-operator",
    "description": "Property management workflow support for resident requests, maintenance triage, vendors, inspections, renewals, delinquencies, and operating reviews.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-property-management-operator",
      "name": "Property Management Operator",
      "description": "Property management workflow support for resident requests, maintenance triage, vendors, inspections, renewals, delinquencies, and operating reviews.",
      "instructions": "Apply the \"Property Management Operator\" plugin skill (revuitysystems/revuity-property-management-operator · Skill): Property management workflow support for resident requests, maintenance triage, vendors, inspections, renewals, delinquencies, and operating reviews.",
      "enabled": true
    }
  },
  {
    "key": "mp-agent-design",
    "kind": "skill",
    "name": "Agent Design",
    "vendor": "Community · Skills · grayskripko/marketing-skills",
    "description": "Design an AI agent for one process: decide whether an agent is needed, then write its implementation specification. Use when you ask for AI agent design, an agent vs workflow decision, or an agent specification from pasted process notes, traces, logs, configs, transcripts or files. Map the work, choose the control pattern, and define inputs, tools, action limits, human review, stopping conditions and observable success for one process. Not for deploying agents, assigning workers or repairing a",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-agent-design",
      "name": "Agent Design",
      "description": "Design an AI agent for one process: decide whether an agent is needed, then write its implementation specification. Use when you ask for AI agent design, an agent vs workflow decision, or an agent specification from pasted process notes, tr",
      "instructions": "Apply the \"Agent Design\" plugin skill (grayskripko/marketing-skills · Skills): Design an AI agent for one process: decide whether an agent is needed, then write its implementation specification. Use when you ask for AI agent design, an agent vs workflow decision, or an agent specification from pasted process notes, traces, logs, configs, transcripts or files. Map the work, choose the control pattern, and define inputs, tools, action limits, human review, stopping conditions and observable success for one process. Not for deploying agents, assigning workers or repairing a",
      "enabled": true
    }
  },
  {
    "key": "mp-compact-ready",
    "kind": "skill",
    "name": "Compact Ready",
    "vendor": "Community · Skill · bablobanov/compact-ready",
    "description": "For Claude Code: before /compact, finish the current plan stage or stop where your decision is needed, save a handoff file, and print one ready-to-paste /compact line.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-compact-ready",
      "name": "Compact Ready",
      "description": "For Claude Code: before /compact, finish the current plan stage or stop where your decision is needed, save a handoff file, and print one ready-to-paste /compact line.",
      "instructions": "Apply the \"Compact Ready\" plugin skill (bablobanov/compact-ready · Skill): For Claude Code: before /compact, finish the current plan stage or stop where your decision is needed, save a handoff file, and print one ready-to-paste /compact line.",
      "enabled": true
    }
  },
  {
    "key": "mp-pyvar-portfolio-analytics",
    "kind": "skill",
    "name": "pyvar-portfolio-analytics",
    "vendor": "Skill · fibtecltd/pyvar",
    "description": "50 functions: Markowitz/BL/risk-parity, Sharpe/Sortino, Brinson, FF5, PCA, HMM, ESG",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-pyvar-portfolio-analytics",
      "name": "pyvar-portfolio-analytics",
      "description": "50 functions: Markowitz/BL/risk-parity, Sharpe/Sortino, Brinson, FF5, PCA, HMM, ESG",
      "instructions": "Apply the \"pyvar-portfolio-analytics\" plugin skill (fibtecltd/pyvar · Skill): 50 functions: Markowitz/BL/risk-parity, Sharpe/Sortino, Brinson, FF5, PCA, HMM, ESG",
      "enabled": true
    }
  },
  {
    "key": "mp-cloudinary",
    "kind": "skill",
    "name": "Cloudinary",
    "vendor": "Connectors & skills · cloudinary-devs/cloudinary-plugin",
    "description": "Use Cloudinary directly in Claude. Manage assets, apply transformations, optimize media, and more through natural conversation.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cloudinary",
      "name": "Cloudinary",
      "description": "Use Cloudinary directly in Claude. Manage assets, apply transformations, optimize media, and more through natural conversation.",
      "instructions": "Apply the \"Cloudinary\" plugin skill (cloudinary-devs/cloudinary-plugin · Connectors & skills): Use Cloudinary directly in Claude. Manage assets, apply transformations, optimize media, and more through natural conversation.",
      "enabled": true
    }
  },
  {
    "key": "mp-databases-on-aws",
    "kind": "skill",
    "name": "databases-on-aws",
    "vendor": "Skills · msishariful/claude-token-inspector",
    "description": "Expert database guidance for the AWS database portfolio. Design schemas, execute queries, handle migrations, and choose the right database for your workload. Hook, local MCP servers, connector & skill awslabs/agent-plugins Token Inspector Community Inspect and identify bloated context — find large files, redundant instructions, and unnecessary content consuming your token budget",
    "brandId": "aws",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-databases-on-aws",
      "name": "databases-on-aws",
      "description": "Expert database guidance for the AWS database portfolio. Design schemas, execute queries, handle migrations, and choose the right database for your workload. Hook, local MCP servers, connector & skill awslabs/agent-plugins Token Inspector C",
      "instructions": "Apply the \"databases-on-aws\" plugin skill (msishariful/claude-token-inspector · Skills): Expert database guidance for the AWS database portfolio. Design schemas, execute queries, handle migrations, and choose the right database for your workload. Hook, local MCP servers, connector & skill awslabs/agent-plugins Token Inspector Community Inspect and identify bloated context — find large files, redundant instructions, and unnecessary content consuming your token budget",
      "enabled": true
    }
  },
  {
    "key": "mp-growthbook-skills",
    "kind": "skill",
    "name": "GrowthBook Skills",
    "vendor": "Skills · growthbook/skills",
    "description": "Domain skills for the full GrowthBook feature flag, experimentation, and product analytics lifecycle.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-growthbook-skills",
      "name": "GrowthBook Skills",
      "description": "Domain skills for the full GrowthBook feature flag, experimentation, and product analytics lifecycle.",
      "instructions": "Apply the \"GrowthBook Skills\" plugin skill (growthbook/skills · Skills): Domain skills for the full GrowthBook feature flag, experimentation, and product analytics lifecycle.",
      "enabled": true
    }
  },
  {
    "key": "mp-openjev-for-claude-code",
    "kind": "skill",
    "name": "OpenJev for Claude Code",
    "vendor": "Community · Local MCP server & skill · darwintechlab/claude-jev",
    "description": "Jev System One for Claude Code — typed Choice/Noul/Score decisions via live TypeSafe API (same 5 tools as opencode-openjev, no mock).",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-openjev-for-claude-code",
      "name": "OpenJev for Claude Code",
      "description": "Jev System One for Claude Code — typed Choice/Noul/Score decisions via live TypeSafe API (same 5 tools as opencode-openjev, no mock).",
      "instructions": "Apply the \"OpenJev for Claude Code\" plugin skill (darwintechlab/claude-jev · Local MCP server & skill): Jev System One for Claude Code — typed Choice/Noul/Score decisions via live TypeSafe API (same 5 tools as opencode-openjev, no mock).",
      "enabled": true
    }
  },
  {
    "key": "mp-sumo-logic",
    "kind": "skill",
    "name": "Sumo Logic",
    "vendor": "Connector & skills · sumologic/sumologic-ai-plugins",
    "description": "Sumo Logic observability for Claude Code. Investigate logs, analyze incidents, check alerts, review security insights, and manage dashboards using the Sumo Logic MCP server.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-sumo-logic",
      "name": "Sumo Logic",
      "description": "Sumo Logic observability for Claude Code. Investigate logs, analyze incidents, check alerts, review security insights, and manage dashboards using the Sumo Logic MCP server.",
      "instructions": "Apply the \"Sumo Logic\" plugin skill (sumologic/sumologic-ai-plugins · Connector & skills): Sumo Logic observability for Claude Code. Investigate logs, analyze incidents, check alerts, review security insights, and manage dashboards using the Sumo Logic MCP server.",
      "enabled": true
    }
  },
  {
    "key": "mp-image-enhancer",
    "kind": "skill",
    "name": "Image Enhancer",
    "vendor": "New · Connector & skill · By MegaScenes",
    "description": "Image enhancer: sharpen and restore a blurry, noisy or old photo from your MegaScenes library, with cleaner detail, less grain and restored faces, at a higher resolution.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-image-enhancer",
      "name": "Image Enhancer",
      "description": "Image enhancer: sharpen and restore a blurry, noisy or old photo from your MegaScenes library, with cleaner detail, less grain and restored faces, at a higher resolution.",
      "instructions": "Apply the \"Image Enhancer\" plugin skill (By MegaScenes · Connector & skill): Image enhancer: sharpen and restore a blurry, noisy or old photo from your MegaScenes library, with cleaner detail, less grain and restored faces, at a higher resolution.",
      "enabled": true
    }
  },
  {
    "key": "mp-sana-from-workday",
    "kind": "skill",
    "name": "Sana from Workday",
    "vendor": "Connector & skills · By Workday",
    "description": "Beta Use Sana to get answers and act in Workday without switching tools. Check time-off balances and submit requests, review pay, find policies, file expenses, or approve transactions. HR and finance self-service are live, with more as admins enable agents. Sana respects each person’s Workday permissions and approval chains. Requires a Workday UMSA. Beta: admins can apply for access here: https://forms.gle/pz138pmAUE8x92B46",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-sana-from-workday",
      "name": "Sana from Workday",
      "description": "Beta Use Sana to get answers and act in Workday without switching tools. Check time-off balances and submit requests, review pay, find policies, file expenses, or approve transactions. HR and finance self-service are live, with more as admi",
      "instructions": "Apply the \"Sana from Workday\" plugin skill (By Workday · Connector & skills): Beta Use Sana to get answers and act in Workday without switching tools. Check time-off balances and submit requests, review pay, find policies, file expenses, or approve transactions. HR and finance self-service are live, with more as admins enable agents. Sana respects each person’s Workday permissions and approval chains. Requires a Workday UMSA. Beta: admins can apply for access here: https://forms.gle/pz138pmAUE8x92B46",
      "enabled": true
    }
  },
  {
    "key": "mp-insightpins-for-pinterest",
    "kind": "skill",
    "name": "InsightPins for Pinterest",
    "vendor": "Community · Commands, connector & skills · shapito27/pins-toolkit",
    "description": "Create, review and optimize Pinterest pins from any article, product or recipe URL, and build or check Pinterest bulk upload CSV files. Renders 1000x1500 pins from InsightPins templates and applies pin design and copywriting best practices.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-insightpins-for-pinterest",
      "name": "InsightPins for Pinterest",
      "description": "Create, review and optimize Pinterest pins from any article, product or recipe URL, and build or check Pinterest bulk upload CSV files. Renders 1000x1500 pins from InsightPins templates and applies pin design and copywriting best practices.",
      "instructions": "Apply the \"InsightPins for Pinterest\" plugin skill (shapito27/pins-toolkit · Commands, connector & skills): Create, review and optimize Pinterest pins from any article, product or recipe URL, and build or check Pinterest bulk upload CSV files. Renders 1000x1500 pins from InsightPins templates and applies pin design and copywriting best practices.",
      "enabled": true
    }
  },
  {
    "key": "mp-zenmoney-personal-finance",
    "kind": "skill",
    "name": "Zenmoney: personal finance",
    "vendor": "Community · Connector & skill · zenmoney/skills",
    "description": "Your finances in Claude: automatic bank sync across the EU, plus daily, weekly and monthly briefs on what's changed, what's coming up and what needs your attention",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-zenmoney-personal-finance",
      "name": "Zenmoney: personal finance",
      "description": "Your finances in Claude: automatic bank sync across the EU, plus daily, weekly and monthly briefs on what's changed, what's coming up and what needs your attention",
      "instructions": "Apply the \"Zenmoney: personal finance\" plugin skill (zenmoney/skills · Connector & skill): Your finances in Claude: automatic bank sync across the EU, plus daily, weekly and monthly briefs on what's changed, what's coming up and what needs your attention",
      "enabled": true
    }
  },
  {
    "key": "mp-lawdiver",
    "kind": "skill",
    "name": "LawDiver",
    "vendor": "Community · Connector & skills · dumpsticks/lawdiver-claude-plugin",
    "description": "Search and verify U.S. federal and state caselaw, statutes, and citations with LawDiver. Jurisdiction-scoped research, interactive case and authority viewer, full opinion text, citation checks, and good-law / treatment signals.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-lawdiver",
      "name": "LawDiver",
      "description": "Search and verify U.S. federal and state caselaw, statutes, and citations with LawDiver. Jurisdiction-scoped research, interactive case and authority viewer, full opinion text, citation checks, and good-law / treatment signals.",
      "instructions": "Apply the \"LawDiver\" plugin skill (dumpsticks/lawdiver-claude-plugin · Connector & skills): Search and verify U.S. federal and state caselaw, statutes, and citations with LawDiver. Jurisdiction-scoped research, interactive case and authority viewer, full opinion text, citation checks, and good-law / treatment signals.",
      "enabled": true
    }
  },
  {
    "key": "mp-buildkite",
    "kind": "skill",
    "name": "Buildkite",
    "vendor": "Skills · buildkite/skills",
    "description": "Official Buildkite skills for Claude Code, Cursor, and other AI coding agents — pipelines, migration, preflight, agent runtime, CLI, and API",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-buildkite",
      "name": "Buildkite",
      "description": "Official Buildkite skills for Claude Code, Cursor, and other AI coding agents — pipelines, migration, preflight, agent runtime, CLI, and API",
      "instructions": "Apply the \"Buildkite\" plugin skill (buildkite/skills · Skills): Official Buildkite skills for Claude Code, Cursor, and other AI coding agents — pipelines, migration, preflight, agent runtime, CLI, and API",
      "enabled": true
    }
  },
  {
    "key": "mp-klicktipp",
    "kind": "skill",
    "name": "KlickTipp",
    "vendor": "Community · Connector & skills · klicktipp/agent-plugins",
    "description": "KlickTipp toolkit: write, review and prepare KlickTipp email newsletters — drafts, block-by-block content, audience, sender, test sends and the dispatch confirmation — manage contacts, tags, custom fields and the opt-in processes of the account with their confirmation email, and read the statistics of its sends, tags and automations, over the KlickTipp MCP server.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-klicktipp",
      "name": "KlickTipp",
      "description": "KlickTipp toolkit: write, review and prepare KlickTipp email newsletters — drafts, block-by-block content, audience, sender, test sends and the dispatch confirmation — manage contacts, tags, custom fields and the opt-in processes of the acc",
      "instructions": "Apply the \"KlickTipp\" plugin skill (klicktipp/agent-plugins · Connector & skills): KlickTipp toolkit: write, review and prepare KlickTipp email newsletters — drafts, block-by-block content, audience, sender, test sends and the dispatch confirmation — manage contacts, tags, custom fields and the opt-in processes of the account with their confirmation email, and read the statistics of its sends, tags and automations, over the KlickTipp MCP server.",
      "enabled": true
    }
  },
  {
    "key": "mp-arxitect",
    "kind": "skill",
    "name": "Arxitect",
    "vendor": "Community · Hook, agents & skills · andonimichael/arxitect",
    "description": "Enforces best-practice software design & architecture",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-arxitect",
      "name": "Arxitect",
      "description": "Enforces best-practice software design & architecture",
      "instructions": "Apply the \"Arxitect\" plugin skill (andonimichael/arxitect · Hook, agents & skills): Enforces best-practice software design & architecture",
      "enabled": true
    }
  },
  {
    "key": "mp-prompt-brain",
    "kind": "skill",
    "name": "Prompt Brain",
    "vendor": "Community · Skills · tarekst/prompt-brain",
    "description": "Optimize and migrate prompts — analyze weaknesses, apply best practices, and migrate a prompt from one model to another, each with a changelog.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-prompt-brain",
      "name": "Prompt Brain",
      "description": "Optimize and migrate prompts — analyze weaknesses, apply best practices, and migrate a prompt from one model to another, each with a changelog.",
      "instructions": "Apply the \"Prompt Brain\" plugin skill (tarekst/prompt-brain · Skills): Optimize and migrate prompts — analyze weaknesses, apply best practices, and migrate a prompt from one model to another, each with a changelog.",
      "enabled": true
    }
  },
  {
    "key": "mp-atlassian-forge-skills",
    "kind": "skill",
    "name": "Atlassian Forge Skills",
    "vendor": "Connectors & skills · atlassian/forge-skills",
    "description": "Forge app builder skill bundle with Forge MCP configuration for Atlassian Forge workflows.",
    "brandId": "atlassian",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-atlassian-forge-skills",
      "name": "Atlassian Forge Skills",
      "description": "Forge app builder skill bundle with Forge MCP configuration for Atlassian Forge workflows.",
      "instructions": "Apply the \"Atlassian Forge Skills\" plugin skill (atlassian/forge-skills · Connectors & skills): Forge app builder skill bundle with Forge MCP configuration for Atlassian Forge workflows.",
      "enabled": true
    }
  },
  {
    "key": "mp-adsagent",
    "kind": "skill",
    "name": "AdsAgent",
    "vendor": "Community · Connectors & skills · adsagents/adsagent-ai-skills",
    "description": "AdsAgent tri-channel Claude plugin: hosted MCP connections (Meta, Google Ads, TikTok) plus behavior skills for safer ad operations.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-adsagent",
      "name": "AdsAgent",
      "description": "AdsAgent tri-channel Claude plugin: hosted MCP connections (Meta, Google Ads, TikTok) plus behavior skills for safer ad operations.",
      "instructions": "Apply the \"AdsAgent\" plugin skill (adsagents/adsagent-ai-skills · Connectors & skills): AdsAgent tri-channel Claude plugin: hosted MCP connections (Meta, Google Ads, TikTok) plus behavior skills for safer ad operations.",
      "enabled": true
    }
  },
  {
    "key": "mp-intuitive-software-design",
    "kind": "skill",
    "name": "Intuitive Software Design",
    "vendor": "Community · Skills · arcanedge-ai/intuitive-software-design",
    "description": "Design and evaluate software around users' real tasks, clear decisions, and reliable connected experiences.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-intuitive-software-design",
      "name": "Intuitive Software Design",
      "description": "Design and evaluate software around users' real tasks, clear decisions, and reliable connected experiences.",
      "instructions": "Apply the \"Intuitive Software Design\" plugin skill (arcanedge-ai/intuitive-software-design · Skills): Design and evaluate software around users' real tasks, clear decisions, and reliable connected experiences.",
      "enabled": true
    }
  },
  {
    "key": "mp-consistent-ui",
    "kind": "skill",
    "name": "consistent-ui",
    "vendor": "Community · Skill · thevrus/consistent-ui",
    "description": "Enforce UI consistency across an entire codebase — detects drift in spacing, typography, colors, components, iconography, and interaction patterns across web, native mobile, and server-rendered templates. Generates a P0-P3 report and remediation plan.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-consistent-ui",
      "name": "consistent-ui",
      "description": "Enforce UI consistency across an entire codebase — detects drift in spacing, typography, colors, components, iconography, and interaction patterns across web, native mobile, and server-rendered templates. Generates a P0-P3 report and remedi",
      "instructions": "Apply the \"consistent-ui\" plugin skill (thevrus/consistent-ui · Skill): Enforce UI consistency across an entire codebase — detects drift in spacing, typography, colors, components, iconography, and interaction patterns across web, native mobile, and server-rendered templates. Generates a P0-P3 report and remediation plan.",
      "enabled": true
    }
  },
  {
    "key": "mp-legalzoom",
    "kind": "skill",
    "name": "legalzoom",
    "vendor": "Command, connector & skill · legalzoom/claude-plugins",
    "description": "LegalZoom Plugin - AI-powered business legal assistance with contract review and attorney consultation",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-legalzoom",
      "name": "legalzoom",
      "description": "LegalZoom Plugin - AI-powered business legal assistance with contract review and attorney consultation",
      "instructions": "Apply the \"legalzoom\" plugin skill (legalzoom/claude-plugins · Command, connector & skill): LegalZoom Plugin - AI-powered business legal assistance with contract review and attorney consultation",
      "enabled": true
    }
  },
  {
    "key": "mp-iceberg",
    "kind": "skill",
    "name": "iceberg",
    "vendor": "Community · Hook, agents & skills · gagoar/iceberg",
    "description": "Apply Hemingway writing rules to technical documentation — inline, intentional, clean.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-iceberg",
      "name": "iceberg",
      "description": "Apply Hemingway writing rules to technical documentation — inline, intentional, clean.",
      "instructions": "Apply the \"iceberg\" plugin skill (gagoar/iceberg · Hook, agents & skills): Apply Hemingway writing rules to technical documentation — inline, intentional, clean.",
      "enabled": true
    }
  },
  {
    "key": "mp-conversiontools",
    "kind": "skill",
    "name": "conversiontools",
    "vendor": "Community · Connector & skills · conversiontools/agent-skills",
    "description": "Convert files between 140+ formats using Conversion Tools. Two surfaces - the ctio CLI (preferred when shell access is available) and the hosted MCP server (zero-install). Supports documents, data formats (incl. Parquet), images (incl. JXL), audio, video, e-books, OCR, AI extraction, text-to-speech (TTS), speech-to-text (STT), subtitles (SRT, VTT, ASS), and website screenshots.",
    "brandId": "skill-video",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-conversiontools",
      "name": "conversiontools",
      "description": "Convert files between 140+ formats using Conversion Tools. Two surfaces - the ctio CLI (preferred when shell access is available) and the hosted MCP server (zero-install). Supports documents, data formats (incl. Parquet), images (incl. JXL)",
      "instructions": "Apply the \"conversiontools\" plugin skill (conversiontools/agent-skills · Connector & skills): Convert files between 140+ formats using Conversion Tools. Two surfaces - the ctio CLI (preferred when shell access is available) and the hosted MCP server (zero-install). Supports documents, data formats (incl. Parquet), images (incl. JXL), audio, video, e-books, OCR, AI extraction, text-to-speech (TTS), speech-to-text (STT), subtitles (SRT, VTT, ASS), and website screenshots.",
      "enabled": true
    }
  },
  {
    "key": "mp-cv-skills",
    "kind": "skill",
    "name": "cv-skills",
    "vendor": "Community · Hook & skills · garg-aayush/cv-skills",
    "description": "Skills for performing classical image processing operations: format conversion, SVG rendering, resize/crop/rotate, color adjustment, filters, segmentation/morphology, and compositing/blending",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cv-skills",
      "name": "cv-skills",
      "description": "Skills for performing classical image processing operations: format conversion, SVG rendering, resize/crop/rotate, color adjustment, filters, segmentation/morphology, and compositing/blending",
      "instructions": "Apply the \"cv-skills\" plugin skill (garg-aayush/cv-skills · Hook & skills): Skills for performing classical image processing operations: format conversion, SVG rendering, resize/crop/rotate, color adjustment, filters, segmentation/morphology, and compositing/blending",
      "enabled": true
    }
  },
  {
    "key": "mp-agent-discussion",
    "kind": "skill",
    "name": "agent-discussion",
    "vendor": "Community · Skill · cyrusxyl/agent-discussion",
    "description": "Coordinate multi-agent debates across different AI platforms (Claude Code, Antigravity, Copilot, Gemini CLI, etc.) using a shared file protocol. Each agent reads one skill and handles everything autonomously — intros, turn-taking, and consensus.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-agent-discussion",
      "name": "agent-discussion",
      "description": "Coordinate multi-agent debates across different AI platforms (Claude Code, Antigravity, Copilot, Gemini CLI, etc.) using a shared file protocol. Each agent reads one skill and handles everything autonomously — intros, turn-taking, and conse",
      "instructions": "Apply the \"agent-discussion\" plugin skill (cyrusxyl/agent-discussion · Skill): Coordinate multi-agent debates across different AI platforms (Claude Code, Antigravity, Copilot, Gemini CLI, etc.) using a shared file protocol. Each agent reads one skill and handles everything autonomously — intros, turn-taking, and consensus.",
      "enabled": true
    }
  },
  {
    "key": "mp-sumup",
    "kind": "skill",
    "name": "sumup",
    "vendor": "Connector & skills · sumup/sumup-skills",
    "description": "Skills for SumUp payment integrations across terminal and online checkout flows",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-sumup",
      "name": "sumup",
      "description": "Skills for SumUp payment integrations across terminal and online checkout flows",
      "instructions": "Apply the \"sumup\" plugin skill (sumup/sumup-skills · Connector & skills): Skills for SumUp payment integrations across terminal and online checkout flows",
      "enabled": true
    }
  },
  {
    "key": "mp-zindex",
    "kind": "skill",
    "name": "Zindex",
    "vendor": "Community · Connector & skill · zindexai/zindex",
    "description": "Immutable agent diagrams: the Zindex skill and the Zindex MCP server at https://api.zindex.ai/mcp.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-zindex",
      "name": "Zindex",
      "description": "Immutable agent diagrams: the Zindex skill and the Zindex MCP server at https://api.zindex.ai/mcp.",
      "instructions": "Apply the \"Zindex\" plugin skill (zindexai/zindex · Connector & skill): Immutable agent diagrams: the Zindex skill and the Zindex MCP server at https://api.zindex.ai/mcp.",
      "enabled": true
    }
  },
  {
    "key": "mp-litigaci-n-contencioso-administrativa-espa-a",
    "kind": "skill",
    "name": "Litigación Contencioso-Administrativa España",
    "vendor": "Community · Connectors & skills · derechovirtual/jurisprudenciator",
    "description": "Plugin de litigación contencioso-administrativa para despachos en España. Cubre el ciclo completo: plazos de caducidad y silencio, vía previa y recursos administrativos, recurso contencioso, demanda, procedimientos abreviado y sancionador, responsabilidad patrimonial, medidas cautelares, apelación, casación y ejecución contra la Administración. Conforme a la LJCA y a las Leyes 39/2015 y 40/2015 (reformas del RD-ley 5/2023, el RD-ley 6/2023 y la LO 1/2025). Se apoya en el conector",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-litigaci-n-contencioso-administrativa-espa-a",
      "name": "Litigación Contencioso-Administrativa España",
      "description": "Plugin de litigación contencioso-administrativa para despachos en España. Cubre el ciclo completo: plazos de caducidad y silencio, vía previa y recursos administrativos, recurso contencioso, demanda, procedimientos abreviado y sancionador, ",
      "instructions": "Apply the \"Litigación Contencioso-Administrativa España\" plugin skill (derechovirtual/jurisprudenciator · Connectors & skills): Plugin de litigación contencioso-administrativa para despachos en España. Cubre el ciclo completo: plazos de caducidad y silencio, vía previa y recursos administrativos, recurso contencioso, demanda, procedimientos abreviado y sancionador, responsabilidad patrimonial, medidas cautelares, apelación, casación y ejecución contra la Administración. Conforme a la LJCA y a las Leyes 39/2015 y 40/2015 (reformas del RD-ley 5/2023, el RD-ley 6/2023 y la LO 1/2025). Se apoya en el conector",
      "enabled": true
    }
  },
  {
    "key": "mp-screenshotone",
    "kind": "skill",
    "name": "ScreenshotOne",
    "vendor": "Community · Connector & skill · screenshotone/screenshotone-claude-plugin",
    "description": "Capture website screenshots, extract clean Markdown, and check ScreenshotOne usage through the hosted MCP server.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-screenshotone",
      "name": "ScreenshotOne",
      "description": "Capture website screenshots, extract clean Markdown, and check ScreenshotOne usage through the hosted MCP server.",
      "instructions": "Apply the \"ScreenshotOne\" plugin skill (screenshotone/screenshotone-claude-plugin · Connector & skill): Capture website screenshots, extract clean Markdown, and check ScreenshotOne usage through the hosted MCP server.",
      "enabled": true
    }
  },
  {
    "key": "mp-ste-explain",
    "kind": "skill",
    "name": "STE Explain",
    "vendor": "Community · Skill · ryanjmichie-git/ste-explain",
    "description": "Explains topics and rewrites text in the style of Simplified Technical English: short sentences, active voice, one instruction per step. It keeps the content and does not summarize it. It is not an official ASD-STE100 tool.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ste-explain",
      "name": "STE Explain",
      "description": "Explains topics and rewrites text in the style of Simplified Technical English: short sentences, active voice, one instruction per step. It keeps the content and does not summarize it. It is not an official ASD-STE100 tool.",
      "instructions": "Apply the \"STE Explain\" plugin skill (ryanjmichie-git/ste-explain · Skill): Explains topics and rewrites text in the style of Simplified Technical English: short sentences, active voice, one instruction per step. It keeps the content and does not summarize it. It is not an official ASD-STE100 tool.",
      "enabled": true
    }
  },
  {
    "key": "mp-tickerlayer",
    "kind": "skill",
    "name": "TickerLayer",
    "vendor": "Community · Connector & skill · tickerlayer/agent-plugin",
    "description": "Latest prices, price history and market hours for crypto, forex, stocks, indices, ETFs, commodities, perpetual futures and bond yields, plus an interactive markets board.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-tickerlayer",
      "name": "TickerLayer",
      "description": "Latest prices, price history and market hours for crypto, forex, stocks, indices, ETFs, commodities, perpetual futures and bond yields, plus an interactive markets board.",
      "instructions": "Apply the \"TickerLayer\" plugin skill (tickerlayer/agent-plugin · Connector & skill): Latest prices, price history and market hours for crypto, forex, stocks, indices, ETFs, commodities, perpetual futures and bond yields, plus an interactive markets board.",
      "enabled": true
    }
  },
  {
    "key": "mp-blackrock-advisor-center",
    "kind": "skill",
    "name": "BlackRock Advisor Center",
    "vendor": "Connector & skills · blackrock/advisor-center-agent-skills",
    "description": "BlackRock Advisor Center 360° skills for AC360 capability routing, guided benchmark selection, guided portfolio building, portfolio observations and opportunities, wealth projections, portfolio review, and capital gains and tax analysis using Advisor Center MCP tools.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-blackrock-advisor-center",
      "name": "BlackRock Advisor Center",
      "description": "BlackRock Advisor Center 360° skills for AC360 capability routing, guided benchmark selection, guided portfolio building, portfolio observations and opportunities, wealth projections, portfolio review, and capital gains and tax analysis usi",
      "instructions": "Apply the \"BlackRock Advisor Center\" plugin skill (blackrock/advisor-center-agent-skills · Connector & skills): BlackRock Advisor Center 360° skills for AC360 capability routing, guided benchmark selection, guided portfolio building, portfolio observations and opportunities, wealth projections, portfolio review, and capital gains and tax analysis using Advisor Center MCP tools.",
      "enabled": true
    }
  },
  {
    "key": "mp-form-creator",
    "kind": "skill",
    "name": "Form Creator",
    "vendor": "New · Connector & skills · By Jotform Inc.",
    "description": "Build surveys, registration and RSVP forms, and feedback forms. Preview forms and analyze responses.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-form-creator",
      "name": "Form Creator",
      "description": "Build surveys, registration and RSVP forms, and feedback forms. Preview forms and analyze responses.",
      "instructions": "Apply the \"Form Creator\" plugin skill (By Jotform Inc. · Connector & skills): Build surveys, registration and RSVP forms, and feedback forms. Preview forms and analyze responses.",
      "enabled": true
    }
  },
  {
    "key": "mp-proseshape",
    "kind": "skill",
    "name": "ProseShape",
    "vendor": "Community · Skill · aieda1l/proseshape",
    "description": "Rewrite or write prose so it reads as chosen by a person, not defaulted by a model, while keeping every fact, quotation, plot event, and the writer's voice.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-proseshape",
      "name": "ProseShape",
      "description": "Rewrite or write prose so it reads as chosen by a person, not defaulted by a model, while keeping every fact, quotation, plot event, and the writer's voice.",
      "instructions": "Apply the \"ProseShape\" plugin skill (aieda1l/proseshape · Skill): Rewrite or write prose so it reads as chosen by a person, not defaulted by a model, while keeping every fact, quotation, plot event, and the writer's voice.",
      "enabled": true
    }
  },
  {
    "key": "mp-tomescout-toolkit",
    "kind": "skill",
    "name": "TomeScout Toolkit",
    "vendor": "Community · Connector & skills · semrebayrak/tomescout-claude-plugin",
    "description": "KDP listing tools for self-published authors: pack the seven KDP keyword boxes, check a listing against KDP's published guidelines, compare royalties across Amazon stores and estimate sales from a Best Sellers Rank. Calculation only; nothing is fetched from Amazon.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-tomescout-toolkit",
      "name": "TomeScout Toolkit",
      "description": "KDP listing tools for self-published authors: pack the seven KDP keyword boxes, check a listing against KDP's published guidelines, compare royalties across Amazon stores and estimate sales from a Best Sellers Rank. Calculation only; nothin",
      "instructions": "Apply the \"TomeScout Toolkit\" plugin skill (semrebayrak/tomescout-claude-plugin · Connector & skills): KDP listing tools for self-published authors: pack the seven KDP keyword boxes, check a listing against KDP's published guidelines, compare royalties across Amazon stores and estimate sales from a Best Sellers Rank. Calculation only; nothing is fetched from Amazon.",
      "enabled": true
    }
  },
  {
    "key": "mp-iso-24495-plain-language",
    "kind": "skill",
    "name": "ISO 24495 Plain Language",
    "vendor": "Community · Skills · gazmagik/iso-24495",
    "description": "Seven skills that apply plain language principles inspired by the ISO 24495 series, covering prose, code, and a user-invoked text audit.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-iso-24495-plain-language",
      "name": "ISO 24495 Plain Language",
      "description": "Seven skills that apply plain language principles inspired by the ISO 24495 series, covering prose, code, and a user-invoked text audit.",
      "instructions": "Apply the \"ISO 24495 Plain Language\" plugin skill (gazmagik/iso-24495 · Skills): Seven skills that apply plain language principles inspired by the ISO 24495 series, covering prose, code, and a user-invoked text audit.",
      "enabled": true
    }
  },
  {
    "key": "mp-fullstory",
    "kind": "skill",
    "name": "Fullstory",
    "vendor": "Agent, connector & skills · fullstorydev/fullstory-skills",
    "description": "Connect Claude to Fullstory to query behavioral analytics, session replays, and customer experience insights.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-fullstory",
      "name": "Fullstory",
      "description": "Connect Claude to Fullstory to query behavioral analytics, session replays, and customer experience insights.",
      "instructions": "Apply the \"Fullstory\" plugin skill (fullstorydev/fullstory-skills · Agent, connector & skills): Connect Claude to Fullstory to query behavioral analytics, session replays, and customer experience insights.",
      "enabled": true
    }
  },
  {
    "key": "mp-community-reddit-marketing",
    "kind": "skill",
    "name": "Community & Reddit Marketing",
    "vendor": "Community · Skills · grayskripko/marketing-skills",
    "description": "Community marketing without astroturfing. Before someone connected to a product posts in a forum, subreddit, chat server or launch site they don't run, check the draft against the venue's own rules (pasted, or one public rules page) and get a verdict: Post, Revise, Ask the moderators first or Do not post. Or learn how to promote there before writing anything. Map how to take part in communities you already belong to, set up an ambassador or employee-advocacy programme with a disclosure kit and",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-community-reddit-marketing",
      "name": "Community & Reddit Marketing",
      "description": "Community marketing without astroturfing. Before someone connected to a product posts in a forum, subreddit, chat server or launch site they don't run, check the draft against the venue's own rules (pasted, or one public rules page) and get",
      "instructions": "Apply the \"Community & Reddit Marketing\" plugin skill (grayskripko/marketing-skills · Skills): Community marketing without astroturfing. Before someone connected to a product posts in a forum, subreddit, chat server or launch site they don't run, check the draft against the venue's own rules (pasted, or one public rules page) and get a verdict: Post, Revise, Ask the moderators first or Do not post. Or learn how to promote there before writing anything. Map how to take part in communities you already belong to, set up an ambassador or employee-advocacy programme with a disclosure kit and",
      "enabled": true
    }
  },
  {
    "key": "mp-litigaci-n-laboral-espa-a",
    "kind": "skill",
    "name": "Litigación Laboral España",
    "vendor": "Community · Connectors & skills · derechovirtual/jurisprudenciator",
    "description": "Plugin de litigación laboral y de Seguridad Social para despachos en España. Gestiona la cartera y redacta escritos: papeleta de conciliación, reclamación previa, demandas (despido, cantidad, art. 50 ET, TRADE, incapacidad, contingencia), procedimientos especiales (tutela, conflicto y despido colectivo), recursos (suplicación y casación para la unificación de doctrina) y ejecución laboral. Cumple LRJS, ET y LGSS (RD-ley 6/2023, LO 1/2025). Se apoya en el conector Jurisprudenciator para la",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-litigaci-n-laboral-espa-a",
      "name": "Litigación Laboral España",
      "description": "Plugin de litigación laboral y de Seguridad Social para despachos en España. Gestiona la cartera y redacta escritos: papeleta de conciliación, reclamación previa, demandas (despido, cantidad, art. 50 ET, TRADE, incapacidad, contingencia), p",
      "instructions": "Apply the \"Litigación Laboral España\" plugin skill (derechovirtual/jurisprudenciator · Connectors & skills): Plugin de litigación laboral y de Seguridad Social para despachos en España. Gestiona la cartera y redacta escritos: papeleta de conciliación, reclamación previa, demandas (despido, cantidad, art. 50 ET, TRADE, incapacidad, contingencia), procedimientos especiales (tutela, conflicto y despido colectivo), recursos (suplicación y casación para la unificación de doctrina) y ejecución laboral. Cumple LRJS, ET y LGSS (RD-ley 6/2023, LO 1/2025). Se apoya en el conector Jurisprudenciator para la",
      "enabled": true
    }
  },
  {
    "key": "mp-litigaci-n-penal-espa-a",
    "kind": "skill",
    "name": "Litigación Penal España",
    "vendor": "Community · Connectors & skills · derechovirtual/jurisprudenciator",
    "description": "Plugin de litigación penal para despachos en España. Cubre el ciclo completo: asistencia al detenido, plazos (art. 324 LECrim, prescripción), denuncia y querella, acusación particular, recursos de reforma y apelación, acusación y defensa, prueba ilícita, conformidad, juicio rápido, violencia de género, medidas cautelares, personas jurídicas, jurado, casación y ejecución. Conforme a LECrim y CP (reformas LO 1/2025 y LO 1/2026). Se apoya en el conector Jurisprudenciator para la jurisprudencia",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-litigaci-n-penal-espa-a",
      "name": "Litigación Penal España",
      "description": "Plugin de litigación penal para despachos en España. Cubre el ciclo completo: asistencia al detenido, plazos (art. 324 LECrim, prescripción), denuncia y querella, acusación particular, recursos de reforma y apelación, acusación y defensa, p",
      "instructions": "Apply the \"Litigación Penal España\" plugin skill (derechovirtual/jurisprudenciator · Connectors & skills): Plugin de litigación penal para despachos en España. Cubre el ciclo completo: asistencia al detenido, plazos (art. 324 LECrim, prescripción), denuncia y querella, acusación particular, recursos de reforma y apelación, acusación y defensa, prueba ilícita, conformidad, juicio rápido, violencia de género, medidas cautelares, personas jurídicas, jurado, casación y ejecución. Conforme a LECrim y CP (reformas LO 1/2025 y LO 1/2026). Se apoya en el conector Jurisprudenciator para la jurisprudencia",
      "enabled": true
    }
  },
  {
    "key": "mp-clickhouse-best-practices",
    "kind": "skill",
    "name": "clickhouse-best-practices",
    "vendor": "Skills · clickhouse/agent-skills",
    "description": "28 best practice rules for ClickHouse schema design, query optimization, and data ingestion — prioritized by impact",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-clickhouse-best-practices",
      "name": "clickhouse-best-practices",
      "description": "28 best practice rules for ClickHouse schema design, query optimization, and data ingestion — prioritized by impact",
      "instructions": "Apply the \"clickhouse-best-practices\" plugin skill (clickhouse/agent-skills · Skills): 28 best practice rules for ClickHouse schema design, query optimization, and data ingestion — prioritized by impact",
      "enabled": true
    }
  },
  {
    "key": "mp-heptabase",
    "kind": "skill",
    "name": "Heptabase",
    "vendor": "Community · Connector & skill · heptameta/heptabase-agent-plugins",
    "description": "Connect AI agents to Heptabase to search, read, create, and update knowledge through the hosted MCP server.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-heptabase",
      "name": "Heptabase",
      "description": "Connect AI agents to Heptabase to search, read, create, and update knowledge through the hosted MCP server.",
      "instructions": "Apply the \"Heptabase\" plugin skill (heptameta/heptabase-agent-plugins · Connector & skill): Connect AI agents to Heptabase to search, read, create, and update knowledge through the hosted MCP server.",
      "enabled": true
    }
  },
  {
    "key": "mp-acumatica-plugin",
    "kind": "skill",
    "name": "Acumatica Plugin",
    "vendor": "Community · Local MCP server & skills · allanwei/claude-acu-try",
    "description": "Interact with Acumatica ERP using natural language — read, write, update, and report across Finance, Inventory, and CRM.",
    "brandId": "skill-finance",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-acumatica-plugin",
      "name": "Acumatica Plugin",
      "description": "Interact with Acumatica ERP using natural language — read, write, update, and report across Finance, Inventory, and CRM.",
      "instructions": "Apply the \"Acumatica Plugin\" plugin skill (allanwei/claude-acu-try · Local MCP server & skills): Interact with Acumatica ERP using natural language — read, write, update, and report across Finance, Inventory, and CRM.",
      "enabled": true
    }
  },
  {
    "key": "mp-openclips",
    "kind": "skill",
    "name": "OpenClips",
    "vendor": "Community · Connector & skills · openclips/skills",
    "description": "Make ad creative from your product catalogue with OpenClips: image ads, marketing videos and creator clips, through the OpenClips MCP server.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-openclips",
      "name": "OpenClips",
      "description": "Make ad creative from your product catalogue with OpenClips: image ads, marketing videos and creator clips, through the OpenClips MCP server.",
      "instructions": "Apply the \"OpenClips\" plugin skill (openclips/skills · Connector & skills): Make ad creative from your product catalogue with OpenClips: image ads, marketing videos and creator clips, through the OpenClips MCP server.",
      "enabled": true
    }
  },
  {
    "key": "mp-logrocket",
    "kind": "skill",
    "name": "logrocket",
    "vendor": "Connector & skill · logrocket/logrocket-claude-plugin",
    "description": "Connect Claude Code to LogRocket to query session replays, metrics, issues, and user behavior using natural language.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-logrocket",
      "name": "logrocket",
      "description": "Connect Claude Code to LogRocket to query session replays, metrics, issues, and user behavior using natural language.",
      "instructions": "Apply the \"logrocket\" plugin skill (logrocket/logrocket-claude-plugin · Connector & skill): Connect Claude Code to LogRocket to query session replays, metrics, issues, and user behavior using natural language.",
      "enabled": true
    }
  },
  {
    "key": "mp-writers-room",
    "kind": "skill",
    "name": "Writers' Room",
    "vendor": "Community · Skill · tessera1985/writers-room",
    "description": "Claude skills for screenwriters. They give notes on your pages. They never write the script for you.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-writers-room",
      "name": "Writers' Room",
      "description": "Claude skills for screenwriters. They give notes on your pages. They never write the script for you.",
      "instructions": "Apply the \"Writers' Room\" plugin skill (tessera1985/writers-room · Skill): Claude skills for screenwriters. They give notes on your pages. They never write the script for you.",
      "enabled": true
    }
  },
  {
    "key": "mp-effort-optimizer",
    "kind": "skill",
    "name": "Effort Optimizer",
    "vendor": "Community · Skill · mmc7676/skills",
    "description": "Skill that matches reasoning and verification effort to a task's real stakes: fast on mechanical, reversible steps; slow and directly verified on auth, security, production, or claims you will act on unchecked.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-effort-optimizer",
      "name": "Effort Optimizer",
      "description": "Skill that matches reasoning and verification effort to a task's real stakes: fast on mechanical, reversible steps; slow and directly verified on auth, security, production, or claims you will act on unchecked.",
      "instructions": "Apply the \"Effort Optimizer\" plugin skill (mmc7676/skills · Skill): Skill that matches reasoning and verification effort to a task's real stakes: fast on mechanical, reversible steps; slow and directly verified on auth, security, production, or claims you will act on unchecked.",
      "enabled": true
    }
  },
  {
    "key": "mp-auto-research",
    "kind": "skill",
    "name": "Auto Research",
    "vendor": "Community · Skill · gyoz-ai/auto-research",
    "description": "Autonomous skill improvement through parallel research agents using the autoresearch methodology",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-auto-research",
      "name": "Auto Research",
      "description": "Autonomous skill improvement through parallel research agents using the autoresearch methodology",
      "instructions": "Apply the \"Auto Research\" plugin skill (gyoz-ai/auto-research · Skill): Autonomous skill improvement through parallel research agents using the autoresearch methodology",
      "enabled": true
    }
  },
  {
    "key": "mp-claude-code-tts",
    "kind": "skill",
    "name": "claude-code-tts",
    "vendor": "Community · Hook, command & skill · tailracehq/claude-code-tts",
    "description": "Speaks agent responses aloud on macOS, Windows, and Linux (with optional cloud voices). Sanitizes markdown into a per-voice utterance queue (prose vs. heading voice), reads on the Stop hook, and coordinates playback across sessions. Part of agent-tts (Claude Code, Cursor, Antigravity).",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-claude-code-tts",
      "name": "claude-code-tts",
      "description": "Speaks agent responses aloud on macOS, Windows, and Linux (with optional cloud voices). Sanitizes markdown into a per-voice utterance queue (prose vs. heading voice), reads on the Stop hook, and coordinates playback across sessions. Part of",
      "instructions": "Apply the \"claude-code-tts\" plugin skill (tailracehq/claude-code-tts · Hook, command & skill): Speaks agent responses aloud on macOS, Windows, and Linux (with optional cloud voices). Sanitizes markdown into a per-voice utterance queue (prose vs. heading voice), reads on the Stop hook, and coordinates playback across sessions. Part of agent-tts (Claude Code, Cursor, Antigravity).",
      "enabled": true
    }
  },
  {
    "key": "mp-cache-guard",
    "kind": "skill",
    "name": "Cache Guard",
    "vendor": "Community · Hooks & skill · agulhas-labs/claude-plugins",
    "description": "Warns once before a message that will cost far more than usual: a large Claude Code context whose prompt cache has expired, or a model or effort change that resets it. Shows the estimated cost, and offers a handoff file written by a cheap model in the background so you can /clear instead.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cache-guard",
      "name": "Cache Guard",
      "description": "Warns once before a message that will cost far more than usual: a large Claude Code context whose prompt cache has expired, or a model or effort change that resets it. Shows the estimated cost, and offers a handoff file written by a cheap m",
      "instructions": "Apply the \"Cache Guard\" plugin skill (agulhas-labs/claude-plugins · Hooks & skill): Warns once before a message that will cost far more than usual: a large Claude Code context whose prompt cache has expired, or a model or effort change that resets it. Shows the estimated cost, and offers a handoff file written by a cheap model in the background so you can /clear instead.",
      "enabled": true
    }
  },
  {
    "key": "mp-hypd-ai-paid-ads-analytics",
    "kind": "skill",
    "name": "HYPD AI - Paid Ads & Analytics",
    "vendor": "Community · Commands, connector & skills · hypd-ai/hypd-claude-plugin",
    "description": "Google Ads, Meta (Facebook) Ads, Google Analytics (GA4) and Merchant Center analysis in plain language. Campaign performance, ROAS breakdowns, wasted-spend checks, creative and audience insights, funnels and attribution, Shopping feed diagnostics, keyword and competitor research, and landing-page checks. Read-only: HYPD reports on your accounts and never changes your campaigns.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-hypd-ai-paid-ads-analytics",
      "name": "HYPD AI - Paid Ads & Analytics",
      "description": "Google Ads, Meta (Facebook) Ads, Google Analytics (GA4) and Merchant Center analysis in plain language. Campaign performance, ROAS breakdowns, wasted-spend checks, creative and audience insights, funnels and attribution, Shopping feed diagn",
      "instructions": "Apply the \"HYPD AI - Paid Ads & Analytics\" plugin skill (hypd-ai/hypd-claude-plugin · Commands, connector & skills): Google Ads, Meta (Facebook) Ads, Google Analytics (GA4) and Merchant Center analysis in plain language. Campaign performance, ROAS breakdowns, wasted-spend checks, creative and audience insights, funnels and attribution, Shopping feed diagnostics, keyword and competitor research, and landing-page checks. Read-only: HYPD reports on your accounts and never changes your campaigns.",
      "enabled": true
    }
  },
  {
    "key": "mp-receipts",
    "kind": "skill",
    "name": "receipts",
    "vendor": "Skill · anthropics/claude-plugins-official",
    "description": "A personal Claude Code impact report for justifying your usage to a manager or a self-review: what you shipped, which projects it went to, and each project's share of your usage. Reads your ~/.claude/projects transcripts and runs read-only git locally; only counts and project names are sent to write it up, and the report stays on your machine.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-receipts",
      "name": "receipts",
      "description": "A personal Claude Code impact report for justifying your usage to a manager or a self-review: what you shipped, which projects it went to, and each project's share of your usage. Reads your ~/.claude/projects transcripts and runs read-only ",
      "instructions": "Apply the \"receipts\" plugin skill (anthropics/claude-plugins-official · Skill): A personal Claude Code impact report for justifying your usage to a manager or a self-review: what you shipped, which projects it went to, and each project's share of your usage. Reads your ~/.claude/projects transcripts and runs read-only git locally; only counts and project names are sent to write it up, and the report stays on your machine.",
      "enabled": true
    }
  },
  {
    "key": "mp-design-steward",
    "kind": "skill",
    "name": "Design Steward",
    "vendor": "Community · Skills · enoevol81/enoevol-plugins",
    "description": "Design Steward takes a website or app from design feedback to a verified fix. Mark up a live page with notes, drawings and preview edits, then turn that feedback into a clear list of issues with testable acceptance criteria. Check which design rules your project has actually settled on and where its docs and code disagree, update the docs once you decide, and make the changes with a progress log you can pause and resume. Finally, confirm each fix at the screen sizes you care about. A cleanup",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-design-steward",
      "name": "Design Steward",
      "description": "Design Steward takes a website or app from design feedback to a verified fix. Mark up a live page with notes, drawings and preview edits, then turn that feedback into a clear list of issues with testable acceptance criteria. Check which des",
      "instructions": "Apply the \"Design Steward\" plugin skill (enoevol81/enoevol-plugins · Skills): Design Steward takes a website or app from design feedback to a verified fix. Mark up a live page with notes, drawings and preview edits, then turn that feedback into a clear list of issues with testable acceptance criteria. Check which design rules your project has actually settled on and where its docs and code disagree, update the docs once you decide, and make the changes with a progress log you can pause and resume. Finally, confirm each fix at the screen sizes you care about. A cleanup",
      "enabled": true
    }
  },
  {
    "key": "mp-qa-my-app",
    "kind": "skill",
    "name": "QA My App",
    "vendor": "Community · Hooks, agents & skills · elwizard33/qa-my-app",
    "description": "End-to-end QA testing as a Claude Code plugin. Auto-discovers your stack and routes, drives every page in a real browser via the bundled Playwright MCP, runs the whole platform in parallel test-runner subagents, verifies each result against a schema, and files defects to GitHub/Jira/Azure DevOps if connected. No test code to write — the plugin understands your app from source.",
    "brandId": "atlassian",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-qa-my-app",
      "name": "QA My App",
      "description": "End-to-end QA testing as a Claude Code plugin. Auto-discovers your stack and routes, drives every page in a real browser via the bundled Playwright MCP, runs the whole platform in parallel test-runner subagents, verifies each result against",
      "instructions": "Apply the \"QA My App\" plugin skill (elwizard33/qa-my-app · Hooks, agents & skills): End-to-end QA testing as a Claude Code plugin. Auto-discovers your stack and routes, drives every page in a real browser via the bundled Playwright MCP, runs the whole platform in parallel test-runner subagents, verifies each result against a schema, and files defects to GitHub/Jira/Azure DevOps if connected. No test code to write — the plugin understands your app from source.",
      "enabled": true
    }
  },
  {
    "key": "mp-mixpanel",
    "kind": "skill",
    "name": "Mixpanel",
    "vendor": "Skills · mixpanel/ai-plugins",
    "description": "Mixpanel skills for AI coding agents — analytics, dashboards, experiments, lexicon, and tracking implementation. Works with the Mixpanel MCP server or the mixpanel-headless SDK.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-mixpanel",
      "name": "Mixpanel",
      "description": "Mixpanel skills for AI coding agents — analytics, dashboards, experiments, lexicon, and tracking implementation. Works with the Mixpanel MCP server or the mixpanel-headless SDK.",
      "instructions": "Apply the \"Mixpanel\" plugin skill (mixpanel/ai-plugins · Skills): Mixpanel skills for AI coding agents — analytics, dashboards, experiments, lexicon, and tracking implementation. Works with the Mixpanel MCP server or the mixpanel-headless SDK.",
      "enabled": true
    }
  },
  {
    "key": "mp-gc-ai",
    "kind": "skill",
    "name": "GC AI",
    "vendor": "Agent, connector & skills · gc-ai-inc/gc-ai-claude-plugin",
    "description": "Work in your GC AI legal knowledge base from Claude: upload documents, run review playbooks, and ask questions grounded in your own files, all as you.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-gc-ai",
      "name": "GC AI",
      "description": "Work in your GC AI legal knowledge base from Claude: upload documents, run review playbooks, and ask questions grounded in your own files, all as you.",
      "instructions": "Apply the \"GC AI\" plugin skill (gc-ai-inc/gc-ai-claude-plugin · Agent, connector & skills): Work in your GC AI legal knowledge base from Claude: upload documents, run review playbooks, and ask questions grounded in your own files, all as you.",
      "enabled": true
    }
  },
  {
    "key": "mp-multi-mail",
    "kind": "skill",
    "name": "Multi Mail",
    "vendor": "Community · Connector & skills · lumman-lab/multi-mail",
    "description": "Gmail, Outlook, Hotmail, iCloud and Fastmail mailboxes - several at once, one search across all.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-multi-mail",
      "name": "Multi Mail",
      "description": "Gmail, Outlook, Hotmail, iCloud and Fastmail mailboxes - several at once, one search across all.",
      "instructions": "Apply the \"Multi Mail\" plugin skill (lumman-lab/multi-mail · Connector & skills): Gmail, Outlook, Hotmail, iCloud and Fastmail mailboxes - several at once, one search across all.",
      "enabled": true
    }
  },
  {
    "key": "mp-jobs-by-foundrole",
    "kind": "skill",
    "name": "Jobs by FoundRole",
    "vendor": "Community · Connector & skills · foundrole/jobs-mcp-proxy",
    "description": "Find remote jobs and jobs near you, compare pay, check how your resume fits a role, and get resume tailoring suggestions. Track applications, set follow-up reminders, and get job alerts.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-jobs-by-foundrole",
      "name": "Jobs by FoundRole",
      "description": "Find remote jobs and jobs near you, compare pay, check how your resume fits a role, and get resume tailoring suggestions. Track applications, set follow-up reminders, and get job alerts.",
      "instructions": "Apply the \"Jobs by FoundRole\" plugin skill (foundrole/jobs-mcp-proxy · Connector & skills): Find remote jobs and jobs near you, compare pay, check how your resume fits a role, and get resume tailoring suggestions. Track applications, set follow-up reminders, and get job alerts.",
      "enabled": true
    }
  },
  {
    "key": "mp-responsive-check-mobile-layout-tester",
    "kind": "skill",
    "name": "Responsive Check: Mobile Layout Tester",
    "vendor": "Community · Command & skill · petrovicistefan/claude-code-plugins",
    "description": "Screenshot any page at phone, tablet and desktop sizes and find horizontal overflow and layout bugs. Uses the Chrome or Edge you already have, nothing to install.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-responsive-check-mobile-layout-tester",
      "name": "Responsive Check: Mobile Layout Tester",
      "description": "Screenshot any page at phone, tablet and desktop sizes and find horizontal overflow and layout bugs. Uses the Chrome or Edge you already have, nothing to install.",
      "instructions": "Apply the \"Responsive Check: Mobile Layout Tester\" plugin skill (petrovicistefan/claude-code-plugins · Command & skill): Screenshot any page at phone, tablet and desktop sizes and find horizontal overflow and layout bugs. Uses the Chrome or Edge you already have, nothing to install.",
      "enabled": true
    }
  },
  {
    "key": "mp-zsl-superpowers",
    "kind": "skill",
    "name": "ZSL Superpowers",
    "vendor": "Community · Skills · zunosmartlabs/zsl-superpowers",
    "description": "Agent skills for real engineering, not vibe coding. End-to-end loop: PRD → vertical-slice issues → parallel TDD → one consolidated PR. Plus standalone helpers for triage, diagnose, and code-review.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-zsl-superpowers",
      "name": "ZSL Superpowers",
      "description": "Agent skills for real engineering, not vibe coding. End-to-end loop: PRD → vertical-slice issues → parallel TDD → one consolidated PR. Plus standalone helpers for triage, diagnose, and code-review.",
      "instructions": "Apply the \"ZSL Superpowers\" plugin skill (zunosmartlabs/zsl-superpowers · Skills): Agent skills for real engineering, not vibe coding. End-to-end loop: PRD → vertical-slice issues → parallel TDD → one consolidated PR. Plus standalone helpers for triage, diagnose, and code-review.",
      "enabled": true
    }
  },
  {
    "key": "mp-e2e-test-generator-playwright-and-cypress-tests",
    "kind": "skill",
    "name": "E2E Test Generator: Playwright and Cypress Tests",
    "vendor": "Community · Commands & skill · petrovicistefan/claude-code-plugins",
    "description": "Write Playwright or Cypress end-to-end tests from your real routes, forms and buttons, using stable selectors, and find the pages that need test hooks first.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-e2e-test-generator-playwright-and-cypress-tests",
      "name": "E2E Test Generator: Playwright and Cypress Tests",
      "description": "Write Playwright or Cypress end-to-end tests from your real routes, forms and buttons, using stable selectors, and find the pages that need test hooks first.",
      "instructions": "Apply the \"E2E Test Generator: Playwright and Cypress Tests\" plugin skill (petrovicistefan/claude-code-plugins · Commands & skill): Write Playwright or Cypress end-to-end tests from your real routes, forms and buttons, using stable selectors, and find the pages that need test hooks first.",
      "enabled": true
    }
  },
  {
    "key": "mp-persona",
    "kind": "skill",
    "name": "Persona",
    "vendor": "Community · Skill · tatertot365/claude-persona-plugin",
    "description": "Activate, list, create, edit, delete, or deactivate expert personas that shape how Claude assists you. Spawn a single persona as a sub-agent for a specific task, or run multiple relevant personas in parallel.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-persona",
      "name": "Persona",
      "description": "Activate, list, create, edit, delete, or deactivate expert personas that shape how Claude assists you. Spawn a single persona as a sub-agent for a specific task, or run multiple relevant personas in parallel.",
      "instructions": "Apply the \"Persona\" plugin skill (tatertot365/claude-persona-plugin · Skill): Activate, list, create, edit, delete, or deactivate expert personas that shape how Claude assists you. Spawn a single persona as a sub-agent for a specific task, or run multiple relevant personas in parallel.",
      "enabled": true
    }
  },
  {
    "key": "mp-pigment",
    "kind": "skill",
    "name": "Pigment",
    "vendor": "Connector & skills · gopigment/ai-plugins",
    "description": "Analyze business data and build planning models in your Pigment workspace",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-pigment",
      "name": "Pigment",
      "description": "Analyze business data and build planning models in your Pigment workspace",
      "instructions": "Apply the \"Pigment\" plugin skill (gopigment/ai-plugins · Connector & skills): Analyze business data and build planning models in your Pigment workspace",
      "enabled": true
    }
  },
  {
    "key": "mp-sap-fiori-mcp-server",
    "kind": "skill",
    "name": "sap-fiori-mcp-server",
    "vendor": "Local MCP server & skills · sap/open-ux-tools",
    "description": "MCP server for SAP Fiori development tools for Claude Code. Build and modify SAP Fiori applications with AI assistance.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-sap-fiori-mcp-server",
      "name": "sap-fiori-mcp-server",
      "description": "MCP server for SAP Fiori development tools for Claude Code. Build and modify SAP Fiori applications with AI assistance.",
      "instructions": "Apply the \"sap-fiori-mcp-server\" plugin skill (sap/open-ux-tools · Local MCP server & skills): MCP server for SAP Fiori development tools for Claude Code. Build and modify SAP Fiori applications with AI assistance.",
      "enabled": true
    }
  },
  {
    "key": "mp-getemployed",
    "kind": "skill",
    "name": "GetEmployed",
    "vendor": "Community · Skills · linfootdeclan/getemployed",
    "description": "Starts by learning what job you want, then finds matching openings, builds tailored résumés and cover letters, fills applications for your review, contacts hiring managers, and tracks every reply.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-getemployed",
      "name": "GetEmployed",
      "description": "Starts by learning what job you want, then finds matching openings, builds tailored résumés and cover letters, fills applications for your review, contacts hiring managers, and tracks every reply.",
      "instructions": "Apply the \"GetEmployed\" plugin skill (linfootdeclan/getemployed · Skills): Starts by learning what job you want, then finds matching openings, builds tailored résumés and cover letters, fills applications for your review, contacts hiring managers, and tracks every reply.",
      "enabled": true
    }
  },
  {
    "key": "mp-learning-planner",
    "kind": "skill",
    "name": "learning-planner",
    "vendor": "Community · Skill · spyfighting/learning-planner",
    "description": "A learning companion skill that helps plan, track, and review self-directed learning journeys in structured phases. Supports natural language interaction (English & Chinese) and generates Obsidian-compatible markdown files with checkbox task tracking, progress summaries, and phase archives. Triggers on phrases like \"plan my study\", \"学习计划\", \"what should I learn next\", \"阶段结束\", \"review my progress\".",
    "brandId": "obsidian",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-learning-planner",
      "name": "learning-planner",
      "description": "A learning companion skill that helps plan, track, and review self-directed learning journeys in structured phases. Supports natural language interaction (English & Chinese) and generates Obsidian-compatible markdown files with checkbox tas",
      "instructions": "Apply the \"learning-planner\" plugin skill (spyfighting/learning-planner · Skill): A learning companion skill that helps plan, track, and review self-directed learning journeys in structured phases. Supports natural language interaction (English & Chinese) and generates Obsidian-compatible markdown files with checkbox task tracking, progress summaries, and phase archives. Triggers on phrases like \"plan my study\", \"学习计划\", \"what should I learn next\", \"阶段结束\", \"review my progress\".",
      "enabled": true
    }
  },
  {
    "key": "mp-meetnotes",
    "kind": "skill",
    "name": "MeetNotes",
    "vendor": "Community · Connector & skills · aabhasa/meetnotes-plugin",
    "description": "Your MeetNotes meetings inside Claude: search them, read speaker-labelled transcripts, pull the open action items, export minutes as PDF or Word, and send the MeetNotes Notetaker into a Zoom, Google Meet or Teams call.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-meetnotes",
      "name": "MeetNotes",
      "description": "Your MeetNotes meetings inside Claude: search them, read speaker-labelled transcripts, pull the open action items, export minutes as PDF or Word, and send the MeetNotes Notetaker into a Zoom, Google Meet or Teams call.",
      "instructions": "Apply the \"MeetNotes\" plugin skill (aabhasa/meetnotes-plugin · Connector & skills): Your MeetNotes meetings inside Claude: search them, read speaker-labelled transcripts, pull the open action items, export minutes as PDF or Word, and send the MeetNotes Notetaker into a Zoom, Google Meet or Teams call.",
      "enabled": true
    }
  },
  {
    "key": "mp-hig-compliance-auditor",
    "kind": "skill",
    "name": "HIG Compliance Auditor",
    "vendor": "Community · Skill · omrajguru05/hig-compliance-auditor",
    "description": "Audits codebases and design systems against Apple's Human Interface Guidelines, generates compliance reports with severity tiers, and applies fixes on user approval. Supports iOS, iPadOS, macOS, watchOS, tvOS, visionOS, and Web/PWA targets.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-hig-compliance-auditor",
      "name": "HIG Compliance Auditor",
      "description": "Audits codebases and design systems against Apple's Human Interface Guidelines, generates compliance reports with severity tiers, and applies fixes on user approval. Supports iOS, iPadOS, macOS, watchOS, tvOS, visionOS, and Web/PWA targets.",
      "instructions": "Apply the \"HIG Compliance Auditor\" plugin skill (omrajguru05/hig-compliance-auditor · Skill): Audits codebases and design systems against Apple's Human Interface Guidelines, generates compliance reports with severity tiers, and applies fixes on user approval. Supports iOS, iPadOS, macOS, watchOS, tvOS, visionOS, and Web/PWA targets.",
      "enabled": true
    }
  },
  {
    "key": "mp-context-handoff",
    "kind": "skill",
    "name": "Context Handoff",
    "vendor": "Community · Hook, command & skill · abhaygunhalkar/context-handoff-plugin",
    "description": "Generates a curated session handoff summary (decisions, rejected alternatives, open blockers) so you can bring context from Claude Code into a Claude Desktop/Claude.ai chat without re-explaining your project from scratch.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-context-handoff",
      "name": "Context Handoff",
      "description": "Generates a curated session handoff summary (decisions, rejected alternatives, open blockers) so you can bring context from Claude Code into a Claude Desktop/Claude.ai chat without re-explaining your project from scratch.",
      "instructions": "Apply the \"Context Handoff\" plugin skill (abhaygunhalkar/context-handoff-plugin · Hook, command & skill): Generates a curated session handoff summary (decisions, rejected alternatives, open blockers) so you can bring context from Claude Code into a Claude Desktop/Claude.ai chat without re-explaining your project from scratch.",
      "enabled": true
    }
  },
  {
    "key": "mp-finance-ops-skills-index",
    "kind": "skill",
    "name": "Finance & Ops Skills Index",
    "vendor": "Community · Skill · mosofin/finance-ops-skills-index",
    "description": "Which agent skills should I use for QuickBooks, Xero, Stripe or Shopify finance work? Name a goal — month-end close, bank recs, collections — and get a step-by-step plan of skills that run on your platforms, with a warning wherever a skill can write to your books or move money.",
    "brandId": "stripe",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-finance-ops-skills-index",
      "name": "Finance & Ops Skills Index",
      "description": "Which agent skills should I use for QuickBooks, Xero, Stripe or Shopify finance work? Name a goal — month-end close, bank recs, collections — and get a step-by-step plan of skills that run on your platforms, with a warning wherever a skill ",
      "instructions": "Apply the \"Finance & Ops Skills Index\" plugin skill (mosofin/finance-ops-skills-index · Skill): Which agent skills should I use for QuickBooks, Xero, Stripe or Shopify finance work? Name a goal — month-end close, bank recs, collections — and get a step-by-step plan of skills that run on your platforms, with a warning wherever a skill can write to your books or move money.",
      "enabled": true
    }
  },
  {
    "key": "mp-gitbook",
    "kind": "skill",
    "name": "GitBook",
    "vendor": "Connector & skills · gitbookio/gitbook-skills",
    "description": "Comprehensive skill for GitBook documentation — create, manage, and author GitBook sites end-to-end via the GitBook MCP, REST API and Git Sync, plus OpenAPI reference docs and integrations.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-gitbook",
      "name": "GitBook",
      "description": "Comprehensive skill for GitBook documentation — create, manage, and author GitBook sites end-to-end via the GitBook MCP, REST API and Git Sync, plus OpenAPI reference docs and integrations.",
      "instructions": "Apply the \"GitBook\" plugin skill (gitbookio/gitbook-skills · Connector & skills): Comprehensive skill for GitBook documentation — create, manage, and author GitBook sites end-to-end via the GitBook MCP, REST API and Git Sync, plus OpenAPI reference docs and integrations.",
      "enabled": true
    }
  },
  {
    "key": "mp-miro",
    "kind": "skill",
    "name": "Miro",
    "vendor": "Community · Connector & skills · miroapp/miro-ai",
    "description": "Secure access to Miro boards. Enables AI to read board context, create diagrams, and generate code with enterprise-grade security.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-miro",
      "name": "Miro",
      "description": "Secure access to Miro boards. Enables AI to read board context, create diagrams, and generate code with enterprise-grade security.",
      "instructions": "Apply the \"Miro\" plugin skill (miroapp/miro-ai · Connector & skills): Secure access to Miro boards. Enables AI to read board context, create diagrams, and generate code with enterprise-grade security.",
      "enabled": true
    }
  },
  {
    "key": "mp-aso-specialist",
    "kind": "skill",
    "name": "ASO Specialist",
    "vendor": "Community · Skill · l2thaj/aso-specialist-skill",
    "description": "Write App Store and Google Play listings that fit every character limit, pass review, and rank, in any language.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-aso-specialist",
      "name": "ASO Specialist",
      "description": "Write App Store and Google Play listings that fit every character limit, pass review, and rank, in any language.",
      "instructions": "Apply the \"ASO Specialist\" plugin skill (l2thaj/aso-specialist-skill · Skill): Write App Store and Google Play listings that fit every character limit, pass review, and rank, in any language.",
      "enabled": true
    }
  },
  {
    "key": "mp-advisorppc-google-ads-analytics-tag-manager-search-conso",
    "kind": "skill",
    "name": "AdvisorPPC - Google Ads, Analytics, Tag Manager, Search Console and YouTube Connector",
    "vendor": "Community · Connector & skills · advisorppc/advisorppc-plugin",
    "description": "Work on your real ad accounts from Claude Code: audit Google Ads campaigns, pull performance reports across Google Ads, Google Analytics 4 and Search Console, inspect Tag Manager setups, review YouTube channel stats, and manage budgets and campaigns on paid plans.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-advisorppc-google-ads-analytics-tag-manager-search-conso",
      "name": "AdvisorPPC - Google Ads, Analytics, Tag Manager, Search Console and YouTube Conn",
      "description": "Work on your real ad accounts from Claude Code: audit Google Ads campaigns, pull performance reports across Google Ads, Google Analytics 4 and Search Console, inspect Tag Manager setups, review YouTube channel stats, and manage budgets and ",
      "instructions": "Apply the \"AdvisorPPC - Google Ads, Analytics, Tag Manager, Search Console and YouTube Connector\" plugin skill (advisorppc/advisorppc-plugin · Connector & skills): Work on your real ad accounts from Claude Code: audit Google Ads campaigns, pull performance reports across Google Ads, Google Analytics 4 and Search Console, inspect Tag Manager setups, review YouTube channel stats, and manage budgets and campaigns on paid plans.",
      "enabled": true
    }
  },
  {
    "key": "mp-shopify-devkit",
    "kind": "skill",
    "name": "Shopify DevKit",
    "vendor": "Community · Commands & skill · praneybehl/llm-wiki-plugin",
    "description": "Scaffold Shopify Online Store 2.0 themes, generate Liquid sections, scaffold Shopify Functions and checkout extensions, and audit themes for performance and security. Hooks, agents, commands & skills mohitkale/shopify-devkit llm-wiki-plugin icon llm-wiki-plugin Community Build a shared Markdown knowledge base with local hybrid search and an optional evidence-linked workflow to capture task lessons, evaluate skill improvements, and apply or roll back tested changes.",
    "brandId": "shopify",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-shopify-devkit",
      "name": "Shopify DevKit",
      "description": "Scaffold Shopify Online Store 2.0 themes, generate Liquid sections, scaffold Shopify Functions and checkout extensions, and audit themes for performance and security. Hooks, agents, commands & skills mohitkale/shopify-devkit llm-wiki-plugin",
      "instructions": "Apply the \"Shopify DevKit\" plugin skill (praneybehl/llm-wiki-plugin · Commands & skill): Scaffold Shopify Online Store 2.0 themes, generate Liquid sections, scaffold Shopify Functions and checkout extensions, and audit themes for performance and security. Hooks, agents, commands & skills mohitkale/shopify-devkit llm-wiki-plugin icon llm-wiki-plugin Community Build a shared Markdown knowledge base with local hybrid search and an optional evidence-linked workflow to capture task lessons, evaluate skill improvements, and apply or roll back tested changes.",
      "enabled": true
    }
  },
  {
    "key": "mp-platform-skills",
    "kind": "skill",
    "name": "platform-skills",
    "vendor": "Community · Commands & skill · nitinjain999/platform-skills",
    "description": "Practical guidance for platform engineers across Claude, Codex, Cursor, and Copilot: Kubernetes (baseline, RBAC, workload hardening, debug), GitHub Actions (design, security, review, debug), Azure (Workload Identity, tagging, AKS, RBAC), OpenShift (SCC, Routes, GitOps, upgrades), Secrets (ESO, Sealed Secrets, rotation, audit), Kyverno, Helm, Terraform, Flux CD (Flux Operator, FluxInstance, OCI delivery), Argo CD, AWS (CloudFront, WAF, Lambda@Edge, IAM, IRSA), Linkerd, Linux, networking, MCP",
    "brandId": "aws",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-platform-skills",
      "name": "platform-skills",
      "description": "Practical guidance for platform engineers across Claude, Codex, Cursor, and Copilot: Kubernetes (baseline, RBAC, workload hardening, debug), GitHub Actions (design, security, review, debug), Azure (Workload Identity, tagging, AKS, RBAC), Op",
      "instructions": "Apply the \"platform-skills\" plugin skill (nitinjain999/platform-skills · Commands & skill): Practical guidance for platform engineers across Claude, Codex, Cursor, and Copilot: Kubernetes (baseline, RBAC, workload hardening, debug), GitHub Actions (design, security, review, debug), Azure (Workload Identity, tagging, AKS, RBAC), OpenShift (SCC, Routes, GitOps, upgrades), Secrets (ESO, Sealed Secrets, rotation, audit), Kyverno, Helm, Terraform, Flux CD (Flux Operator, FluxInstance, OCI delivery), Argo CD, AWS (CloudFront, WAF, Lambda@Edge, IAM, IRSA), Linkerd, Linux, networking, MCP",
      "enabled": true
    }
  },
  {
    "key": "mp-admakeai",
    "kind": "skill",
    "name": "AdMakeAI",
    "vendor": "Community · Connector & skill · mesmerlord/admakeai-claude-plugin",
    "description": "AI ad generator for Claude: design on-brand ad creatives and ad copy, make UGC-style video ads, research competitors' live ads in the Meta Ad Library, and draft and report on Meta (Facebook and Instagram) ad campaigns from a conversation.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-admakeai",
      "name": "AdMakeAI",
      "description": "AI ad generator for Claude: design on-brand ad creatives and ad copy, make UGC-style video ads, research competitors' live ads in the Meta Ad Library, and draft and report on Meta (Facebook and Instagram) ad campaigns from a conversation.",
      "instructions": "Apply the \"AdMakeAI\" plugin skill (mesmerlord/admakeai-claude-plugin · Connector & skill): AI ad generator for Claude: design on-brand ad creatives and ad copy, make UGC-style video ads, research competitors' live ads in the Meta Ad Library, and draft and report on Meta (Facebook and Instagram) ad campaigns from a conversation.",
      "enabled": true
    }
  },
  {
    "key": "mp-running-workout",
    "kind": "skill",
    "name": "Running Workout",
    "vendor": "Community · Connector & skill · nicolas-ship-it-now/running-workout-plugin",
    "description": "Running coach for Garmin athletes. Connects Claude to Running Workout, which reads your Garmin activities and training profile, tracks race goals and training plans, and builds structured running, cycling and swimming workouts that it schedules on your Garmin Connect calendar.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-running-workout",
      "name": "Running Workout",
      "description": "Running coach for Garmin athletes. Connects Claude to Running Workout, which reads your Garmin activities and training profile, tracks race goals and training plans, and builds structured running, cycling and swimming workouts that it sched",
      "instructions": "Apply the \"Running Workout\" plugin skill (nicolas-ship-it-now/running-workout-plugin · Connector & skill): Running coach for Garmin athletes. Connects Claude to Running Workout, which reads your Garmin activities and training profile, tracks race goals and training plans, and builds structured running, cycling and swimming workouts that it schedules on your Garmin Connect calendar.",
      "enabled": true
    }
  },
  {
    "key": "mp-critique",
    "kind": "skill",
    "name": "Critique",
    "vendor": "Community · Hooks & skills · alfafis/critique",
    "description": "Permanent critical mindset mode. Surfaces real bugs, questionable decisions, and unhandled edge cases — ordered by impact, no sugarcoating.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-critique",
      "name": "Critique",
      "description": "Permanent critical mindset mode. Surfaces real bugs, questionable decisions, and unhandled edge cases — ordered by impact, no sugarcoating.",
      "instructions": "Apply the \"Critique\" plugin skill (alfafis/critique · Hooks & skills): Permanent critical mindset mode. Surfaces real bugs, questionable decisions, and unhandled edge cases — ordered by impact, no sugarcoating.",
      "enabled": true
    }
  },
  {
    "key": "mp-telepath",
    "kind": "skill",
    "name": "Telepath",
    "vendor": "Community · Connector & skills · lemma-company/telepath-plugin",
    "description": "Your existing Telegram conversations, readable by Claude: search the archive, read the documents, photos and transcribed voice inside it, and reply as yourself — over a hosted MCP server. One setup step in Telegram: Settings → My Account → Chat automation → add @lemma_telepath_bot. Open to every account — no Premium.",
    "brandId": "telegram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-telepath",
      "name": "Telepath",
      "description": "Your existing Telegram conversations, readable by Claude: search the archive, read the documents, photos and transcribed voice inside it, and reply as yourself — over a hosted MCP server. One setup step in Telegram: Settings → My Account → ",
      "instructions": "Apply the \"Telepath\" plugin skill (lemma-company/telepath-plugin · Connector & skills): Your existing Telegram conversations, readable by Claude: search the archive, read the documents, photos and transcribed voice inside it, and reply as yourself — over a hosted MCP server. One setup step in Telegram: Settings → My Account → Chat automation → add @lemma_telepath_bot. Open to every account — no Premium.",
      "enabled": true
    }
  },
  {
    "key": "mp-monday-crm",
    "kind": "skill",
    "name": "monday CRM",
    "vendor": "Connector & skills · mondaycom/mcp",
    "description": "Run your monday CRM in plain language. Build a pipeline from scratch, start the day with a ranked deal briefing, spin up a forecast dashboard, audit board health, clean up messy data in bulk, and turn meeting notes into deal updates. Every skill writes back into monday as a real update, doc, or dashboard. Built on the official monday MCP connector.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-monday-crm",
      "name": "monday CRM",
      "description": "Run your monday CRM in plain language. Build a pipeline from scratch, start the day with a ranked deal briefing, spin up a forecast dashboard, audit board health, clean up messy data in bulk, and turn meeting notes into deal updates. Every ",
      "instructions": "Apply the \"monday CRM\" plugin skill (mondaycom/mcp · Connector & skills): Run your monday CRM in plain language. Build a pipeline from scratch, start the day with a ranked deal briefing, spin up a forecast dashboard, audit board health, clean up messy data in bulk, and turn meeting notes into deal updates. Every skill writes back into monday as a real update, doc, or dashboard. Built on the official monday MCP connector.",
      "enabled": true
    }
  },
  {
    "key": "mp-appwrite",
    "kind": "skill",
    "name": "appwrite",
    "vendor": "Commands, connector & skills · appwrite/claude-plugin",
    "description": "Appwrite tools for Claude Code, including SDK skills, the hosted Appwrite MCP server, and deployment commands.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-appwrite",
      "name": "appwrite",
      "description": "Appwrite tools for Claude Code, including SDK skills, the hosted Appwrite MCP server, and deployment commands.",
      "instructions": "Apply the \"appwrite\" plugin skill (appwrite/claude-plugin · Commands, connector & skills): Appwrite tools for Claude Code, including SDK skills, the hosted Appwrite MCP server, and deployment commands.",
      "enabled": true
    }
  },
  {
    "key": "mp-multicharts-powerlanguage",
    "kind": "skill",
    "name": "multicharts-powerlanguage",
    "vendor": "Community · Skills · kasperchengh/multicharts-powerlanguage",
    "description": "MultiCharts PowerLanguage skills for Claude: platform fundamentals, language syntax, keyword reference, Pine Script reference, and bidirectional code conversion to/from Pine Script, Python, Rust, and C++.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-multicharts-powerlanguage",
      "name": "multicharts-powerlanguage",
      "description": "MultiCharts PowerLanguage skills for Claude: platform fundamentals, language syntax, keyword reference, Pine Script reference, and bidirectional code conversion to/from Pine Script, Python, Rust, and C++.",
      "instructions": "Apply the \"multicharts-powerlanguage\" plugin skill (kasperchengh/multicharts-powerlanguage · Skills): MultiCharts PowerLanguage skills for Claude: platform fundamentals, language syntax, keyword reference, Pine Script reference, and bidirectional code conversion to/from Pine Script, Python, Rust, and C++.",
      "enabled": true
    }
  },
  {
    "key": "mp-cairn-memory-claude-md-agent-memory-that-stays-true",
    "kind": "skill",
    "name": "Cairn Memory — CLAUDE.md & agent memory that stays true",
    "vendor": "Community · Skill · nicuk/claude-md-memory-architecture",
    "description": "Stop Claude re-reading, re-researching and re-deciding. Puts each fact in the cheapest memory layer that will still be found (CLAUDE.md, AGENTS.md, .claude/rules, auto memory, repo docs) and audits it with 25 self-tested checks so it doesn't go stale.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-cairn-memory-claude-md-agent-memory-that-stays-true",
      "name": "Cairn Memory — CLAUDE.md & agent memory that stays true",
      "description": "Stop Claude re-reading, re-researching and re-deciding. Puts each fact in the cheapest memory layer that will still be found (CLAUDE.md, AGENTS.md, .claude/rules, auto memory, repo docs) and audits it with 25 self-tested checks so it doesn'",
      "instructions": "Apply the \"Cairn Memory — CLAUDE.md & agent memory that stays true\" plugin skill (nicuk/claude-md-memory-architecture · Skill): Stop Claude re-reading, re-researching and re-deciding. Puts each fact in the cheapest memory layer that will still be found (CLAUDE.md, AGENTS.md, .claude/rules, auto memory, repo docs) and audits it with 25 self-tested checks so it doesn't go stale.",
      "enabled": true
    }
  },
  {
    "key": "mp-backend-performance-review",
    "kind": "skill",
    "name": "backend-performance-review",
    "vendor": "Community · Skill · sanoy24/backend-performance-review",
    "description": "Evidence-first, workload-driven backend performance review methodology for AI coding agents. Technology-agnostic core with pluggable database and runtime references.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-backend-performance-review",
      "name": "backend-performance-review",
      "description": "Evidence-first, workload-driven backend performance review methodology for AI coding agents. Technology-agnostic core with pluggable database and runtime references.",
      "instructions": "Apply the \"backend-performance-review\" plugin skill (sanoy24/backend-performance-review · Skill): Evidence-first, workload-driven backend performance review methodology for AI coding agents. Technology-agnostic core with pluggable database and runtime references.",
      "enabled": true
    }
  },
  {
    "key": "mp-countz-accounting",
    "kind": "skill",
    "name": "Countz Accounting",
    "vendor": "Community · Agents, connector & skills · countz-ai/agentic-tools",
    "description": "Accounting analyses using Countz Accounting platform: tie out ledgers, sub-ledgers and schedules; reconcile cash to bank and payables to supplier statements; prove out cash ahead of an audit; build a quality-of-earnings EBITDA bridge; test ASC 606 revenue recognition and ASC 842 lease accounting; trace revenue leakage from invoice to cash and many more. You get a workbook and a report deck with every figure traceable to its source file.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-countz-accounting",
      "name": "Countz Accounting",
      "description": "Accounting analyses using Countz Accounting platform: tie out ledgers, sub-ledgers and schedules; reconcile cash to bank and payables to supplier statements; prove out cash ahead of an audit; build a quality-of-earnings EBITDA bridge; test ",
      "instructions": "Apply the \"Countz Accounting\" plugin skill (countz-ai/agentic-tools · Agents, connector & skills): Accounting analyses using Countz Accounting platform: tie out ledgers, sub-ledgers and schedules; reconcile cash to bank and payables to supplier statements; prove out cash ahead of an audit; build a quality-of-earnings EBITDA bridge; test ASC 606 revenue recognition and ASC 842 lease accounting; trace revenue leakage from invoice to cash and many more. You get a workbook and a report deck with every figure traceable to its source file.",
      "enabled": true
    }
  },
  {
    "key": "mp-speakcad-slicer",
    "kind": "skill",
    "name": "SpeakCAD Slicer",
    "vendor": "Community · Connector & skill · speakcad/speakcad-slicer-plugin",
    "description": "Slice an STL or 3MF for your 3D printer from the chat: Claude looks up your printer's OrcaSlicer profile (380+ printers, 60+ brands), sets layer height, material, infill and supports, and hands you a link that opens the SpeakCAD online slicer with everything selected. Drop the file, download G-code.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-speakcad-slicer",
      "name": "SpeakCAD Slicer",
      "description": "Slice an STL or 3MF for your 3D printer from the chat: Claude looks up your printer's OrcaSlicer profile (380+ printers, 60+ brands), sets layer height, material, infill and supports, and hands you a link that opens the SpeakCAD online slic",
      "instructions": "Apply the \"SpeakCAD Slicer\" plugin skill (speakcad/speakcad-slicer-plugin · Connector & skill): Slice an STL or 3MF for your 3D printer from the chat: Claude looks up your printer's OrcaSlicer profile (380+ printers, 60+ brands), sets layer height, material, infill and supports, and hands you a link that opens the SpeakCAD online slicer with everything selected. Drop the file, download G-code.",
      "enabled": true
    }
  },
  {
    "key": "mp-domain-check-skill",
    "kind": "skill",
    "name": "Domain Check Skill",
    "vendor": "Community · Skill · pleaseprompto/domain-check-skill",
    "description": "Cross-platform, dependency-free domain availability checker. Five-source consensus (RDAP, WHOIS, authoritative DNS, A/AAAA, TLS), GDPR-aware for .de/.eu/.at/.ch/.es, single + bulk + naming co-pilot. Pure Python 3.11+ stdlib.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-domain-check-skill",
      "name": "Domain Check Skill",
      "description": "Cross-platform, dependency-free domain availability checker. Five-source consensus (RDAP, WHOIS, authoritative DNS, A/AAAA, TLS), GDPR-aware for .de/.eu/.at/.ch/.es, single + bulk + naming co-pilot. Pure Python 3.11+ stdlib.",
      "instructions": "Apply the \"Domain Check Skill\" plugin skill (pleaseprompto/domain-check-skill · Skill): Cross-platform, dependency-free domain availability checker. Five-source consensus (RDAP, WHOIS, authoritative DNS, A/AAAA, TLS), GDPR-aware for .de/.eu/.at/.ch/.es, single + bulk + naming co-pilot. Pure Python 3.11+ stdlib.",
      "enabled": true
    }
  },
  {
    "key": "mp-aws-agents-for-devsecops",
    "kind": "skill",
    "name": "aws-agents-for-devsecops",
    "vendor": "Commands, connector & skills · aws/agent-toolkit-for-aws",
    "description": "Investigate incidents, review code and execute UAT for release readiness, scan code for vulnerabilities, and run penetration tests with AWS DevOps Agent and AWS Security Agent.",
    "brandId": "aws",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-aws-agents-for-devsecops",
      "name": "aws-agents-for-devsecops",
      "description": "Investigate incidents, review code and execute UAT for release readiness, scan code for vulnerabilities, and run penetration tests with AWS DevOps Agent and AWS Security Agent.",
      "instructions": "Apply the \"aws-agents-for-devsecops\" plugin skill (aws/agent-toolkit-for-aws · Commands, connector & skills): Investigate incidents, review code and execute UAT for release readiness, scan code for vulnerabilities, and run penetration tests with AWS DevOps Agent and AWS Security Agent.",
      "enabled": true
    }
  },
  {
    "key": "mp-bible-by-midvash",
    "kind": "skill",
    "name": "Bible by Midvash",
    "vendor": "Community · Connector & skill · midvash/bible-mcp",
    "description": "Read and compare Scripture across 86 translations in 32 languages. No API key required.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-bible-by-midvash",
      "name": "Bible by Midvash",
      "description": "Read and compare Scripture across 86 translations in 32 languages. No API key required.",
      "instructions": "Apply the \"Bible by Midvash\" plugin skill (midvash/bible-mcp · Connector & skill): Read and compare Scripture across 86 translations in 32 languages. No API key required.",
      "enabled": true
    }
  },
  {
    "key": "mp-project-memory-long-term-memory-for-claude-code",
    "kind": "skill",
    "name": "Project Memory: Long-Term Memory for Claude Code",
    "vendor": "Community · Commands & skill · petrovicistefan/claude-code-plugins",
    "description": "Give Claude Code long-term memory per project: remember decisions, conventions and setup across sessions in a local SQLite file. Recall, update and forget on demand.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-project-memory-long-term-memory-for-claude-code",
      "name": "Project Memory: Long-Term Memory for Claude Code",
      "description": "Give Claude Code long-term memory per project: remember decisions, conventions and setup across sessions in a local SQLite file. Recall, update and forget on demand.",
      "instructions": "Apply the \"Project Memory: Long-Term Memory for Claude Code\" plugin skill (petrovicistefan/claude-code-plugins · Commands & skill): Give Claude Code long-term memory per project: remember decisions, conventions and setup across sessions in a local SQLite file. Recall, update and forget on demand.",
      "enabled": true
    }
  },
  {
    "key": "mp-claude-code-review-council",
    "kind": "skill",
    "name": "claude-code-review-council",
    "vendor": "Community · Hook, agents & skill · vandal337/claude-code-review-council",
    "description": "Six-specialist code review orchestrator (correctness, security, policy/trust-boundary, test-evidence, architecture, interface) for a working tree or pull request diff",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-claude-code-review-council",
      "name": "claude-code-review-council",
      "description": "Six-specialist code review orchestrator (correctness, security, policy/trust-boundary, test-evidence, architecture, interface) for a working tree or pull request diff",
      "instructions": "Apply the \"claude-code-review-council\" plugin skill (vandal337/claude-code-review-council · Hook, agents & skill): Six-specialist code review orchestrator (correctness, security, policy/trust-boundary, test-evidence, architecture, interface) for a working tree or pull request diff",
      "enabled": true
    }
  },
  {
    "key": "mp-code-map",
    "kind": "skill",
    "name": "code-map",
    "vendor": "Community · Skill · sadiamith/code-map",
    "description": "Generate an interactive, self-contained HTML map of a codebase — a pan/zoom node graph with a detail panel, search, layer filters, flow walkthroughs, and matrices, every node cited to real files. Two modes: whole-system architecture, or one focused business-logic flow.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-code-map",
      "name": "code-map",
      "description": "Generate an interactive, self-contained HTML map of a codebase — a pan/zoom node graph with a detail panel, search, layer filters, flow walkthroughs, and matrices, every node cited to real files. Two modes: whole-system architecture, or one",
      "instructions": "Apply the \"code-map\" plugin skill (sadiamith/code-map · Skill): Generate an interactive, self-contained HTML map of a codebase — a pan/zoom node graph with a detail panel, search, layer filters, flow walkthroughs, and matrices, every node cited to real files. Two modes: whole-system architecture, or one focused business-logic flow.",
      "enabled": true
    }
  },
  {
    "key": "mp-handwritingocr",
    "kind": "skill",
    "name": "HandwritingOCR",
    "vendor": "Community · Connector & skill · handwriting-ocr/handwritingocr-claude-plugin",
    "description": "Turn scans and photos of handwritten or printed documents into text and tables with HandwritingOCR.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-handwritingocr",
      "name": "HandwritingOCR",
      "description": "Turn scans and photos of handwritten or printed documents into text and tables with HandwritingOCR.",
      "instructions": "Apply the \"HandwritingOCR\" plugin skill (handwriting-ocr/handwritingocr-claude-plugin · Connector & skill): Turn scans and photos of handwritten or printed documents into text and tables with HandwritingOCR.",
      "enabled": true
    }
  },
  {
    "key": "mp-ci-optimizer-faster-github-actions-and-gitlab-ci",
    "kind": "skill",
    "name": "CI Optimizer: Faster GitHub Actions and GitLab CI",
    "vendor": "Community · Commands & skill · petrovicistefan/claude-code-plugins",
    "description": "Speed up and secure GitHub Actions and GitLab CI: find missing caches, wasted runs, missing timeouts, unpinned actions and flaky tests, using your real run times.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ci-optimizer-faster-github-actions-and-gitlab-ci",
      "name": "CI Optimizer: Faster GitHub Actions and GitLab CI",
      "description": "Speed up and secure GitHub Actions and GitLab CI: find missing caches, wasted runs, missing timeouts, unpinned actions and flaky tests, using your real run times.",
      "instructions": "Apply the \"CI Optimizer: Faster GitHub Actions and GitLab CI\" plugin skill (petrovicistefan/claude-code-plugins · Commands & skill): Speed up and secure GitHub Actions and GitLab CI: find missing caches, wasted runs, missing timeouts, unpinned actions and flaky tests, using your real run times.",
      "enabled": true
    }
  },
  {
    "key": "mp-explain-by-scrimba",
    "kind": "skill",
    "name": "Explain by Scrimba",
    "vendor": "Connector & skill · scrimba/explainer-mcp-plugin",
    "description": "Explain by Scrimba — ask your agent to explain anything as an instant narrated slideshow: a concept, a document, an architecture, a codebase, a git branch or PR. Built live with animations, diagrams, maths, and code, at a shareable scrimba.com link.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-explain-by-scrimba",
      "name": "Explain by Scrimba",
      "description": "Explain by Scrimba — ask your agent to explain anything as an instant narrated slideshow: a concept, a document, an architecture, a codebase, a git branch or PR. Built live with animations, diagrams, maths, and code, at a shareable scrimba.",
      "instructions": "Apply the \"Explain by Scrimba\" plugin skill (scrimba/explainer-mcp-plugin · Connector & skill): Explain by Scrimba — ask your agent to explain anything as an instant narrated slideshow: a concept, a document, an architecture, a codebase, a git branch or PR. Built live with animations, diagrams, maths, and code, at a shareable scrimba.com link.",
      "enabled": true
    }
  },
  {
    "key": "mp-appstore-screenshots",
    "kind": "skill",
    "name": "appstore-screenshots",
    "vendor": "Community · Skill · ntgussoni/app-store-play-store-screenshots-skill",
    "description": "Automate App Store and Play Store screenshot creation for Expo/React Native apps. Full pipeline: capture via Maestro, add device frames with fastlane, composite marketing overlays with Pillow.",
    "brandId": "expo",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-appstore-screenshots",
      "name": "appstore-screenshots",
      "description": "Automate App Store and Play Store screenshot creation for Expo/React Native apps. Full pipeline: capture via Maestro, add device frames with fastlane, composite marketing overlays with Pillow.",
      "instructions": "Apply the \"appstore-screenshots\" plugin skill (ntgussoni/app-store-play-store-screenshots-skill · Skill): Automate App Store and Play Store screenshot creation for Expo/React Native apps. Full pipeline: capture via Maestro, add device frames with fastlane, composite marketing overlays with Pillow.",
      "enabled": true
    }
  },
  {
    "key": "mp-job-interview-story-coach",
    "kind": "skill",
    "name": "Job Interview Story Coach",
    "vendor": "Community · Skill · angrysushi11/claude-plugins",
    "description": "Build truthful interview stories from a job description and practise role-specific interviews.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-job-interview-story-coach",
      "name": "Job Interview Story Coach",
      "description": "Build truthful interview stories from a job description and practise role-specific interviews.",
      "instructions": "Apply the \"Job Interview Story Coach\" plugin skill (angrysushi11/claude-plugins · Skill): Build truthful interview stories from a job description and practise role-specific interviews.",
      "enabled": true
    }
  },
  {
    "key": "mp-rust-cli-skills",
    "kind": "skill",
    "name": "Rust CLI Skills",
    "vendor": "Community · Skills · dankosik/rust-cli-skills",
    "description": "Independent skills for fast, resource-conscious Rust command-line utilities.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-rust-cli-skills",
      "name": "Rust CLI Skills",
      "description": "Independent skills for fast, resource-conscious Rust command-line utilities.",
      "instructions": "Apply the \"Rust CLI Skills\" plugin skill (dankosik/rust-cli-skills · Skills): Independent skills for fast, resource-conscious Rust command-line utilities.",
      "enabled": true
    }
  },
  {
    "key": "mp-opencase",
    "kind": "skill",
    "name": "OpenCase",
    "vendor": "Community · Hook, connector & skills · opencase-com/opencase-plugin",
    "description": "Check every citation and quotation in legal writing against the law itself, and answer legal questions with verified authority.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-opencase",
      "name": "OpenCase",
      "description": "Check every citation and quotation in legal writing against the law itself, and answer legal questions with verified authority.",
      "instructions": "Apply the \"OpenCase\" plugin skill (opencase-com/opencase-plugin · Hook, connector & skills): Check every citation and quotation in legal writing against the law itself, and answer legal questions with verified authority.",
      "enabled": true
    }
  },
  {
    "key": "mp-bright-data",
    "kind": "skill",
    "name": "Bright Data",
    "vendor": "Community · Skills · brightdata/skills",
    "description": "Web scraping, Google search, structured data extraction, and MCP server integration powered by Bright Data. Includes 7 skills: scrape any webpage as markdown (with bot detection/CAPTCHA bypass), search Google with structured JSON results, extract data from 40+ websites (Amazon, LinkedIn, Instagram, TikTok, YouTube, and more), orchestrate Bright Data's 60+ MCP tools, built-in best practices for Web Unlocker, SERP API, Web Scraper API, and Browser API, Python SDK best practices for the brightda...",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-bright-data",
      "name": "Bright Data",
      "description": "Web scraping, Google search, structured data extraction, and MCP server integration powered by Bright Data. Includes 7 skills: scrape any webpage as markdown (with bot detection/CAPTCHA bypass), search Google with structured JSON results, e",
      "instructions": "Apply the \"Bright Data\" plugin skill (brightdata/skills · Skills): Web scraping, Google search, structured data extraction, and MCP server integration powered by Bright Data. Includes 7 skills: scrape any webpage as markdown (with bot detection/CAPTCHA bypass), search Google with structured JSON results, extract data from 40+ websites (Amazon, LinkedIn, Instagram, TikTok, YouTube, and more), orchestrate Bright Data's 60+ MCP tools, built-in best practices for Web Unlocker, SERP API, Web Scraper API, and Browser API, Python SDK best practices for the brightda...",
      "enabled": true
    }
  },
  {
    "key": "mp-continuity",
    "kind": "skill",
    "name": "Continuity",
    "vendor": "Community · Skill · edgekits/skills",
    "description": "Durable project state across AI sessions: decisions, constraints, and rejected paths, versioned in git as plain markdown. Not a memory tool — it answers what is true about the project now, and what must not change. Hooks, commands, local MCP server & skill vikcena01/ai-continuity-plugin Telegram Bot Security Audit Community Security audit for Telegram bot code: webhook and Mini App authenticity, admin gates, chat identity in groups and guest mode, Stars payments and refunds, token leaks. The platform-specific holes generic scanners miss.",
    "brandId": "telegram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-continuity",
      "name": "Continuity",
      "description": "Durable project state across AI sessions: decisions, constraints, and rejected paths, versioned in git as plain markdown. Not a memory tool — it answers what is true about the project now, and what must not change. Hooks, commands, local MC",
      "instructions": "Apply the \"Continuity\" plugin skill (edgekits/skills · Skill): Durable project state across AI sessions: decisions, constraints, and rejected paths, versioned in git as plain markdown. Not a memory tool — it answers what is true about the project now, and what must not change. Hooks, commands, local MCP server & skill vikcena01/ai-continuity-plugin Telegram Bot Security Audit Community Security audit for Telegram bot code: webhook and Mini App authenticity, admin gates, chat identity in groups and guest mode, Stars payments and refunds, token leaks. The platform-specific holes generic scanners miss.",
      "enabled": true
    }
  },
  {
    "key": "mp-ullbek-ai-website-builder",
    "kind": "skill",
    "name": "Ullbek — AI website builder",
    "vendor": "Community · Connector & skills · ullbek/ullbek-claude-plugin",
    "description": "Build, preview and publish a real website from the conversation. Claude writes the pages on Ullbek, hands you a private preview link, and publishes to a free address or your own domain.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ullbek-ai-website-builder",
      "name": "Ullbek — AI website builder",
      "description": "Build, preview and publish a real website from the conversation. Claude writes the pages on Ullbek, hands you a private preview link, and publishes to a free address or your own domain.",
      "instructions": "Apply the \"Ullbek — AI website builder\" plugin skill (ullbek/ullbek-claude-plugin · Connector & skills): Build, preview and publish a real website from the conversation. Claude writes the pages on Ullbek, hands you a private preview link, and publishes to a free address or your own domain.",
      "enabled": true
    }
  },
  {
    "key": "mp-kubernetes-mastery",
    "kind": "skill",
    "name": "Kubernetes Mastery",
    "vendor": "Community · Skills · regardv/kubernetes-mastery",
    "description": "Reason about, author, and safely operate Kubernetes. Three skills: concepts (the founder/company mental model), authoring (failure-mode-first manifest design and review), and operating (read-only-by-default live-cluster triage). Grounded in official Kubernetes docs, the NSA/CISA Hardening Guide, OWASP Kubernetes Top 10, Pod Security Standards, and the CIS Benchmark.",
    "brandId": "skill-security",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-kubernetes-mastery",
      "name": "Kubernetes Mastery",
      "description": "Reason about, author, and safely operate Kubernetes. Three skills: concepts (the founder/company mental model), authoring (failure-mode-first manifest design and review), and operating (read-only-by-default live-cluster triage). Grounded in",
      "instructions": "Apply the \"Kubernetes Mastery\" plugin skill (regardv/kubernetes-mastery · Skills): Reason about, author, and safely operate Kubernetes. Three skills: concepts (the founder/company mental model), authoring (failure-mode-first manifest design and review), and operating (read-only-by-default live-cluster triage). Grounded in official Kubernetes docs, the NSA/CISA Hardening Guide, OWASP Kubernetes Top 10, Pod Security Standards, and the CIS Benchmark.",
      "enabled": true
    }
  },
  {
    "key": "mp-mintlify",
    "kind": "skill",
    "name": "Mintlify",
    "vendor": "Connectors & skill · mintlify/mintlify-claude-plugin",
    "description": "Build beautiful documentation sites with Mintlify. Convert non-markdown files into properly formatted MDX pages, add and modify content with correct component use, and automate documentation updates.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-mintlify",
      "name": "Mintlify",
      "description": "Build beautiful documentation sites with Mintlify. Convert non-markdown files into properly formatted MDX pages, add and modify content with correct component use, and automate documentation updates.",
      "instructions": "Apply the \"Mintlify\" plugin skill (mintlify/mintlify-claude-plugin · Connectors & skill): Build beautiful documentation sites with Mintlify. Convert non-markdown files into properly formatted MDX pages, add and modify content with correct component use, and automate documentation updates.",
      "enabled": true
    }
  },
  {
    "key": "mp-aws-context",
    "kind": "skill",
    "name": "aws-context",
    "vendor": "New · Skill · aaddrick/building-with-typesafe-jev",
    "description": "Ground coding agents in your organization's knowledge with AWS Context: retrieve from your agent context graph, correct or extend it, and record sessions. Hooks, commands, connector & skill By Amazon Web Services building-with-typesafe-jev Community Unofficial Claude Code skill for building with TypeSafe AI's Jev: the typed Choice/Score/Noul API, calibrated-confidence routing, field-tested anti-patterns, and links to 150+ community projects sorted by implementation shape, with a code sketch per pattern.",
    "brandId": "aws",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-aws-context",
      "name": "aws-context",
      "description": "Ground coding agents in your organization's knowledge with AWS Context: retrieve from your agent context graph, correct or extend it, and record sessions. Hooks, commands, connector & skill By Amazon Web Services building-with-typesafe-jev ",
      "instructions": "Apply the \"aws-context\" plugin skill (aaddrick/building-with-typesafe-jev · Skill): Ground coding agents in your organization's knowledge with AWS Context: retrieve from your agent context graph, correct or extend it, and record sessions. Hooks, commands, connector & skill By Amazon Web Services building-with-typesafe-jev Community Unofficial Claude Code skill for building with TypeSafe AI's Jev: the typed Choice/Score/Noul API, calibrated-confidence routing, field-tested anti-patterns, and links to 150+ community projects sorted by implementation shape, with a code sketch per pattern.",
      "enabled": true
    }
  },
  {
    "key": "mp-zero-guess",
    "kind": "skill",
    "name": "Zero Guess",
    "vendor": "Community · Skill · rekodev/skills",
    "description": "Stops your agent from guessing. When a request is ambiguous, it asks multiple-choice questions round after round until nothing is left to guess. Clear requests go straight through.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-zero-guess",
      "name": "Zero Guess",
      "description": "Stops your agent from guessing. When a request is ambiguous, it asks multiple-choice questions round after round until nothing is left to guess. Clear requests go straight through.",
      "instructions": "Apply the \"Zero Guess\" plugin skill (rekodev/skills · Skill): Stops your agent from guessing. When a request is ambiguous, it asks multiple-choice questions round after round until nothing is left to guess. Clear requests go straight through.",
      "enabled": true
    }
  },
  {
    "key": "mp-valuation-reviewer",
    "kind": "skill",
    "name": "valuation-reviewer",
    "vendor": "Agent & skills · anthropics/financial-services",
    "description": "Ingests GP packages, runs valuation template, stages LP reporting",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-valuation-reviewer",
      "name": "valuation-reviewer",
      "description": "Ingests GP packages, runs valuation template, stages LP reporting",
      "instructions": "Apply the \"valuation-reviewer\" plugin skill (anthropics/financial-services · Agent & skills): Ingests GP packages, runs valuation template, stages LP reporting",
      "enabled": true
    }
  },
  {
    "key": "mp-dataiku-headless",
    "kind": "skill",
    "name": "Dataiku Headless",
    "vendor": "Local MCP server & skills · By Dataiku",
    "description": "Connect your agent to Dataiku: inspect projects, datasets, recipes, ML, and agents with typed MCP tools, and drive Dataiku Cobuild to build project-level assets.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-dataiku-headless",
      "name": "Dataiku Headless",
      "description": "Connect your agent to Dataiku: inspect projects, datasets, recipes, ML, and agents with typed MCP tools, and drive Dataiku Cobuild to build project-level assets.",
      "instructions": "Apply the \"Dataiku Headless\" plugin skill (By Dataiku · Local MCP server & skills): Connect your agent to Dataiku: inspect projects, datasets, recipes, ML, and agents with typed MCP tools, and drive Dataiku Cobuild to build project-level assets.",
      "enabled": true
    }
  },
  {
    "key": "mp-snowball",
    "kind": "skill",
    "name": "snowball",
    "vendor": "Community · Skill · lorhard/lorkinsey",
    "description": "Warren Buffett's decision operating system for consequential choices — investing, moats, valuation, governance, macro, life philosophy. Opinionated single-framework by design; pair with others for early-stage tech bets.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-snowball",
      "name": "snowball",
      "description": "Warren Buffett's decision operating system for consequential choices — investing, moats, valuation, governance, macro, life philosophy. Opinionated single-framework by design; pair with others for early-stage tech bets.",
      "instructions": "Apply the \"snowball\" plugin skill (lorhard/lorkinsey · Skill): Warren Buffett's decision operating system for consequential choices — investing, moats, valuation, governance, macro, life philosophy. Opinionated single-framework by design; pair with others for early-stage tech bets.",
      "enabled": true
    }
  },
  {
    "key": "mp-b2b-events-pr-and-launches",
    "kind": "skill",
    "name": "B2B Events, PR and Launches",
    "vendor": "Community · Skills · shashwatgtm/b2b-events-pr-and-launches",
    "description": "Plan B2B events, press releases and product launches: an event planner that works back from your sales target to an event portfolio and a plan per type (roundtable, exhibition, webinar, podcast, event visit, summit sponsorship, AMA, workshop, partner, customer and analyst events); panel question maps, AMA, webinar and podcast run of show, speaker notes and stage demo kits; verified press releases, regional releases, company updates and launch sequences; and event follow-up pilot specs and audits",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-b2b-events-pr-and-launches",
      "name": "B2B Events, PR and Launches",
      "description": "Plan B2B events, press releases and product launches: an event planner that works back from your sales target to an event portfolio and a plan per type (roundtable, exhibition, webinar, podcast, event visit, summit sponsorship, AMA, worksho",
      "instructions": "Apply the \"B2B Events, PR and Launches\" plugin skill (shashwatgtm/b2b-events-pr-and-launches · Skills): Plan B2B events, press releases and product launches: an event planner that works back from your sales target to an event portfolio and a plan per type (roundtable, exhibition, webinar, podcast, event visit, summit sponsorship, AMA, workshop, partner, customer and analyst events); panel question maps, AMA, webinar and podcast run of show, speaker notes and stage demo kits; verified press releases, regional releases, company updates and launch sequences; and event follow-up pilot specs and audits",
      "enabled": true
    }
  },
  {
    "key": "mp-ml-pipeline",
    "kind": "skill",
    "name": "ml-pipeline",
    "vendor": "Community · Hooks & skill · jananthan30/ml-pipeline",
    "description": "Data-first ML discipline: forces coding agents through a strict 16-step pipeline — inspect and understand the raw data, define the prediction problem, clean, engineer, and split it BEFORE any model training — with explicit user-permission gates, marimo notebooks, and matplotlib visuals at every step.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ml-pipeline",
      "name": "ml-pipeline",
      "description": "Data-first ML discipline: forces coding agents through a strict 16-step pipeline — inspect and understand the raw data, define the prediction problem, clean, engineer, and split it BEFORE any model training — with explicit user-permission g",
      "instructions": "Apply the \"ml-pipeline\" plugin skill (jananthan30/ml-pipeline · Hooks & skill): Data-first ML discipline: forces coding agents through a strict 16-step pipeline — inspect and understand the raw data, define the prediction problem, clean, engineer, and split it BEFORE any model training — with explicit user-permission gates, marimo notebooks, and matplotlib visuals at every step.",
      "enabled": true
    }
  },
  {
    "key": "mp-fully-seo-optimized-article-with-faq-s",
    "kind": "skill",
    "name": "Fully SEO optimized Article with FAQ's",
    "vendor": "Community · Skills · mrtalhamts/seo-article-writer-faq",
    "description": "Write search-optimized articles with FAQ sections, meta tags, FAQPage schema and link suggestions — and audit existing articles for SEO.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-fully-seo-optimized-article-with-faq-s",
      "name": "Fully SEO optimized Article with FAQ's",
      "description": "Write search-optimized articles with FAQ sections, meta tags, FAQPage schema and link suggestions — and audit existing articles for SEO.",
      "instructions": "Apply the \"Fully SEO optimized Article with FAQ's\" plugin skill (mrtalhamts/seo-article-writer-faq · Skills): Write search-optimized articles with FAQ sections, meta tags, FAQPage schema and link suggestions — and audit existing articles for SEO.",
      "enabled": true
    }
  },
  {
    "key": "mp-propertyme",
    "kind": "skill",
    "name": "PropertyMe",
    "vendor": "Connector & skill · propertyme/ai-skills",
    "description": "Connect PropertyMe to Claude to access deeper insights and get more from your portfolios. Connected data includes properties, jobs, tasks, inspections, contacts and more.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-propertyme",
      "name": "PropertyMe",
      "description": "Connect PropertyMe to Claude to access deeper insights and get more from your portfolios. Connected data includes properties, jobs, tasks, inspections, contacts and more.",
      "instructions": "Apply the \"PropertyMe\" plugin skill (propertyme/ai-skills · Connector & skill): Connect PropertyMe to Claude to access deeper insights and get more from your portfolios. Connected data includes properties, jobs, tasks, inspections, contacts and more.",
      "enabled": true
    }
  },
  {
    "key": "mp-claude2figma",
    "kind": "skill",
    "name": "Claude2Figma",
    "vendor": "Community · Skills · senlindesign/claude2figma",
    "description": "Design System compliance harness for Claude + Figma. Enforces library-first components, token binding, and automated QA — so AI-generated designs stay on-spec.",
    "brandId": "figma",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-claude2figma",
      "name": "Claude2Figma",
      "description": "Design System compliance harness for Claude + Figma. Enforces library-first components, token binding, and automated QA — so AI-generated designs stay on-spec.",
      "instructions": "Apply the \"Claude2Figma\" plugin skill (senlindesign/claude2figma · Skills): Design System compliance harness for Claude + Figma. Enforces library-first components, token binding, and automated QA — so AI-generated designs stay on-spec.",
      "enabled": true
    }
  },
  {
    "key": "mp-infinite-resume",
    "kind": "skill",
    "name": "Infinite Resume",
    "vendor": "Community · Connector & skill · sattyapatil/infinite-resume-claude-plugin",
    "description": "Build, improve, tailor, and review truthful resumes with a shared Infinite Resume skill and optional authenticated preview transfer.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-infinite-resume",
      "name": "Infinite Resume",
      "description": "Build, improve, tailor, and review truthful resumes with a shared Infinite Resume skill and optional authenticated preview transfer.",
      "instructions": "Apply the \"Infinite Resume\" plugin skill (sattyapatil/infinite-resume-claude-plugin · Connector & skill): Build, improve, tailor, and review truthful resumes with a shared Infinite Resume skill and optional authenticated preview transfer.",
      "enabled": true
    }
  },
  {
    "key": "mp-socialinsider",
    "kind": "skill",
    "name": "Socialinsider",
    "vendor": "Connector & skills · socialinsiderio/socialinsider-claude-plugin",
    "description": "Social media analytics for Instagram, Facebook, TikTok, YouTube, LinkedIn and X. Pull live engagement, reach and follower data from your Socialinsider account, then have Claude audit profiles, benchmark competitors and recap campaigns.",
    "brandId": "instagram",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-socialinsider",
      "name": "Socialinsider",
      "description": "Social media analytics for Instagram, Facebook, TikTok, YouTube, LinkedIn and X. Pull live engagement, reach and follower data from your Socialinsider account, then have Claude audit profiles, benchmark competitors and recap campaigns.",
      "instructions": "Apply the \"Socialinsider\" plugin skill (socialinsiderio/socialinsider-claude-plugin · Connector & skills): Social media analytics for Instagram, Facebook, TikTok, YouTube, LinkedIn and X. Pull live engagement, reach and follower data from your Socialinsider account, then have Claude audit profiles, benchmark competitors and recap campaigns.",
      "enabled": true
    }
  },
  {
    "key": "mp-boardrepo",
    "kind": "skill",
    "name": "BoardRepo",
    "vendor": "Community · Connector & skill · flintt-dev/boardrepo-plugin",
    "description": "Search and review real PCB projects with BoardRepo. Inspect schematic connectivity, BOMs and source files, run KiCad checks, compare fabrication limits, and review boards you own.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-boardrepo",
      "name": "BoardRepo",
      "description": "Search and review real PCB projects with BoardRepo. Inspect schematic connectivity, BOMs and source files, run KiCad checks, compare fabrication limits, and review boards you own.",
      "instructions": "Apply the \"BoardRepo\" plugin skill (flintt-dev/boardrepo-plugin · Connector & skill): Search and review real PCB projects with BoardRepo. Inspect schematic connectivity, BOMs and source files, run KiCad checks, compare fabrication limits, and review boards you own.",
      "enabled": true
    }
  },
  {
    "key": "mp-audiorective",
    "kind": "skill",
    "name": "Audiorective",
    "vendor": "Community · Skills · audiorective/audiorective",
    "description": "Web Audio toolkit for coding agents — reactive primitives, scheduling, parameter automation, DSP effects, and React, three.js, and PlayCanvas bindings. Two skills: `audiorective` teaches Claude to design and build synthesizers, sequencers, DAWs, audio visualizers, and spatial audio apps with correct audio/UI separation; `audio-processor-authoring` teaches it to write and review AudioProcessor subclasses.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-audiorective",
      "name": "Audiorective",
      "description": "Web Audio toolkit for coding agents — reactive primitives, scheduling, parameter automation, DSP effects, and React, three.js, and PlayCanvas bindings. Two skills: `audiorective` teaches Claude to design and build synthesizers, sequencers, ",
      "instructions": "Apply the \"Audiorective\" plugin skill (audiorective/audiorective · Skills): Web Audio toolkit for coding agents — reactive primitives, scheduling, parameter automation, DSP effects, and React, three.js, and PlayCanvas bindings. Two skills: `audiorective` teaches Claude to design and build synthesizers, sequencers, DAWs, audio visualizers, and spatial audio apps with correct audio/UI separation; `audio-processor-authoring` teaches it to write and review AudioProcessor subclasses.",
      "enabled": true
    }
  },
  {
    "key": "mp-deep-refactor",
    "kind": "skill",
    "name": "Deep Refactor",
    "vendor": "Community · Skills · cedricfarinazzo/agile-skills",
    "description": "Audit-and-ship workflows for Claude Code: deep-refactor (codebase-wide audit, evidence-backed report, sequenced ticket train, PR drain preserving the test contract), test-refactor (per-suite test audit with production code frozen — dead-test deletion with evidence, parametrized merges, single-parallel-run isolation, per-module coverage parity), and doc-refactor (whole markdown surface audited with the source frozen — false claims first, deliberate replication kept in sync, generated docs never",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-deep-refactor",
      "name": "Deep Refactor",
      "description": "Audit-and-ship workflows for Claude Code: deep-refactor (codebase-wide audit, evidence-backed report, sequenced ticket train, PR drain preserving the test contract), test-refactor (per-suite test audit with production code frozen — dead-tes",
      "instructions": "Apply the \"Deep Refactor\" plugin skill (cedricfarinazzo/agile-skills · Skills): Audit-and-ship workflows for Claude Code: deep-refactor (codebase-wide audit, evidence-backed report, sequenced ticket train, PR drain preserving the test contract), test-refactor (per-suite test audit with production code frozen — dead-test deletion with evidence, parametrized merges, single-parallel-run isolation, per-module coverage parity), and doc-refactor (whole markdown surface audited with the source frozen — false claims first, deliberate replication kept in sync, generated docs never",
      "enabled": true
    }
  },
  {
    "key": "mp-jtbd-base",
    "kind": "skill",
    "name": "JTBD Base",
    "vendor": "Community · Agents & skills · yulldesign/jtbd-base",
    "description": "A Jobs To Be Done knowledge base for Claude Code: performers, jobs, outcomes, alternatives and forces, backed by evidence, in Notion or a local Markdown vault, plus 15 JTBD methods Claude can explain or run on your data.",
    "brandId": "notion",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-jtbd-base",
      "name": "JTBD Base",
      "description": "A Jobs To Be Done knowledge base for Claude Code: performers, jobs, outcomes, alternatives and forces, backed by evidence, in Notion or a local Markdown vault, plus 15 JTBD methods Claude can explain or run on your data.",
      "instructions": "Apply the \"JTBD Base\" plugin skill (yulldesign/jtbd-base · Agents & skills): A Jobs To Be Done knowledge base for Claude Code: performers, jobs, outcomes, alternatives and forces, backed by evidence, in Notion or a local Markdown vault, plus 15 JTBD methods Claude can explain or run on your data.",
      "enabled": true
    }
  },
  {
    "key": "mp-alteryx",
    "kind": "skill",
    "name": "Alteryx",
    "vendor": "Community · Local MCP server, connector & skills · alteryx/skills",
    "description": "Find Alteryx assets, answer business questions with Alteryx Auto Insights, and build and run workflows for governed, repeatable business analysis.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-alteryx",
      "name": "Alteryx",
      "description": "Find Alteryx assets, answer business questions with Alteryx Auto Insights, and build and run workflows for governed, repeatable business analysis.",
      "instructions": "Apply the \"Alteryx\" plugin skill (alteryx/skills · Local MCP server, connector & skills): Find Alteryx assets, answer business questions with Alteryx Auto Insights, and build and run workflows for governed, repeatable business analysis.",
      "enabled": true
    }
  },
  {
    "key": "mp-agentmail",
    "kind": "skill",
    "name": "AgentMail",
    "vendor": "Connector & skills · agentmail-to/agentmail-plugins",
    "description": "Give your agent its own email address, separate from your mailbox. Create inboxes, send and receive email, automate email workflows, and create accounts with AgentID.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-agentmail",
      "name": "AgentMail",
      "description": "Give your agent its own email address, separate from your mailbox. Create inboxes, send and receive email, automate email workflows, and create accounts with AgentID.",
      "instructions": "Apply the \"AgentMail\" plugin skill (agentmail-to/agentmail-plugins · Connector & skills): Give your agent its own email address, separate from your mailbox. Create inboxes, send and receive email, automate email workflows, and create accounts with AgentID.",
      "enabled": true
    }
  },
  {
    "key": "mp-contratos-laborales-y-asesor-a-empresarial",
    "kind": "skill",
    "name": "Contratos Laborales y Asesoría Empresarial",
    "vendor": "Community · Connectors & skills · derechovirtual/jurisprudenciator",
    "description": "Asesoría laboral de empresa y despidos para despachos en España: contratos de trabajo tras la reforma de 2021, pactos, teletrabajo, alta dirección, falsos autónomos, modificaciones y movilidad, permisos y conciliación, registro de jornada, sanciones, ERTE, sucesión de empresa y contratas, planes de igualdad, acoso, canal de denuncias e Inspección de Trabajo; cartas de despido, finiquitos y cálculo de indemnizaciones; y el laboral de siempre: papeleta de conciliación, demanda de despido",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-contratos-laborales-y-asesor-a-empresarial",
      "name": "Contratos Laborales y Asesoría Empresarial",
      "description": "Asesoría laboral de empresa y despidos para despachos en España: contratos de trabajo tras la reforma de 2021, pactos, teletrabajo, alta dirección, falsos autónomos, modificaciones y movilidad, permisos y conciliación, registro de jornada, ",
      "instructions": "Apply the \"Contratos Laborales y Asesoría Empresarial\" plugin skill (derechovirtual/jurisprudenciator · Connectors & skills): Asesoría laboral de empresa y despidos para despachos en España: contratos de trabajo tras la reforma de 2021, pactos, teletrabajo, alta dirección, falsos autónomos, modificaciones y movilidad, permisos y conciliación, registro de jornada, sanciones, ERTE, sucesión de empresa y contratas, planes de igualdad, acoso, canal de denuncias e Inspección de Trabajo; cartas de despido, finiquitos y cálculo de indemnizaciones; y el laboral de siempre: papeleta de conciliación, demanda de despido",
      "enabled": true
    }
  },
  {
    "key": "mp-portfolio-interview",
    "kind": "skill",
    "name": "Portfolio Interview",
    "vendor": "Community · Hooks, agents & skills · immamdouhaboammar/portfolio-interview",
    "description": "Fully agentic portfolio creation for Claude Code: a state-aware router, eight full skill packs, graph-aligned subagents, deterministic build/QA tooling, hooks, bilingual RTL support, and approval-gated publishing.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-portfolio-interview",
      "name": "Portfolio Interview",
      "description": "Fully agentic portfolio creation for Claude Code: a state-aware router, eight full skill packs, graph-aligned subagents, deterministic build/QA tooling, hooks, bilingual RTL support, and approval-gated publishing.",
      "instructions": "Apply the \"Portfolio Interview\" plugin skill (immamdouhaboammar/portfolio-interview · Hooks, agents & skills): Fully agentic portfolio creation for Claude Code: a state-aware router, eight full skill packs, graph-aligned subagents, deterministic build/QA tooling, hooks, bilingual RTL support, and approval-gated publishing.",
      "enabled": true
    }
  },
  {
    "key": "mp-leadfeeder",
    "kind": "skill",
    "name": "Leadfeeder",
    "vendor": "Connector & skills · leadfeeder/leadfeeder-mcp-plugin",
    "description": "Turn website visitor signals into pipeline. Six Leadfeeder-powered skills — Getting Started, Daily Visitor Brief, Visitor Company Brief, Outreach Companion, Find My Buyer, and Add to Pipeline — let you identify high-intent accounts, research buyers, find the right contacts, personalise outreach, and add companies to your lists, all from within Claude. New here? Type \"Set up my Leadfeeder brief\" to run a 30-second readiness check first.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-leadfeeder",
      "name": "Leadfeeder",
      "description": "Turn website visitor signals into pipeline. Six Leadfeeder-powered skills — Getting Started, Daily Visitor Brief, Visitor Company Brief, Outreach Companion, Find My Buyer, and Add to Pipeline — let you identify high-intent accounts, researc",
      "instructions": "Apply the \"Leadfeeder\" plugin skill (leadfeeder/leadfeeder-mcp-plugin · Connector & skills): Turn website visitor signals into pipeline. Six Leadfeeder-powered skills — Getting Started, Daily Visitor Brief, Visitor Company Brief, Outreach Companion, Find My Buyer, and Add to Pipeline — let you identify high-intent accounts, research buyers, find the right contacts, personalise outreach, and add companies to your lists, all from within Claude. New here? Type \"Set up my Leadfeeder brief\" to run a 30-second readiness check first.",
      "enabled": true
    }
  },
  {
    "key": "mp-keenable",
    "kind": "skill",
    "name": "Keenable",
    "vendor": "Connector & skills · By Keenable",
    "description": "Web search and clean page extraction through Keenable's hosted MCP server, with skills for everyday web research and cited multi-source research. Keyless: no signup or API key.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-keenable",
      "name": "Keenable",
      "description": "Web search and clean page extraction through Keenable's hosted MCP server, with skills for everyday web research and cited multi-source research. Keyless: no signup or API key.",
      "instructions": "Apply the \"Keenable\" plugin skill (By Keenable · Connector & skills): Web search and clean page extraction through Keenable's hosted MCP server, with skills for everyday web research and cited multi-source research. Keyless: no signup or API key.",
      "enabled": true
    }
  },
  {
    "key": "mp-small-business-operator",
    "kind": "skill",
    "name": "Small Business Operator",
    "vendor": "Community · Skill · revuitysystems/revuity-small-business-operator",
    "description": "A practical operating layer for small-business owners covering sales, cash, customers, delivery, people, vendors, commitments, and decisions.",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-small-business-operator",
      "name": "Small Business Operator",
      "description": "A practical operating layer for small-business owners covering sales, cash, customers, delivery, people, vendors, commitments, and decisions.",
      "instructions": "Apply the \"Small Business Operator\" plugin skill (revuitysystems/revuity-small-business-operator · Skill): A practical operating layer for small-business owners covering sales, cash, customers, delivery, people, vendors, commitments, and decisions.",
      "enabled": true
    }
  },
  {
    "key": "mp-ripe-leads-cold-email-writer",
    "kind": "skill",
    "name": "Ripe Leads Cold Email Writer",
    "vendor": "Community · Skills · ripeleads-eu/cold-email-writer",
    "description": "Write, audit and fix B2B cold emails, build an ideal customer profile, check SPF/DKIM/DMARC deliverability, and answer prospect replies.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ripe-leads-cold-email-writer",
      "name": "Ripe Leads Cold Email Writer",
      "description": "Write, audit and fix B2B cold emails, build an ideal customer profile, check SPF/DKIM/DMARC deliverability, and answer prospect replies.",
      "instructions": "Apply the \"Ripe Leads Cold Email Writer\" plugin skill (ripeleads-eu/cold-email-writer · Skills): Write, audit and fix B2B cold emails, build an ideal customer profile, check SPF/DKIM/DMARC deliverability, and answer prospect replies.",
      "enabled": true
    }
  },
  {
    "key": "mp-hiring-interviews",
    "kind": "skill",
    "name": "Hiring Interviews",
    "vendor": "Community · Skills · grayskripko/marketing-skills",
    "description": "Prepare hiring interviews from approved role requirements and organize the panel's notes. Use when a hiring manager asks to separate must-haves from preferences, plan interview questions and timing, or match notes to the employer's rubric. Returns requirement tables, interview kits or debrief drafts. Each point has a source; missing evidence and disagreements stay visible. People apply ratings, approve interview accommodations and make hiring decisions. Missing evidence is not failure. Review",
    "brandId": "skill-marketing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-hiring-interviews",
      "name": "Hiring Interviews",
      "description": "Prepare hiring interviews from approved role requirements and organize the panel's notes. Use when a hiring manager asks to separate must-haves from preferences, plan interview questions and timing, or match notes to the employer's rubric. ",
      "instructions": "Apply the \"Hiring Interviews\" plugin skill (grayskripko/marketing-skills · Skills): Prepare hiring interviews from approved role requirements and organize the panel's notes. Use when a hiring manager asks to separate must-haves from preferences, plan interview questions and timing, or match notes to the employer's rubric. Returns requirement tables, interview kits or debrief drafts. Each point has a source; missing evidence and disagreements stay visible. People apply ratings, approve interview accommodations and make hiring decisions. Missing evidence is not failure. Review",
      "enabled": true
    }
  },
  {
    "key": "mp-meta-dev",
    "kind": "skill",
    "name": "meta-dev",
    "vendor": "Community · Hooks, agents & skills · farzanmrz/meta-dev",
    "description": "Single authority for Claude-config artifacts: modular standards (core + skill/agent/hook/plugin/instruction-files) with right-sized lifecycles for each, two-tier guard + md-format enforcement hooks, shared judge agents, vendored eval harness, and an on-demand docs-currency check (sync-docs).",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-meta-dev",
      "name": "meta-dev",
      "description": "Single authority for Claude-config artifacts: modular standards (core + skill/agent/hook/plugin/instruction-files) with right-sized lifecycles for each, two-tier guard + md-format enforcement hooks, shared judge agents, vendored eval harnes",
      "instructions": "Apply the \"meta-dev\" plugin skill (farzanmrz/meta-dev · Hooks, agents & skills): Single authority for Claude-config artifacts: modular standards (core + skill/agent/hook/plugin/instruction-files) with right-sized lifecycles for each, two-tier guard + md-format enforcement hooks, shared judge agents, vendored eval harness, and an on-demand docs-currency check (sync-docs).",
      "enabled": true
    }
  },
  {
    "key": "mp-deezle-tech-diagrams",
    "kind": "skill",
    "name": "Deezle Tech Diagrams",
    "vendor": "Community · Skills · deezlesince74/deezle-tech-diagrams",
    "description": "Draw cloud architecture (Mermaid architecture-beta), data models (erDiagram), flowcharts and state machines on a Claude Whiteboard. Also reads Terraform, Pulumi, Bicep and CloudFormation exports. Ships open icons; an import skill converts the official AWS, Azure and Google Cloud icons you download from each vendor's own page. Skills only: no server, no code, no network requests.",
    "brandId": "aws",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-deezle-tech-diagrams",
      "name": "Deezle Tech Diagrams",
      "description": "Draw cloud architecture (Mermaid architecture-beta), data models (erDiagram), flowcharts and state machines on a Claude Whiteboard. Also reads Terraform, Pulumi, Bicep and CloudFormation exports. Ships open icons; an import skill converts t",
      "instructions": "Apply the \"Deezle Tech Diagrams\" plugin skill (deezlesince74/deezle-tech-diagrams · Skills): Draw cloud architecture (Mermaid architecture-beta), data models (erDiagram), flowcharts and state machines on a Claude Whiteboard. Also reads Terraform, Pulumi, Bicep and CloudFormation exports. Ships open icons; an import skill converts the official AWS, Azure and Google Cloud icons you download from each vendor's own page. Skills only: no server, no code, no network requests.",
      "enabled": true
    }
  },
  {
    "key": "mp-legalcode",
    "kind": "skill",
    "name": "Legalcode",
    "vendor": "Community · Connector & skill · legalcode-md/legalcode-plugin",
    "description": "Research primary legal sources with verified citations, exact source identities, aggregate analysis, and legal relationship tracing.",
    "brandId": "skill-legal",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-legalcode",
      "name": "Legalcode",
      "description": "Research primary legal sources with verified citations, exact source identities, aggregate analysis, and legal relationship tracing.",
      "instructions": "Apply the \"Legalcode\" plugin skill (legalcode-md/legalcode-plugin · Connector & skill): Research primary legal sources with verified citations, exact source identities, aggregate analysis, and legal relationship tracing.",
      "enabled": true
    }
  },
  {
    "key": "mp-pencil-dev-skill",
    "kind": "skill",
    "name": "Pencil Dev Skill",
    "vendor": "Community · Skill · nisus74/pencil-skill",
    "description": "Teaches AI coding tools to design, edit, and validate pencil.dev UIs using .pen files, .lib.pen libraries, design-system docs, and the Pencil MCP server",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-pencil-dev-skill",
      "name": "Pencil Dev Skill",
      "description": "Teaches AI coding tools to design, edit, and validate pencil.dev UIs using .pen files, .lib.pen libraries, design-system docs, and the Pencil MCP server",
      "instructions": "Apply the \"Pencil Dev Skill\" plugin skill (nisus74/pencil-skill · Skill): Teaches AI coding tools to design, edit, and validate pencil.dev UIs using .pen files, .lib.pen libraries, design-system docs, and the Pencil MCP server",
      "enabled": true
    }
  },
  {
    "key": "mp-adversarial-review",
    "kind": "skill",
    "name": "adversarial-review",
    "vendor": "Community · Commands & skill · bobby-beckmann/adversarial-review",
    "description": "Adversarial planning and code review workflow between Claude Code and OpenAI Codex CLI. Enables iterative convergence loops where Claude creates plans/code and Codex provides critical review.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-adversarial-review",
      "name": "adversarial-review",
      "description": "Adversarial planning and code review workflow between Claude Code and OpenAI Codex CLI. Enables iterative convergence loops where Claude creates plans/code and Codex provides critical review.",
      "instructions": "Apply the \"adversarial-review\" plugin skill (bobby-beckmann/adversarial-review · Commands & skill): Adversarial planning and code review workflow between Claude Code and OpenAI Codex CLI. Enables iterative convergence loops where Claude creates plans/code and Codex provides critical review.",
      "enabled": true
    }
  },
  {
    "key": "mp-business-problem-toolkit",
    "kind": "skill",
    "name": "Business Problem Toolkit",
    "vendor": "Community · Skills · drv3nkman/business-problem-toolkit",
    "description": "Find, choose and frame business problems before designing solutions, in Claude Code and Cowork. Draws on Marty Cagan's product-discovery writing; it is not Cagan's own tool, its templates are derived, and methods from outside Cagan are labelled.",
    "brandId": "skill-writing",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-business-problem-toolkit",
      "name": "Business Problem Toolkit",
      "description": "Find, choose and frame business problems before designing solutions, in Claude Code and Cowork. Draws on Marty Cagan's product-discovery writing; it is not Cagan's own tool, its templates are derived, and methods from outside Cagan are labe",
      "instructions": "Apply the \"Business Problem Toolkit\" plugin skill (drv3nkman/business-problem-toolkit · Skills): Find, choose and frame business problems before designing solutions, in Claude Code and Cowork. Draws on Marty Cagan's product-discovery writing; it is not Cagan's own tool, its templates are derived, and methods from outside Cagan are labelled.",
      "enabled": true
    }
  },
  {
    "key": "mp-aws-serverless",
    "kind": "skill",
    "name": "aws-serverless",
    "vendor": "Hook, local MCP server & skills · awslabs/agent-plugins",
    "description": "Design, build, deploy, test, and debug serverless applications with AWS Serverless services.",
    "brandId": "aws",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-aws-serverless",
      "name": "aws-serverless",
      "description": "Design, build, deploy, test, and debug serverless applications with AWS Serverless services.",
      "instructions": "Apply the \"aws-serverless\" plugin skill (awslabs/agent-plugins · Hook, local MCP server & skills): Design, build, deploy, test, and debug serverless applications with AWS Serverless services.",
      "enabled": true
    }
  },
  {
    "key": "mp-ukg-bryte",
    "kind": "skill",
    "name": "UKG Bryte",
    "vendor": "Connector & skills · By UKG",
    "description": "Beta UKG Bryte for Claude — Bring your HR and workforce data into Claude via the public UKG MCP server. Skills: UKG Directory (read-only employee directory, employment details, work location, email, and org-chart/reporting views), and Time Off & Accruals (check balances, submit and track time-off requests, review accrual history, and manager time-off/schedule views). Beta Early Access: UKG customer administrators can apply for access here: https://forms.cloud.microsoft/r/YW9VYAREkN",
    "brandId": "microsoft-365",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-ukg-bryte",
      "name": "UKG Bryte",
      "description": "Beta UKG Bryte for Claude — Bring your HR and workforce data into Claude via the public UKG MCP server. Skills: UKG Directory (read-only employee directory, employment details, work location, email, and org-chart/reporting views), and Time ",
      "instructions": "Apply the \"UKG Bryte\" plugin skill (By UKG · Connector & skills): Beta UKG Bryte for Claude — Bring your HR and workforce data into Claude via the public UKG MCP server. Skills: UKG Directory (read-only employee directory, employment details, work location, email, and org-chart/reporting views), and Time Off & Accruals (check balances, submit and track time-off requests, review accrual history, and manager time-off/schedule views). Beta Early Access: UKG customer administrators can apply for access here: https://forms.cloud.microsoft/r/YW9VYAREkN",
      "enabled": true
    }
  },
  {
    "key": "mp-xmemo",
    "kind": "skill",
    "name": "XMemo",
    "vendor": "Community · Hooks, connector & skills · yonro/xmemo-claude-plugin",
    "description": "XMemo is the Memory OS for AI agents. Give Claude a user-owned memory it shares with your other AI tools, so you can switch AIs and keep everything: projects, decisions, preferences, and progress.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-xmemo",
      "name": "XMemo",
      "description": "XMemo is the Memory OS for AI agents. Give Claude a user-owned memory it shares with your other AI tools, so you can switch AIs and keep everything: projects, decisions, preferences, and progress.",
      "instructions": "Apply the \"XMemo\" plugin skill (yonro/xmemo-claude-plugin · Hooks, connector & skills): XMemo is the Memory OS for AI agents. Give Claude a user-owned memory it shares with your other AI tools, so you can switch AIs and keep everything: projects, decisions, preferences, and progress.",
      "enabled": true
    }
  },
  {
    "key": "mp-3doptix-optical-design-and-simulations",
    "kind": "skill",
    "name": "3DOptix optical design and simulations",
    "vendor": "Community · Connector & skills · 3doptix/skills",
    "description": "Optical design and simulation powered by the 3DOptix platform. Bundles the 3DOptix MCP server with skills for setup creation, component placement, ray-trace simulation, analysis and optimisation.",
    "brandId": "skill-design",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-3doptix-optical-design-and-simulations",
      "name": "3DOptix optical design and simulations",
      "description": "Optical design and simulation powered by the 3DOptix platform. Bundles the 3DOptix MCP server with skills for setup creation, component placement, ray-trace simulation, analysis and optimisation.",
      "instructions": "Apply the \"3DOptix optical design and simulations\" plugin skill (3doptix/skills · Connector & skills): Optical design and simulation powered by the 3DOptix platform. Bundles the 3DOptix MCP server with skills for setup creation, component placement, ray-trace simulation, analysis and optimisation.",
      "enabled": true
    }
  },
  {
    "key": "mp-aeo",
    "kind": "skill",
    "name": "aeo",
    "vendor": "Community · Skill · guycoful/aeo-skill",
    "description": "AEO/GEO advisor: audit websites for visibility in AI engines (ChatGPT, Gemini, Perplexity), build an optimization plan and advise on content strategy for AI citations. Hebrew and English.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-aeo",
      "name": "aeo",
      "description": "AEO/GEO advisor: audit websites for visibility in AI engines (ChatGPT, Gemini, Perplexity), build an optimization plan and advise on content strategy for AI citations. Hebrew and English.",
      "instructions": "Apply the \"aeo\" plugin skill (guycoful/aeo-skill · Skill): AEO/GEO advisor: audit websites for visibility in AI engines (ChatGPT, Gemini, Perplexity), build an optimization plan and advise on content strategy for AI citations. Hebrew and English.",
      "enabled": true
    }
  },
  {
    "key": "mp-gl-reconciler",
    "kind": "skill",
    "name": "gl-reconciler",
    "vendor": "Agent & skills · anthropics/financial-services",
    "description": "Finds breaks, traces root cause, routes for sign-off",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-gl-reconciler",
      "name": "gl-reconciler",
      "description": "Finds breaks, traces root cause, routes for sign-off",
      "instructions": "Apply the \"gl-reconciler\" plugin skill (anthropics/financial-services · Agent & skills): Finds breaks, traces root cause, routes for sign-off",
      "enabled": true
    }
  },
  {
    "key": "mp-background-remover",
    "kind": "skill",
    "name": "Background Remover",
    "vendor": "New · Connector & skill · By MegaScenes",
    "description": "Background remover: cut the subject out of a photo or image from your MegaScenes library and get it on a transparent PNG, for product shots, stickers, profile pictures and designs.",
    "brandId": "skill-default",
    "instantAttach": true,
    "skillTemplate": {
      "id": "mp-background-remover",
      "name": "Background Remover",
      "description": "Background remover: cut the subject out of a photo or image from your MegaScenes library and get it on a transparent PNG, for product shots, stickers, profile pictures and designs.",
      "instructions": "Apply the \"Background Remover\" plugin skill (By MegaScenes · Connector & skill): Background remover: cut the subject out of a photo or image from your MegaScenes library and get it on a transparent PNG, for product shots, stickers, profile pictures and designs.",
      "enabled": true
    }
  }
];
