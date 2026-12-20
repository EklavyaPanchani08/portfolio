"use client";

import { useEffect, useRef, useState } from "react";
import { approach } from "@/lib/data";
import Mock from "./Mock";

export default function Approach() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = approach[i];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const n = (i + (e.key === "ArrowRight" ? 1 : -1) + approach.length) % approach.length;
    setI(n);
    tabs.current[n]?.focus();
  };

  return (
    <section id="approach" className="section">
      <div className="container">
        <div className="heading-pair" data-reveal>
          <span className="eyebrow">
            <b>03</b> Approach
          </span>
          <h2 className="section-title">How I take a product from idea to production</h2>
          <p className="lead">Scope it tight, build the whole slice, then keep it fast once real users arrive.</p>
        </div>

        <div data-reveal>
          <div className="tabs-scroll">
            <div className="tabs glass" role="tablist" aria-label="Approach" onKeyDown={onKey}>
              {approach.map((a, k) => (
                <button
                  key={a.tab}
                  ref={(el) => {
                    tabs.current[k] = el;
                  }}
                  role="tab"
                  id={`tab-${k}`}
                  aria-selected={i === k}
                  aria-controls="approach-panel"
                  tabIndex={i === k ? 0 : -1}
                  onClick={() => setI(k)}
                >
                  {a.tab}
                </button>
              ))}
            </div>
          </div>

          <div className="shell glass" role="tabpanel" id="approach-panel" aria-labelledby={`tab-${i}`}>
            <div className="shell-head" key={`h${i}`}>
              <span className="capsule-tag">
                <i /> {p.tag}
              </span>
              <h3>{p.heading}</h3>
            </div>
            <div className="shell-inset panel-in" key={`p${i}`}>
              <ul className="tasks">
                {p.tasks.map((t) => (
                  <li key={t.t}>
                    <span className="task-dot" />
                    <div>
                      <strong>{t.t}</strong>
                      <p>{t.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="art-well">
                <div className="well-shot">
                  <Mock kind={p.mock} />
                </div>
                <span className="caption"># {p.caption}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
