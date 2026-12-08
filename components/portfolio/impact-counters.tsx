"use client";

import { useEffect, useRef, useState } from "react";

const impact = [
  { count: 97, label: "Teachers trained in Experience AI, Kwale" },
  { count: 500, suffix: "+", label: "People reached by school livestreaming" },
  { count: 500, suffix: "+", label: "Participants at selected Tech Kidz Africa forums" },
  { count: 90, label: "Scratch and computing participants", prefix: "≈" },
  { count: 70, label: "ASC Timetables training participants" },
  { count: 4000, suffix: "+", label: "No Teacher Left Behind social followers" },
];

export function ImpactCounters() {
  const list = useRef<HTMLDListElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const element = list.current;
    if (!element || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();

      function tick(now: number) {
        const elapsed = Math.min(1, (now - start) / 700);
        setProgress(1 - (1 - elapsed) ** 3);
        if (elapsed < 1) frame = requestAnimationFrame(tick);
      }

      frame = requestAnimationFrame(tick);
    }, { threshold: 0.15 });
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const format = new Intl.NumberFormat("en-KE");
  return (
    <dl className="impact-grid" ref={list}>
      {impact.map(({ count, label, prefix = "", suffix = "" }) => (
        <div className="stat" key={label}>
          <dt>{label}</dt>
          <dd>
            <span className="sr-only">{prefix}{format.format(count)}{suffix}</span>
            <span aria-hidden>{prefix}{format.format(Math.round(count * progress))}{suffix}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
