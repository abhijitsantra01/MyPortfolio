"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { EDITORIAL_EASE } from "@/lib/motion";

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Credentials", href: "#credentials" },
];

function subscribeTheme(callback: () => void) {
  window.addEventListener("theme-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("theme-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): "dark" | "light" {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

function getThemeServerSnapshot(): "dark" | "light" {
  return "dark";
}

export function Navbar() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage restrictions
    }
    window.dispatchEvent(new Event("theme-change"));
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-canvas/85 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between gap-4"
      >
        <Link
          href="/#top"
          className="text-[15px] font-semibold tracking-[-0.02em] text-text-primary"
        >
          {PROFILE.name}
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-accent-primary hover:after:w-full after:transition-all after:duration-150"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-surface text-text-secondary hover:text-text-primary hover:border-border-hover active:scale-[0.98] transition-all cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -15, scale: 0.85 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 15, scale: 0.85 }}
                transition={{ duration: 0.15, ease: EDITORIAL_EASE }}
                className="inline-flex items-center justify-center"
              >
                {theme === "dark" ? (
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>

          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden sm:inline-flex items-center gap-1 rounded-md bg-btn-primary-bg px-3.5 py-1.5 text-[13px] font-medium text-btn-primary-text hover:bg-accent-primary-hover hover:-translate-y-px active:scale-[0.98] transition-all"
          >
            Resume
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-surface text-text-secondary hover:text-text-primary hover:border-border-hover active:scale-[0.98] transition-all cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border-subtle bg-canvas px-6 py-4 space-y-1.5">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-md px-2.5 py-2 text-sm font-medium text-text-secondary hover:bg-surface hover:text-text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-btn-primary-bg px-3.5 py-2 text-[13px] font-medium text-btn-primary-text hover:bg-accent-primary-hover active:scale-[0.98] transition-all"
          >
            Resume
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}

      {/* 1px Burnished Amber Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-px w-full origin-left bg-accent-primary"
      />
    </header>
  );
}
