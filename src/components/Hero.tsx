"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/profile";
import { HERO_REVEAL_TRANSITION } from "@/lib/motion";

const LEDGER_ITEMS = [
  { label: "Current", value: "Python Developer Intern, INDSAC Softech" },
  { label: "Focus", value: "RAG, Multi-Agent Systems, FastAPI" },
  { label: "Education", value: "B.Tech CSE AI/ML · 8.76 CGPA" },
  { label: "Availability", value: "Open to AI / Backend Roles" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="hero-architectural-grid pointer-events-none absolute inset-0"
      />
      <div className="relative max-w-5xl mx-auto px-6 pt-16 pb-12 md:pt-24 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left 8 Columns */}
          <div className="lg:col-span-8 space-y-5">
            {/* 1. Kicker */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...HERO_REVEAL_TRANSITION, delay: 0 }}
                className="text-xs font-mono uppercase tracking-[0.16em] text-accent-primary"
              >
                BENGALURU, INDIA
              </motion.p>
            </div>

            {/* 2. Portrait + Name & 3. Role Subtitle */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ ...HERO_REVEAL_TRANSITION, delay: 0.04 }}
                className="relative h-32 w-32 sm:h-36 sm:w-36 shrink-0 overflow-hidden rounded-xl border border-border-hover bg-[#2A2D35] shadow-[var(--card-inset-highlight)]"
              >
                <Image
                  src="/images/profile.jpg"
                  alt={PROFILE.name}
                  fill
                  sizes="(max-width: 640px) 128px, 144px"
                  priority
                  className="hero-portrait-img object-cover object-[50%_20%] scale-[1.12] origin-[50%_24%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10"
                />
              </motion.div>

              <div className="min-w-0">
                <div className="overflow-hidden">
                  <motion.h1
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...HERO_REVEAL_TRANSITION, delay: 0.06 }}
                    className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-[-0.035em] leading-[1.08] text-text-primary"
                  >
                    {PROFILE.name}
                  </motion.h1>
                </div>
                <div className="overflow-hidden">
                  <motion.p
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...HERO_REVEAL_TRANSITION, delay: 0.12 }}
                    className="text-base sm:text-lg lg:text-[20px] font-normal text-[var(--text-primary)]/85 mt-2"
                  >
                    {PROFILE.headline}
                  </motion.p>
                </div>
              </div>
            </div>

            {/* 4. 2-Line Bio */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...HERO_REVEAL_TRANSITION, delay: 0.18 }}
                className="text-base sm:text-[17px] leading-[1.7] text-text-secondary max-w-2xl"
              >
                {PROFILE.heroBio}
              </motion.p>
            </div>

            {/* 5. Compact Monochrome CTA Row */}
            <div className="overflow-hidden pt-1">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...HERO_REVEAL_TRANSITION, delay: 0.24 }}
                className="flex flex-wrap items-center gap-2.5"
              >
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-1.5 rounded-md bg-btn-primary-bg px-4 py-2 text-[13px] font-medium text-btn-primary-text hover:bg-accent-primary-hover hover:-translate-y-px active:scale-[0.98] transition-all"
                >
                  View Projects
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="group inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-3.5 py-2 text-[13px] font-medium text-text-primary hover:bg-surface-hover hover:border-border-hover active:scale-[0.98] transition-all"
                >
                  <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="group inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-3.5 py-2 text-[13px] font-medium text-text-primary hover:bg-surface-hover hover:border-border-hover active:scale-[0.98] transition-all"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label={`Email ${PROFILE.name}`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-3.5 py-2 text-[13px] font-medium text-text-primary hover:bg-surface-hover hover:border-border-hover active:scale-[0.98] transition-all"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Email
                </a>
              </motion.div>
            </div>
          </div>

          {/* Right 4 Columns — Elevated Hairline Ledger */}
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...HERO_REVEAL_TRANSITION, delay: 0.3 }}
            aria-label="Engineering Summary Ledger"
            className="lg:col-span-4 rounded-xl border border-border-subtle bg-surface/75 backdrop-blur-sm p-6 shadow-[var(--card-inset-highlight)] space-y-4"
          >
            {LEDGER_ITEMS.map((item) => (
              <div
                key={item.label}
                className={`space-y-1 ${
                  item.label === "Current"
                    ? "border-l-2 border-accent-primary pl-3.5"
                    : ""
                }`}
              >
                <p className="text-xs font-mono uppercase tracking-[0.12em] text-text-muted">
                  {item.label}
                </p>
                <p className="text-[15px] sm:text-base font-medium text-text-primary leading-snug">
                  {item.value}
                </p>
              </div>
            ))}
          </motion.aside>
        </div>

        {/* Flat 3-Column Metric Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...HERO_REVEAL_TRANSITION, delay: 0.34 }}
          className="mt-14 border-y border-border-subtle grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border-subtle"
        >
          {PROFILE.kpis.map((kpi) => (
            <div key={kpi.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <div
                aria-hidden="true"
                className="w-6 h-0.5 mb-3 rounded-full bg-accent-primary"
              />
              <p className="text-4xl sm:text-[44px] font-mono font-semibold tracking-tight tabular-nums text-text-primary leading-none">
                {kpi.value}
              </p>
              <p className="text-sm text-text-secondary mt-1.5">{kpi.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
