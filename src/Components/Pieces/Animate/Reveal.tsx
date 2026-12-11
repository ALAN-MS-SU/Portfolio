"use client";

import { DetailedHTMLProps, HTMLAttributes, useEffect, useRef } from "react";

import { usePathname } from "next/navigation";

export function Reveal({
  children,
  className,
}: { children: React.ReactNode } & Pick<
  DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>,
  "className"
>) {
  const ElementRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const Element = ElementRef.current;

    if (!Element) return;

    const CheckVisibility = () => {
      const Rect = Element.getBoundingClientRect();

      if (Rect.top < window.innerHeight && Rect.bottom > 0) {
        Element.classList.add("active");
        Observer.unobserve(Element);
      }
    };

    const Observer = new IntersectionObserver(
      ([Entry]) => {
        if (Entry.isIntersecting) {
          Entry.target.classList.add("active");
          Observer.unobserve(Entry.target);
        }
      },
      {
        threshold: 0,
      },
    );

    Observer.observe(Element);

    CheckVisibility();

    window.addEventListener("pageshow", CheckVisibility);

    return () => {
      Observer.disconnect();
      window.removeEventListener("pageshow", CheckVisibility);
    };
  }, [pathname]);

  return (
    <div ref={ElementRef} className={`reveal ${className?className:""}`}>
      {children}
    </div>
  );
}
