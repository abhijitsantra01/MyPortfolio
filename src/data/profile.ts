import type { ProfileData } from "@/types/portfolio";

export const PROFILE: ProfileData = {
  name: "Abhijit Santra",
  headline: "AI / Generative AI Engineer | Python Developer",
  location: "Bengaluru, India",
  availabilityBadge:
    "Available for AI / GenAI & Backend Engineering Roles · Bengaluru, India",
  email: "abhijitsantra1005@gmail.com",
  githubUrl: "https://github.com/abhijitsantra01",
  linkedinUrl: "https://www.linkedin.com/in/abhijit-santra-517267278",
  resumePath: "/resume/Abhijit_Santra_Resume.pdf",
  heroBio:
    "AI / Generative AI Engineer building production RAG pipelines, multi-agent LLM orchestration systems, and Python backends. Focused on reducing inference overhead, improving retrieval reliability, and shipping tested AI systems with FastAPI, Google GenAI SDK, Qdrant, and Django.",
  kpis: [
    {
      value: "<45ms",
      label: "Incremental RAG Re-indexing",
    },
    {
      value: "134 / 134",
      label: "Verified Pytest Suite Pass",
    },
    {
      value: "3",
      label: "Production Systems @ INDSAC Softech",
    },
  ],
  skillCategories: [
    {
      id: "generative-ai-nlp",
      title: "Generative AI & NLP",
      skills: [
        "LLMs",
        "RAG",
        "Semantic Chunking",
        "Agentic AI & Tool Calling",
        "Prompt Engineering",
        "Multi-Model Routing",
        "Transformers",
        "Computer Vision (OpenCV)",
      ],
    },
    {
      id: "ai-frameworks-infra",
      title: "AI Frameworks & Infrastructure",
      skills: [
        "Google GenAI SDK",
        "CrewAI",
        "Hugging Face Transformers",
        "OpenRouter",
        "Qdrant Cloud",
      ],
    },
    {
      id: "backend-databases",
      title: "Backend & Databases",
      skills: [
        "Python",
        "SQL",
        "FastAPI",
        "Django",
        "Django REST Framework",
        "Flask",
        "RESTful APIs",
        "MySQL",
        "SQLite (WAL)",
        "OpenAPI (Swagger)",
        "JWT Authentication",
        "Google SSO",
      ],
    },
    {
      id: "testing-dev-tools",
      title: "Testing & Developer Tools",
      skills: [
        "Pytest",
        "LangSmith",
        "Pydantic Logfire",
        "Ruff",
        "Git",
        "GitHub",
      ],
    },
  ],
  credentials: [
    {
      type: "education",
      title: "B. Tech in Computer Science & Engineering (AI/ML)",
      institution: "Brainware University",
      period: "Jul 2026",
      detail: "CGPA: 8.76",
    },
    {
      type: "education",
      title: "Higher Secondary Examination",
      institution: "Malpar Vivekananda Sikshaniketan (WBCHSE)",
      period: "2022",
      detail: "94%",
    },
    {
      type: "certification",
      title: "AI-Machine Learning Engineer Certificate (150 Hrs)",
      institution:
        "Reliance Foundation Skilling Academy (Skill India / NSDC)",
      period: "Jun 2026",
      detail: "150 Hrs",
    },
    {
      type: "certification",
      title: "Intel Unnati Industrial Training Program in Machine Learning",
      institution: "Intel Corporation",
      period: "Jul – Aug 2025",
      detail: "Industrial Training",
    },
  ],
};
