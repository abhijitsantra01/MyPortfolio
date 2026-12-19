"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/profile";
import { EDITORIAL_EASE } from "@/lib/motion";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard API is unavailable
    }
  };

  return (
    <footer className="relative border-t border-border-subtle bg-canvas">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-border to-transparent"
      />
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="text-[15px] font-medium tracking-[-0.015em] text-text-primary">
            {PROFILE.name}
          </p>
          <p className="text-[13px] font-mono text-text-muted">
            {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-3.5 py-1.5 text-[13px] font-mono text-text-primary hover:bg-surface-hover hover:border-border-hover active:scale-[0.98] transition-all cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="copied"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.15, ease: EDITORIAL_EASE }}
                  className="inline-flex items-center gap-1.5 text-accent-live"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied!</span>
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.15, ease: EDITORIAL_EASE }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Copy className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email"
            className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-3.5 py-1.5 text-[13px] font-medium text-text-secondary hover:text-text-primary hover:border-border-hover active:scale-[0.98] transition-all"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            Email
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="group inline-flex items-center gap-1 rounded-md border border-border-subtle bg-surface px-3.5 py-1.5 text-[13px] font-medium text-text-secondary hover:text-text-primary hover:border-border-hover active:scale-[0.98] transition-all"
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
            className="group inline-flex items-center gap-1 rounded-md border border-border-subtle bg-surface px-3.5 py-1.5 text-[13px] font-medium text-text-secondary hover:text-text-primary hover:border-border-hover active:scale-[0.98] transition-all"
          >
            <LinkedinIcon className="h-3.5 w-3.5" aria-hidden="true" />
            LinkedIn
            <ArrowUpRight
              className="h-3.5 w-3.5 text-text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
