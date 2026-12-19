"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import {
  EDITORIAL_EASE,
  SECTION_REVEAL,
  SECTION_VIEWPORT,
} from "@/lib/motion";

export function SkillsBento() {
  return (
    <motion.section
      id="skills"
      {...SECTION_REVEAL}
      className="max-w-5xl mx-auto px-6 py-16 md:py-24 border-t border-border-subtle"
    >
      <div className="space-y-2 mb-10">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-accent-primary">
          03 / TECHNICAL SKILLS
        </p>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-text-primary">
          Engineering Stack
        </h2>
        <p className="text-[15px] md:text-base leading-relaxed text-text-secondary max-w-xl">
          Core technologies across Generative AI, vector infrastructure, Python
          backend frameworks, and automated testing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PROFILE.skillCategories.map((category, idx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{
              duration: 0.4,
              delay: idx * 0.05,
              ease: EDITORIAL_EASE,
            }}
            className="rounded-xl border border-border-subtle bg-surface p-6 shadow-[var(--card-inset-highlight)] space-y-4"
          >
            <div className="flex items-baseline gap-2.5">
              <span className="text-xs font-mono tabular-nums text-accent-primary">
                0{idx + 1}
              </span>
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-text-primary">
                {category.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded border border-border-subtle/80 bg-canvas/60 px-2.5 py-1 text-[13px] font-mono text-text-secondary hover:border-accent-border hover:text-text-primary transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
