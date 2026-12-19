"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import {
  EDITORIAL_EASE,
  SECTION_REVEAL,
  SECTION_VIEWPORT,
} from "@/lib/motion";

export function CredentialsTimeline() {
  const education = PROFILE.credentials.filter((c) => c.type === "education");
  const certifications = PROFILE.credentials.filter(
    (c) => c.type === "certification"
  );

  return (
    <motion.section
      id="credentials"
      {...SECTION_REVEAL}
      className="max-w-5xl mx-auto px-6 py-16 md:py-24 border-t border-border-subtle"
    >
      <div className="space-y-2 mb-10">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-accent-primary">
          04 / CREDENTIALS
        </p>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-text-primary">
          Education &amp; Certifications
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Education Column */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SECTION_VIEWPORT}
          transition={{ duration: 0.4, delay: 0, ease: EDITORIAL_EASE }}
          className="space-y-4"
        >
          <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-text-muted border-b border-border-subtle pb-2.5">
            Education
          </h3>

          <div className="divide-y divide-border-subtle">
            {education.map((item) => (
              <div key={item.title} className="py-4 first:pt-1 space-y-1.5">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[15px] sm:text-base font-medium text-text-primary">
                    {item.title}
                  </p>
                  <span className="text-[13px] font-mono tabular-nums text-text-muted shrink-0">
                    {item.period}
                  </span>
                </div>
                <p className="text-sm text-text-secondary">{item.institution}</p>
                <p className="text-[13px] font-mono tabular-nums text-accent-primary">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Certifications Column */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SECTION_VIEWPORT}
          transition={{ duration: 0.4, delay: 0.05, ease: EDITORIAL_EASE }}
          className="space-y-4"
        >
          <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-text-muted border-b border-border-subtle pb-2.5">
            Certifications
          </h3>

          <div className="divide-y divide-border-subtle">
            {certifications.map((item) => (
              <div key={item.title} className="py-4 first:pt-1 space-y-1.5">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[15px] sm:text-base font-medium text-text-primary">
                    {item.title}
                  </p>
                  <span className="text-[13px] font-mono tabular-nums text-text-muted shrink-0">
                    {item.period}
                  </span>
                </div>
                <p className="text-sm text-text-secondary">{item.institution}</p>
                <p className="text-[13px] font-mono tabular-nums text-accent-primary">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
