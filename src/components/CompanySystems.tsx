"use client";

import { motion } from "framer-motion";
import { COMPANY_SYSTEMS, EXPERIENCE_META } from "@/data/experience";
import {
  EDITORIAL_EASE,
  SECTION_REVEAL,
  SECTION_VIEWPORT,
} from "@/lib/motion";

export function CompanySystems() {
  return (
    <motion.section
      id="experience"
      {...SECTION_REVEAL}
      className="max-w-5xl mx-auto px-6 py-16 md:py-24 border-t border-border-subtle"
    >
      <div className="space-y-3 mb-10">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-accent-primary">
          02 / PRODUCTION ENGINEERING
        </p>
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-text-primary">
            {EXPERIENCE_META.company}
          </h2>
          <p className="text-[13px] font-mono text-text-secondary">
            {EXPERIENCE_META.role} · {EXPERIENCE_META.duration}
          </p>
        </div>
        <p className="text-[15px] md:text-base leading-relaxed text-text-secondary max-w-2xl">
          Internal and enterprise production systems engineered at{" "}
          {EXPERIENCE_META.company}. Source code is proprietary to the
          organization.
        </p>
      </div>

      {/* 3 Elevated Company System Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {COMPANY_SYSTEMS.map((system, idx) => (
          <motion.article
            key={system.slug}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{
              duration: 0.4,
              delay: idx * 0.05,
              ease: EDITORIAL_EASE,
            }}
            className="flex flex-col h-full rounded-xl border border-border-subtle bg-surface p-6 shadow-[var(--card-inset-highlight)] hover:border-border-hover transition-colors"
          >
            <div className="space-y-2.5">
              <span className="inline-flex items-center rounded-md border border-accent-border bg-accent-soft px-2.5 py-0.5 text-xs font-mono text-accent-enterprise">
                {system.badge}
              </span>
              <h3 className="text-xl sm:text-[22px] font-semibold tracking-[-0.02em] text-text-primary">
                {system.name}
              </h3>
            </div>

            <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
              {system.summary}
            </p>

            <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-text-secondary">
              {system.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 rounded-full bg-accent-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6 flex flex-wrap gap-1.5">
              {system.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-border-subtle/70 bg-canvas/50 px-2 py-0.5 text-xs font-mono text-text-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
