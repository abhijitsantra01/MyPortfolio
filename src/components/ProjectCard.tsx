"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Clock,
  Play,
  Star,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { EDITORIAL_EASE } from "@/lib/motion";
import { isConfiguredUrl } from "@/lib/urls";
import type {
  EnrichedProject,
  HealthStatus,
  ProjectCategory,
} from "@/types/portfolio";

interface ProjectCardProps {
  project: EnrichedProject;
  status?: HealthStatus;
  index?: number;
}

const CATEGORY_TEXT_CLASS: Record<ProjectCategory, string> = {
  "Agentic AI": "text-accent-primary",
  "Voice & Browser AI": "text-cat-voice",
  "NLP & Apps": "text-cat-nlp",
};

function StatusLabel({
  project,
  status,
}: {
  project: EnrichedProject;
  status?: HealthStatus;
}) {
  if (project.liveMode === "embedded-demo") {
    return (
      <span className="inline-flex items-center rounded-md border border-border-subtle bg-canvas/70 px-2.5 py-0.5 text-xs font-mono text-text-secondary shrink-0">
        Interactive Demo
      </span>
    );
  }

  if (project.liveMode === "case-study") {
    return (
      <span className="inline-flex items-center rounded-md border border-border-subtle bg-canvas/70 px-2.5 py-0.5 text-xs font-mono text-text-secondary shrink-0">
        Case Study
      </span>
    );
  }

  if (!isConfiguredUrl(project.liveUrl)) {
    return (
      <span className="inline-flex items-center gap-1 rounded-md border border-border-subtle bg-canvas/70 px-2.5 py-0.5 text-xs font-mono text-text-muted shrink-0">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        Deploying Soon
      </span>
    );
  }

  if (status === "online") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-accent-live/30 bg-accent-live-soft px-2.5 py-0.5 text-xs font-mono text-accent-live shrink-0">
        <span
          className="h-1.5 w-1.5 rounded-full bg-accent-live shrink-0"
          aria-hidden="true"
        />
        Live
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-md border border-accent-border bg-accent-soft px-2.5 py-0.5 text-xs font-mono text-accent-enterprise shrink-0">
      Waking Up
    </span>
  );
}

export function ProjectCard({ project, status, index = 0 }: ProjectCardProps) {
  const [spotlight, setSpotlight] = useState<{
    x: number;
    y: number;
    active: boolean;
  }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  const hasLiveUrl = isConfiguredUrl(project.liveUrl);
  const hasGithubUrl = isConfiguredUrl(project.githubUrl);
  const isInternalLive = hasLiveUrl && project.liveUrl.startsWith("/");
  const categoryClass =
    CATEGORY_TEXT_CLASS[project.category] || "text-accent-primary";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{
        duration: 0.35,
        delay: index * 0.05,
        ease: EDITORIAL_EASE,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden flex flex-col h-full rounded-xl border border-border-subtle bg-surface p-6 shadow-[var(--card-inset-highlight)] hover:-translate-y-0.5 hover:border-border-hover hover:shadow-[var(--card-hover-shadow)] transition-all duration-200"
    >
      {/* Subtle Burnished Amber Cursor Spotlight Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spotlight.x}px ${spotlight.y}px, var(--spotlight-sheen), transparent 70%)`,
        }}
      />

      {/* 1. Header Row */}
      <div className="relative flex items-start justify-between gap-3">
        <div className="space-y-1">
          <span
            className={`text-xs font-mono uppercase tracking-wider ${categoryClass}`}
          >
            {project.category}
          </span>
          <h3 className="text-xl sm:text-[22px] font-semibold tracking-[-0.02em] text-text-primary leading-snug">
            {project.title}
          </h3>
        </div>
        <StatusLabel project={project} status={status} />
      </div>

      {/* 2. Tagline & Summary */}
      <div className="relative mt-3 space-y-2">
        <p className="text-sm font-medium text-text-primary/90">
          {project.tagline}
        </p>
        <p className="text-[15px] leading-relaxed text-text-secondary">
          {project.summary}
        </p>
      </div>

      {/* 3. Scannable Impact Metrics Mini-List */}
      <ul className="relative mt-4 rounded-lg bg-canvas/70 border border-border-subtle/80 px-3.5 py-2.5 space-y-1.5">
        {project.metrics.map((metric) => (
          <li
            key={metric}
            className="flex items-start gap-2 text-[13px] font-mono tabular-nums text-text-primary leading-snug"
          >
            <ChevronRight
              className="h-3.5 w-3.5 text-accent-primary mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <span>{metric}</span>
          </li>
        ))}
      </ul>

      {/* 4. Quieter Tech Stack Tags + Live GitHub Stars */}
      <div className="relative mt-4 mb-6 flex flex-wrap items-center gap-1.5">
        {project.techStack.slice(0, 7).map((tech) => (
          <span
            key={tech}
            className="rounded border border-border-subtle/70 bg-canvas/50 px-2 py-0.5 text-xs font-mono text-text-secondary"
          >
            {tech}
          </span>
        ))}
        {typeof project.stars === "number" && (
          <span
            className="inline-flex items-center gap-1 rounded border border-border-subtle/70 bg-canvas/50 px-2 py-0.5 text-xs font-mono tabular-nums text-text-secondary"
            title="GitHub Stars"
          >
            <Star className="h-3 w-3 text-accent-primary" aria-hidden="true" />
            {project.stars}
          </span>
        )}
      </div>

      {/* 5. Pinned Bottom Action Bar */}
      <div className="relative mt-auto pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {hasLiveUrl ? (
            isInternalLive ? (
              <Link
                href={project.liveUrl}
                className="group inline-flex items-center gap-1.5 rounded-md bg-btn-primary-bg px-3.5 py-1.5 text-[13px] font-medium text-btn-primary-text hover:bg-accent-primary-hover active:scale-[0.98] transition-all"
              >
                {project.liveMode === "case-study" ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                )}
                {project.liveButtonLabel}
              </Link>
            ) : (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-md bg-btn-primary-bg px-3.5 py-1.5 text-[13px] font-medium text-btn-primary-text hover:bg-accent-primary-hover active:scale-[0.98] transition-all"
              >
                {project.liveButtonLabel}
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            )
          ) : (
            <button
              type="button"
              disabled
              title="Live deployment URL will be enabled after Phase 5"
              className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-canvas/70 px-3.5 py-1.5 text-[13px] font-medium text-text-muted cursor-not-allowed"
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Deploying Soon
            </button>
          )}

          {hasGithubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-canvas/70 px-3.5 py-1.5 text-[13px] font-medium text-text-primary hover:bg-surface-hover hover:border-border-hover active:scale-[0.98] transition-all"
            >
              <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="GitHub repository URL is not yet configured"
              className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-canvas/70 px-3.5 py-1.5 text-[13px] font-medium text-text-muted cursor-not-allowed"
            >
              <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </button>
          )}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="group inline-flex items-center gap-1 text-[13px] font-medium text-text-secondary hover:text-accent-primary transition-colors"
        >
          Architecture
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.article>
  );
}
