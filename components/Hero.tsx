"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hero, introStats, introSteps, projects, site } from "@/lib/data";
import Mock from "./Mock";
import { Arrow } from "./icons";
import { prefersReduced } from "./Motion";

gsap.registerPlugin(ScrollTrigger);

const layers = [projects[0], projects[2], projects[3]];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReduced() || !root.current) return;
    const el = root.current;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();

    mm.add({ mobile: "(max-width: 767px)", desktop: "(min-width: 768px)" }, (ctx) => {
      const mobile = !!ctx.conditions?.mobile;
      const card = q(".hp-card")[0] as HTMLElement;
      const anchor = q(".hp-portrait")[0] as HTMLElement;
      const img = q(".hp-portrait-img")[0] as HTMLElement;
      const L = q(".hp-layer") as HTMLElement[];
      const steps = q(".hp-step") as HTMLElement[];
      const pinLen = () => window.innerHeight * (mobile ? 4.5 : 5.5);

      // Where the portrait has to travel to sit inside the card.
      // Measured from the untransformed layout box (anchor rect + the image's offset inside it),
      // so it is right whether the photo sits beside the copy (desktop) or below it (tablet).
      const fly = () => {
        const c = card.getBoundingClientRect();
        const a = anchor.getBoundingClientRect();
        const left = a.left + img.offsetLeft;
        const bottom = a.top + img.offsetTop + img.offsetHeight;
        const s = (c.height * 0.94) / img.offsetHeight;
        return { x: c.left + c.width / 2 - (left + img.offsetWidth / 2), y: c.bottom - bottom, s };
      };
      const cw = () => card.offsetWidth;
      const ch = () => card.offsetHeight;

      gsap.set(img, { transformOrigin: "50% 100%" });
      gsap.set(L, { transformPerspective: 1600, transformOrigin: "50% 50%" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "bottom bottom",
          end: () => `+=${pinLen()}`,
          pin: true,
          scrub: 0.3,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      // 0 – .7: hero copy drifts up and fades
      tl.to(q("[data-fade]"), { y: () => -0.12 * window.innerHeight, opacity: 0, stagger: 0.06, duration: 0.55, ease: "power1.in" }, 0);

      // 0 – 1.2: portrait flies into the card
      tl.to(img, { x: () => fly().x, y: () => fly().y, scale: () => fly().s, duration: 1.2, ease: "sine.out" }, 0);
      tl.fromTo(q(".hp-frame"), { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.6 }, 0.6);
      tl.fromTo(q(".hp-tick"), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, stagger: 0.05, duration: 0.3, ease: "power3.out" }, 0.9);
      tl.fromTo(q(".hp-bio"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.4 }, 1.2);

      // 2 – 3.2: scan wipes the face away and reveals the case studies
      tl.set(L, { opacity: 1 }, 1.8);
      tl.fromTo(q(".hp-readout"), { opacity: 0 }, { opacity: 1, duration: 0.15 }, 1.9);
      tl.fromTo(q(".hp-scan"), { opacity: 0, yPercent: 0 }, { opacity: 1, duration: 0.1 }, 2);
      tl.fromTo(q(".hp-scan"), { top: "0%" }, { top: "100%", duration: 1.2 }, 2);
      tl.fromTo(img, { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.2 }, 2);
      const counter = { v: 0 };
      tl.to(counter, {
        v: 100,
        duration: 1.2,
        onUpdate: () => {
          const n = q(".hp-readout-n")[0];
          if (n) n.textContent = `${Math.round(counter.v)}%`;
        },
      }, 2);

      // 3.2 – 3.4: clear the overlays
      tl.to([q(".hp-scan"), q(".hp-readout"), q(".hp-bio"), q(".hp-tick")], { opacity: 0, duration: 0.2 }, 3.2);
      tl.to(q(".hp-frame"), { opacity: 0, duration: 0.2 }, 3.2);

      // 3.4 – 5: fan the stack out in 3D (desktop). On phones the cards stay full size and swap instead.
      if (!mobile) {
        L.forEach((layer, i) => {
          const o = i - 1;
          tl.to(layer, { x: () => o * 0.7 * cw(), z: -Math.abs(o) * 60, scale: 0.62, rotationY: -16, rotationX: 8, duration: 0.9, ease: "power2.inOut" }, 3.4);
          tl.to(layer, { rotationY: 0, rotationX: 0, z: 0, duration: 0.7, ease: "power2.out" }, 4.3);
        });
        tl.fromTo(q(".hp-layer-tag"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.05 }, 4.6);
      } else {
        tl.to(L, { opacity: 0, duration: 0.3 }, 3.4);
      }

      // 5 – 8: three steps
      steps.forEach((step, i) => {
        const at = 5 + i;
        if (!mobile) {
          L.forEach((layer, j) => {
            tl.to(layer, { yPercent: j === i ? -6 : 0, opacity: j === i ? 1 : 0.32, duration: 0.3, ease: "power2.out" }, at);
          });
        } else {
          tl.fromTo(L[i], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, i === 0 ? 3.7 : at - 0.15);
          tl.fromTo(q(".hp-layer-tag")[i], { opacity: 0 }, { opacity: 1, duration: 0.2 }, at);
          if (i < 2) {
            tl.to(L[i], { opacity: 0, y: -24, duration: 0.25, ease: "power1.in" }, at + 0.8);
            tl.to(q(".hp-layer-tag")[i], { opacity: 0, duration: 0.2 }, at + 0.8);
          }
        }
        tl.fromTo(step, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, at);
        tl.to(step, { opacity: 0, y: -14, duration: 0.22, ease: "power1.in" }, at + 0.75);
      });

      // 7.9 – 9: collapse back to one card
      tl.to(q(".hp-layer-tag"), { opacity: 0, duration: 0.2 }, 7.9);
      if (!mobile) {
        tl.to(L, { x: 0, y: 0, yPercent: 0, z: 0, scale: 1, opacity: (j: number) => (j === 0 ? 1 : 0), duration: 0.8, ease: "power2.inOut" }, 8);
      } else {
        tl.to(L[2], { opacity: 0, duration: 0.3 }, 7.9);
        tl.to(L[0], { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 8.1);
      }
      tl.to(q(".hp-frame"), { opacity: 1, duration: 0.4 }, 8.4);
      tl.to(q(".hp-tick"), { opacity: 1, scale: 1, stagger: 0.05, duration: 0.3, ease: "power3.out" }, 8.6);

      // 9 – 10.2: stats pop into the corners
      tl.fromTo(q(".hp-stat"), { opacity: 0, y: 24, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.5, ease: "power3.out" }, 9);
      tl.to({}, { duration: 0.5 }, 10);

      // 10.5 – 11.2: clear the stage so nothing carries into the Work section
      tl.to(q(".hp-stage"), { opacity: 0, y: () => -0.06 * window.innerHeight, duration: 0.6, ease: "power1.in" }, 10.5);
      tl.to(q(".hp-skip"), { opacity: 0, duration: 0.3 }, 8.6);
      tl.fromTo(q(".hp-skip"), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.3);

      return () => {
        gsap.set([img, ...L, q(".hp-stage")], { clearProps: "all" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    // Wrapper keeps GSAP's pin-spacer inside a node React owns, so leaving the page never breaks unmounting.
    <div className="hp-hero-wrap">
    <section id="top" className="hp-hero" ref={root}>
      <div className="hp-hero-scene">
        <div className="hp-hero-head" data-fade>
          <p className="hp-badge rise">
            <i aria-hidden /> {site.available}
          </p>
          <p className="eyebrow rise">{site.role}</p>
          <p className="hp-greet rise">Hello, I am</p>
          <h1 className="hp-name">
            <span className="rise r2">{site.first}</span>{" "}
            <span className="rise r3">
              {site.last}
              <i>.</i>
            </span>
          </h1>
        </div>

        <div className="hp-portrait">
          {/* Swap /public/portrait.webp to change the photo. A transparent-background cut-out works best. */}
          <img className="hp-portrait-img" src="/portrait.webp" alt="Eklavya Panchani" width={650} height={1135} fetchPriority="high" />
        </div>

        <div className="hp-hero-summary" data-fade>
          <h2 className="hp-positioning rise r4">
            {hero.positioning} <em>{hero.accent}</em>
          </h2>
          <p className="hp-support rise r4">{hero.support}</p>
          <div className="hp-hero-actions rise r4">
            <a className="btn btn-primary" href="#work">
              See my work <Arrow className="btn-arrow" />
            </a>
            <a className="btn btn-outline glass" href={site.resumePage}>
              Resume
            </a>
          </div>
        </div>

        <div className="hp-trust" data-fade>
          <span className="eyebrow plain rise r5">Experience across</span>
          <ul className="rise r5">
            {hero.trust.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>

      <a
        href="#work"
        className="hp-skip glass"
        onClick={(e) => {
          e.preventDefault();
          const lenis = (window as unknown as { __lenis?: { scrollTo: (t: string, o?: object) => void } }).__lenis;
          if (lenis) lenis.scrollTo("#work", { duration: 1.1, offset: -24 });
          else document.getElementById("work")?.scrollIntoView();
        }}
      >
        Skip intro <span aria-hidden>↓</span>
      </a>

      {/* Pinned scroll intro. Hidden entirely when reduced motion is on. */}
      <div className="hp-intro" aria-hidden>
        <div className="hp-stage">
          <div className="hp-bio">
            <span className="eyebrow">
              <b>00</b> In short
            </span>
            <p>
              Behind every product I ship is a <em>real business problem</em>, a clean data model and code the next engineer can own.
            </p>
          </div>

          <div className="hp-card">
            <div className="hp-frame" />
            <div className="hp-layers">
              {layers.map((w) => (
                <div className="hp-layer" key={w.n}>
                  <span className="hp-layer-tag"># {w.title}</span>
                  <Mock kind={w.mock} />
                </div>
              ))}
            </div>
            <span className="hp-tick tl" />
            <span className="hp-tick tr" />
            <span className="hp-tick bl" />
            <span className="hp-tick br" />
            <div className="hp-scan">
              <span />
            </div>
            <div className="hp-readout">
              Looking closer <b className="hp-readout-n">0%</b>
            </div>
          </div>

          <div className="hp-steps">
            {introSteps.map((s) => (
              <div className="hp-step" key={s.n}>
                <span className="hp-step-n">{s.n} /</span>
                <strong>{s.name}</strong>
                <p>{s.d}</p>
              </div>
            ))}
          </div>

          {introStats.map((s, i) => (
            <div className={`hp-stat c${i}`} key={s.v}>
              <strong>{s.v}</strong>
              <span>{s.c}</span>
            </div>
          ))}
          <div className="hp-stat c3 cue">
            <span>↓ Selected work</span>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
