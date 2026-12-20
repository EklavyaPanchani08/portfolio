"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow, ArrowLeft } from "./icons";

/** Horizontal scroll-snap rail with round arrow controls that hide when everything fits. */
export default function Rail({ children, className = "", label }: { children: React.ReactNode; className?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [fits, setFits] = useState(false);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      setFits(el.scrollWidth <= el.clientWidth + 2);
      setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  const go = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "20") : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className={`rail-wrap ${className}`}>
      <div className="rail" ref={ref} role="region" aria-label={label} tabIndex={0} data-lenis-prevent-wheel="false">
        {children}
      </div>
      {!fits && (
        <div className="rail-ctrls">
          <button className="rail-btn glass" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous">
            <ArrowLeft />
          </button>
          <button className="rail-btn glass" onClick={() => go(1)} disabled={edge.end} aria-label="Next">
            <Arrow />
          </button>
        </div>
      )}
    </div>
  );
}
