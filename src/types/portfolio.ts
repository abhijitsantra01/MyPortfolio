export type ProjectCategory =
  | "Agentic AI"
  | "Voice & Browser AI"
  | "NLP & Apps";

export type LiveMode =
  | "cloud-app"
  | "embedded-demo"
  | "case-study"
  | "coming-soon";

export type HealthStatus = "online" | "sleeping" | "static";

export interface PersonalProject {
  slug: string;
  title: string;
  repoName: string;
  category: ProjectCategory;
  tagline: string;
  summary: string;
  metrics: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  healthUrl?: string;
  liveMode: LiveMode;
  liveButtonLabel: string;
  architectureHighlights: string[];
  isPlaceholder?: boolean;
}

export interface EnrichedProject extends PersonalProject {
  stars?: number;
  language?: string | null;
  updatedAt?: string;
}

export interface CompanySystem {
  slug: string;
  name: string;
  company: string;
  role: string;
  duration: string;
  badge: "Enterprise / Internal System";
  techStack: string[];
  summary: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export interface Credential {
  type: "education" | "certification";
  title: string;
  institution: string;
  period: string;
  detail: string;
}

export interface KpiHighlight {
  value: string;
  label: string;
}

export interface ProfileData {
  name: string;
  headline: string;
  location: string;
  availabilityBadge: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumePath: string;
  heroBio: string;
  kpis: KpiHighlight[];
  skillCategories: SkillCategory[];
  credentials: Credential[];
}

export type StatusMap = Record<string, HealthStatus>;
