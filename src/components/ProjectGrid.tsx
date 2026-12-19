"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectCard } from "@/components/ProjectCard";
import { SECTION_REVEAL } from "@/lib/motion";
import type {
  EnrichedProject,
  ProjectCategory,
  StatusMap,
} from "@/types/portfolio";

interface ProjectGridProps {
  projects: EnrichedProject[];
}

type FilterOption = "All" | ProjectCategory;

const CATEGORIES: FilterOption[] = [
  "All",
  "Agentic AI",
  "Voice & Browser AI",
  "NLP & Apps",
];

export function ProjectGrid({ projects }: ProjectGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [statusMap, setStatusMap] = useState<StatusMap>({});

  useEffect(() => {
    let active = true;
    fetch("/api/status")
      .then((res) => (res.ok ? res.json() : {}))
      .then((data: StatusMap) => {
        if (active && data && typeof data === "object") {
          setStatusMap(data);
        }
      })
      .catch(() => {
        // Graceful no-op on offline or transient status failure
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const countFor = (category: FilterOption) =>
    category === "All"
      ? projects.length
      : projects.filter((project) => project.category === category).length;

  return (
    <motion.section
      id="projects"
      {...SECTION_REVEAL}
      className="max-w-5xl mx-auto px-6 py-16 md:py-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-accent-primary">
            01 / FEATURED PROJECTS
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-text-primary">
            Selected Personal Projects
          </h2>
          <p className="text-[15px] md:text-base leading-relaxed text-text-secondary max-w-xl">
            Production RAG engines, multi-agent orchestrators, voice AI
            companions, and NLP pipelines with live demos and source code.
          </p>
        </div>

        {/* Category Filter Tabs with Sliding Underline */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-5 border-b border-border-subtle"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`relative pb-2.5 text-[13px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "text-text-primary"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                <span>
                  {category}{" "}
                  <span className="font-mono text-xs text-text-muted tabular-nums">
                    ({countFor(category)})
                  </span>
                </span>
                {isActive && (
                  <motion.span
                    layoutId="project-filter-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent-primary"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              status={statusMap[project.slug]}
              index={idx}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}
