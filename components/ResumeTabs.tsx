"use client";

import { useEffect, useState } from "react";

export default function ResumeTabs({ tabs }: { tabs: { id: string; label: string }[] }) {
  const [active, setActive] = useState(tabs[0].id);

  useEffect(() => {
    const els = tabs.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [tabs]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setActive(id);
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: string, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(`#${id}`, { offset: -150, duration: 0.9 });
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="rs-tabs-wrap" aria-label="Resume sections">
      <div className="container">
        <div className="tabs-scroll">
          <div className="tabs glass rs-tabs">
            {tabs.map((t) => (
              <a key={t.id} href={`#${t.id}`} onClick={go(t.id)} className={active === t.id ? "on" : ""} aria-current={active === t.id ? "true" : undefined}>
                {t.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
