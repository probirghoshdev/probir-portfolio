"use client";

import { useEffect, useRef } from "react";
import { m, useAnimationControls } from "motion/react";

import { EASE_OUT, REVEAL_DURATION, REVEAL_OFFSET } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const elementRef = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();

  useEffect(() => {
    const element = elementRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (element.getBoundingClientRect().top <= window.innerHeight * 0.92) return;

    controls.set({ opacity: 0, y: REVEAL_OFFSET });

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;

        void controls.start({
          opacity: 1,
          y: 0,
          transition: { duration: REVEAL_DURATION, ease: EASE_OUT, delay },
        });
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [controls, delay]);

  return (
    <m.div ref={elementRef} animate={controls} className={cn(className)}>
      {children}
    </m.div>
  );
}
