"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type W = Window & { __lenis?: Lenis };

/** Lenis smooth scroll wired to the GSAP ticker, plus reveal-on-scroll and offscreen loop pausing. */
export default function Motion() {
  const pathname = usePathname();

  // Smooth scroll: created once for the whole site.
  useEffect(() => {
    if (prefersReduced()) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9, anchors: { offset: 0 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    (window as W).__lenis = lenis;
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete (window as W).__lenis;
    };
  }, []);

  // Per page: reset scroll on navigation, reveal on scroll, pause offscreen loops.
  useEffect(() => {
    const reduced = prefersReduced();
    const lenis = (window as W).__lenis;
    if (!location.hash) {
      lenis?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    }
    lenis?.resize();

    const reveal = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    reveal.forEach((el) =>
      Array.from(el.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(Math.min(i, 4))))
    );
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveal.forEach((el) => {
      if (reduced || el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add("is-in");
      else io.observe(el);
    });

    const loops = Array.from(document.querySelectorAll<HTMLElement>("[data-loop]"));
    const lo = new IntersectionObserver((entries) =>
      entries.forEach((e) => e.target.toggleAttribute("data-offscreen", !e.isIntersecting))
    );
    loops.forEach((l) => lo.observe(l));

    // Arriving with a hash (e.g. /#skills from a case study): land on it after the pin has its height.
    // Re-land after each ScrollTrigger refresh for a moment, since a refresh can move the page.
    const target = location.hash ? document.querySelector<HTMLElement>(location.hash) : null;
    const land = () => {
      if (!target) return;
      requestAnimationFrame(() => {
        const l = (window as W).__lenis;
        if (l) {
          l.resize(); // the pin just added height; Lenis clamps to its old limit otherwise
          l.scrollTo(target, { immediate: true, force: true });
        } else target.scrollIntoView();
      });
    };
    if (target) ScrollTrigger.addEventListener("refresh", land);
    const r = window.setTimeout(() => {
      ScrollTrigger.refresh();
      land();
    }, 150);
    const stop = window.setTimeout(() => ScrollTrigger.removeEventListener("refresh", land), 1600);
    return () => {
      window.clearTimeout(r);
      window.clearTimeout(stop);
      ScrollTrigger.removeEventListener("refresh", land);
      io.disconnect();
      lo.disconnect();
    };
  }, [pathname]);

  return null;
}
