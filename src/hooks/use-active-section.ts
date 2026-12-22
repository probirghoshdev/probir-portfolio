"use client";

import { useEffect, useState } from "react";

export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>();
  const key = ids.join("|");

  useEffect(() => {
    const elements = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) return;

    const updateActive = () => {
      const anchor = window.innerHeight * 0.4;
      const current = elements.find((element) => {
        const rect = element.getBoundingClientRect();
        return rect.top <= anchor && rect.bottom > anchor;
      });

      setActive(current?.id);
    };

    const observer = new IntersectionObserver(updateActive, {
      rootMargin: "-35% 0px -55% 0px",
      threshold: [0, 0.25, 0.5, 0.75, 1],
    });

    elements.forEach((element) => observer.observe(element));
    window.addEventListener("resize", updateActive);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateActive);
    };
  }, [key]);

  return active;
}
