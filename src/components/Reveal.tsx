import type { ReactNode } from "react";

/*
 * Plain wrappers. The site used to fade every block in on scroll; that is one of the clearest
 * "generated page" tells, so content now simply renders. The names stay so call sites don't change.
 */

type Tag = "div" | "li" | "section" | "article";

export function Reveal({ children, className = "", as = "div" }: { children: ReactNode; delay?: number; className?: string; as?: Tag; y?: number }) {
  const T = as;
  return <T className={className}>{children}</T>;
}

export function Stagger({ children, className = "" }: { children: ReactNode[]; className?: string; step?: number }) {
  return <div className={className}>{children}</div>;
}

export function ScrollLift({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

export const EASE = [0.25, 0.1, 0.25, 1] as const;
