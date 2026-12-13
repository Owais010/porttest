export interface ProjectFolderItem {
  id: string;
  index: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  tiltDeg: number;
  arcOffsetY: number;
  monogram: "cortexflow" | "modestmuse" | "acceptiq" | "testq";
}

export interface ProjectsContent {
  eyebrow: string;
  heading: string;
  subtitle: string;
  manifesto: string;
  disciplines: string[];
  projects: ProjectFolderItem[];
}

export const PROJECTS_CONTENT: ProjectsContent = {
  eyebrow: "03 — Selected Work",
  heading: "Selected Projects.",
  subtitle: "A few meaningful products I’ve built.",
  manifesto:
    "Full-stack AI systems, autonomous engineering tools, and editorial web interfaces shipped end-to-end.",
  disciplines: ["AI & Agents", "Full-Stack Systems", "Product UI"],
  projects: [
    {
      id: "cortexflow",
      index: "01",
      name: "CortexFlow",
      category: "AI Orchestrator",
      tagline: "Multi-model LLM routing & task decomposition",
      summary:
        "An intelligent multi-agent orchestration platform that analyzes user prompts, decomposes complex workloads into subtasks, and dynamically routes execution across OpenAI, Anthropic, and Google Gemini.",
      highlights: [
        "Router LLM classifies tasks by reasoning complexity, latency, and token cost",
        "Automated task decomposition assigns subtasks to specialized model agents",
        "Bring-Your-Own-LLM architecture spanning Claude, GPT-4o, and Gemini",
      ],
      stack: ["Next.js", "JavaScript", "OpenAI", "Claude", "Gemini", "Supabase"],
      githubUrl: "https://github.com/Owais010/Cortex-Flow",
      liveUrl: "https://cortex-flow-nu.vercel.app",
      tiltDeg: -7,
      arcOffsetY: 8,
      monogram: "cortexflow",
    },
    {
      id: "modestmuse",
      index: "02",
      name: "ModestMuse",
      category: "Commerce & CMS",
      tagline: "E-commerce platform with integrated admin CMS",
      summary:
        "A luxury modest-fashion e-commerce platform built with Next.js, pairing editorial storefront collections and WhatsApp concierge ordering with a full internal admin CMS for products, inventory, media, and content.",
      highlights: [
        "Integrated admin CMS managing products, collections, inventory, media & site content",
        "Searchable storefront galleries, curated lookbooks, and variant selection",
        "Responsive Next.js + Prisma/PostgreSQL architecture with direct WhatsApp checkout",
      ],
      stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Admin CMS"],
      githubUrl: "https://github.com/Owais010/ModestMuse-Media",
      liveUrl: "https://modestmuse0609.vercel.app",
      tiltDeg: -2.2,
      arcOffsetY: -6,
      monogram: "modestmuse",
    },
    {
      id: "acceptiq",
      index: "03",
      name: "AcceptIQ",
      category: "UAT Governance",
      tagline: "Evidence-backed AI UAT & release sign-off",
      summary:
        "A multi-tenant UAT coordination platform connecting approved Business Requirements Documents, consent-gated browser replay, and HMAC-verified backend outcomes into an auditable release gate.",
      highlights: [
        "BRD intelligence & four-level evidence assurance for deterministic sign-off",
        "Consent-gated rrweb browser replay paired with authenticated backend checks",
        "Production stack across React 19, TypeScript, FastAPI, and PostgreSQL",
      ],
      stack: ["React 19", "TypeScript", "FastAPI", "Python", "Supabase", "Gemma AI"],
      githubUrl: "https://github.com/Owais010/AcceptIQ",
      liveUrl: "https://acceptiq-app.vercel.app",
      tiltDeg: 2.2,
      arcOffsetY: -6,
      monogram: "acceptiq",
    },
    {
      id: "testq",
      index: "04",
      name: "TestQ",
      category: "Autonomous QA",
      tagline: "Sandboxed AI end-to-end QA engineering agent",
      summary:
        "An autonomous QA agent that clones, builds, and executes web apps inside isolated Docker sandboxes—pairing Playwright app discovery with Pydantic-validated LLM test synthesis.",
      highlights: [
        "Core rule: AI reasons via Ollama (qwen3:8b) while deterministic code executes",
        "Headless Playwright crawler maps routes and runs UI + HTTPX API suites",
        "Captures visual screenshot evidence and generates root-cause failure reports",
      ],
      stack: ["Python", "FastAPI", "React", "Playwright", "Docker", "Ollama"],
      githubUrl: "https://github.com/Owais010/TestQ",
      liveUrl: "https://testq-tan.vercel.app",
      tiltDeg: 7,
      arcOffsetY: 8,
      monogram: "testq",
    },
  ],
};
