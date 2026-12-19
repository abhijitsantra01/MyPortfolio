"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const HERO_REVEAL_TRANSITION = {
  duration: 0.45,
  ease: EDITORIAL_EASE,
} as const;

export const SECTION_VIEWPORT = {
  once: true,
  amount: 0.15,
} as const;

export const SECTION_REVEAL = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: SECTION_VIEWPORT,
  transition: { duration: 0.4, ease: EDITORIAL_EASE },
} as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
