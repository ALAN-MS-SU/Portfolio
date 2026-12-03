"use client";

import { useEffect, useRef } from "react";

export function Reveal({ children }: { children: React.ReactNode }) {
  const ElementRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const Observer = new IntersectionObserver(
      ([Entry]) => {
        if (Entry.isIntersecting) {
          Entry.target.classList.add("active");
          Observer.unobserve(Entry.target);
        }
      },
      {
        threshold: 0.2,
      },
    );
    if (ElementRef.current) {
      Observer.observe(ElementRef.current);
    }
    return () => Observer.disconnect();
  }, []);

  return (
    <div
      ref={ElementRef}
      className={`reveal`}
    >
      {children}
    </div>
  );
}
