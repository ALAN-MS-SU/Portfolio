"use client";

import { DetailedHTMLProps, HTMLAttributes, useEffect, useRef } from "react";

export function Reveal({
  children,
  className,
}: { children: React.ReactNode } & Pick<
  DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>,
  "className"
>) {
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
    <div ref={ElementRef} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
