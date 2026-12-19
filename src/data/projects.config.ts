import type { PersonalProject } from "@/types/portfolio";

export const PROJECTS: PersonalProject[] = [
  {
    slug: "advanced-rag",
    title: "Enterprise Incremental Agentic RAG System",
    repoName: "Advanced_RAG",
    category: "Agentic AI",
    tagline:
      "Zero-downtime incremental RAG with 3-pass LCS diffing & Blue-Green Qdrant aliases",
    summary:
      "Production-grade incremental RAG engine featuring 3-pass LCS diffing, local SQLite WAL vector caching, atomic multi-version staging, and Blue-Green Qdrant alias switching for zero-downtime document updates.",
    metrics: [
      "90%–100% fewer redundant embedding API calls",
      "<45ms incremental re-indexing latency",
      "134-test Pytest suite (100% pass in 8.79s)",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "Qdrant Cloud",
      "Google GenAI SDK",
      "SQLite WAL",
      "Pydantic Logfire",
      "Pytest",
    ],
    githubUrl: "https://github.com/abhijitsantra01/Advanced_RAG",
    liveUrl: "[Set after Phase 5 Hugging Face Spaces deployment]",
    liveMode: "cloud-app",
    liveButtonLabel: "Launch Live App",
    architectureHighlights: [
      "3-pass LCS diffing engine backed by local SQLite WAL vector caching",
      "Atomic multi-version staging with Blue-Green Qdrant alias switching",
      "Pydantic Logfire observability and 134-test Pytest suite (8.79s)",
    ],
  },
  {
    slug: "multi-agent-web-studio",
    title: "Gemini Deep Thinking Studio — Multi-Agent Orchestrator",
    repoName: "Multi-Agent-Web-Development-Studio",
    category: "Agentic AI",
    tagline:
      "Parallel multi-agent web synthesis with SSE streaming & circuit-breaker failover",
    summary:
      "Multi-agent web generation orchestrator with task-aware model routing, parallel HTML/CSS/JS synthesis, SSE streaming, circuit breakers for 503/429 errors, and a two-tier transactional patch system.",
    metrics: [
      "~60s -> ~5s worker synthesis via ThreadPoolExecutor",
      "~38.8s end-to-end synthesis with API failover",
      "1.00 LangSmith completeness & syntax-validity score",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "Google GenAI SDK",
      "Multi-Model Routing",
      "LangSmith",
      "SSE",
      "Vanilla JS",
    ],
    githubUrl:
      "https://github.com/abhijitsantra01/Multi-Agent-Web-Development-Studio",
    liveUrl: "[Set after Phase 5 Hugging Face Spaces deployment]",
    liveMode: "cloud-app",
    liveButtonLabel: "Launch Live Studio",
    architectureHighlights: [
      "Task-aware multi-model routing with parallel HTML/CSS/JS synthesis via ThreadPoolExecutor",
      "Real-time SSE streaming with circuit breakers for 503/429 API failover",
      "Two-tier transactional patch system evaluated via LangSmith (1.00 completeness & syntax validity)",
    ],
  },
  {
    slug: "skydivelite",
    title: "SkyDiveLite",
    repoName: "SkyDiveLite",
    category: "Voice & Browser AI",
    tagline:
      "Hands-free voice-controlled Chrome companion via Gemini Live & CDP",
    summary:
      "Hands-free voice-controlled Chrome browser companion powered by Gemini Live and Chrome DevTools Protocol (CDP) automation to navigate tabs, control videos, and interact with web apps just by speaking.",
    metrics: [
      "Real-time voice control via Gemini Live",
      "Chrome MV3 + CDP browser automation",
      "Local-first Python FastAPI bridge",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "Chrome Extension (MV3)",
      "CDP",
      "Gemini Live",
    ],
    githubUrl: "https://github.com/abhijitsantra01/SkyDiveLite",
    liveUrl: "/projects/skydivelite",
    liveMode: "case-study",
    liveButtonLabel: "Watch Demo & Guide",
    architectureHighlights: [
      "Gemini Live real-time voice command streaming",
      "Chrome Extension (MV3) paired with Chrome DevTools Protocol (CDP) automation",
      "Local-first Python FastAPI bridge for low-latency tab and media control",
    ],
  },
  {
    slug: "vendor-performance-analysis",
    title: "Vendor News Analytics & Sentiment Pipeline",
    repoName: "Vendor-performance-analysis",
    category: "NLP & Apps",
    tagline:
      "Hybrid DistilBERT + GPT-4o-mini financial news ingestion & sentiment scoring",
    summary:
      "Automated end-to-end financial news ingestion, entity extraction, summarization, and sentiment scoring pipeline using hybrid inference routing to minimize LLM token overhead and latency.",
    metrics: [
      "Hybrid routing: local DistilBERT + GPT-4o-mini",
      "Replaces manual financial article tagging & triage",
      "Interactive live dashboard built into portfolio",
    ],
    techStack: [
      "Python",
      "Hugging Face Transformers",
      "DistilBERT",
      "GPT-4o-mini",
      "Recharts",
    ],
    githubUrl:
      "https://github.com/abhijitsantra01/Vendor-performance-analysis",
    liveUrl: "/demos/vendor-analytics",
    liveMode: "embedded-demo",
    liveButtonLabel: "Open Interactive Demo",
    architectureHighlights: [
      "Automated financial news ingestion, entity extraction, and summarization",
      "Hybrid inference routing using local DistilBERT for sentiment scoring and GPT-4o-mini for summaries",
      "Interactive Recharts analytics dashboard embedded directly at /demos/vendor-analytics",
    ],
  },
  {
    slug: "leela-voice-ai",
    title: "Leela Voice AI",
    repoName: "Leela_voice_Ai",
    category: "Voice & Browser AI",
    tagline:
      "Multimodal Gemini Live voice assistant to talk, transcribe, and translate",
    summary:
      "Multimodal voice assistant enabling users to talk, transcribe, and translate across multiple Gemini Live and native audio models through a lightweight, zero-build web interface.",
    metrics: [
      "Multi-model Talk / Transcribe / Translate",
      "Lightweight web UI with native audio support",
      "HTTPS-ready browser microphone workflow",
    ],
    techStack: [
      "Python",
      "Gemini Live",
      "Native Audio",
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
    githubUrl: "https://github.com/abhijitsantra01/Leela_voice_Ai",
    liveUrl: "[Set after Phase 5 Hugging Face Spaces deployment]",
    liveMode: "cloud-app",
    liveButtonLabel: "Try Voice App",
    architectureHighlights: [
      "Multi-model Talk, Transcribe, and Translate workflows powered by Gemini Live",
      "Native audio streaming through a lightweight, zero-build HTML5/CSS3/JS interface",
      "HTTPS-ready browser microphone capture for cloud deployment",
    ],
  },
  {
    slug: "splitter",
    title: "Splitter",
    repoName: "[Insert Splitter GitHub repo name]",
    category: "NLP & Apps",
    tagline: "[Insert Splitter tagline]",
    summary: "[Insert 2-line summary of Splitter from your repository README]",
    metrics: [
      "[Metric or Key Capability 1]",
      "[Metric or Key Capability 2]",
    ],
    techStack: ["[Insert Splitter Tech Stack]"],
    githubUrl: "[Insert Splitter GitHub URL]",
    liveUrl: "https://splitter-jdyi.onrender.com/",
    healthUrl: "https://splitter-jdyi.onrender.com/",
    liveMode: "cloud-app",
    liveButtonLabel: "Launch Live App",
    architectureHighlights: [
      "[Insert Splitter architecture highlight 1]",
      "[Insert Splitter architecture highlight 2]",
    ],
    isPlaceholder: true,
  },
];
