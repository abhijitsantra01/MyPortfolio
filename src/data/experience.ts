import type { CompanySystem } from "@/types/portfolio";

export const EXPERIENCE_META = {
  company: "INDSAC Softech (Remote)",
  role: "Python Developer Intern",
  duration: "Aug 2026 – Present",
  badge: "Enterprise / Internal System" as const,
};

export const COMPANY_SYSTEMS: CompanySystem[] = [
  {
    slug: "quantus-ai",
    name: "Quantus AI",
    company: EXPERIENCE_META.company,
    role: EXPERIENCE_META.role,
    duration: EXPERIENCE_META.duration,
    badge: EXPERIENCE_META.badge,
    techStack: ["Python", "Django"],
    summary:
      "Developing multi-agent decision workflows, real-time RSI technical indicator calculations, and paper-trading execution modules for an AI-assisted trading platform.",
    highlights: [
      "Multi-agent decision workflows for AI-assisted trading",
      "Real-time RSI technical indicator calculations",
      "Paper-trading execution modules",
    ],
  },
  {
    slug: "eyesense",
    name: "EyeSense",
    company: EXPERIENCE_META.company,
    role: EXPERIENCE_META.role,
    duration: EXPERIENCE_META.duration,
    badge: EXPERIENCE_META.badge,
    techStack: ["Python", "Flask", "OpenCV"],
    summary:
      "Eliminated redundant face-detection triggers via cooldown windows and duplicate-match fixes; built auto-resource detection and allocation with safety limits to prevent runtime overload.",
    highlights: [
      "Cooldown windows and duplicate-match fixes for face detection",
      "Auto-resource detection and dynamic allocation",
      "Safety limits to prevent runtime overload",
    ],
  },
  {
    slug: "eyesense-cloud",
    name: "EyeSense Cloud",
    company: EXPERIENCE_META.company,
    role: EXPERIENCE_META.role,
    duration: EXPERIENCE_META.duration,
    badge: EXPERIENCE_META.badge,
    techStack: ["PHP", "MySQL"],
    summary:
      "Built multi-tenant and multi-society management modules implementing hierarchical society authority (RBAC), Google SSO authentication, and manual pinpoint geolocation mapping.",
    highlights: [
      "Multi-tenant and multi-society management modules",
      "Hierarchical society authority (RBAC) & Google SSO",
      "Manual pinpoint geolocation mapping",
    ],
  },
];
