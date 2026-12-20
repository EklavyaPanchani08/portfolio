"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { scrollToTop } from "./Theme";
import { nav, site } from "@/lib/data";
import { LogoMark, Menu } from "./icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [dot, setDot] = useState<{ x: number; show: boolean; snap: boolean }>({ x: 0, show: false, snap: true });
  const linksRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const hadDot = useRef(false);
  const pathname = usePathname();
  const home = pathname === "/";
  const href = (id: string) => (home ? `#${id}` : `/#${id}`);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      if (window.scrollY < 200) setActive(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting && window.scrollY >= 200) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    if (home) document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
    else setActive(null);
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [home]);

  // Position the active dot under the active link. Re-measure after the pill resizes.
  useLayoutEffect(() => {
    const measure = () => {
      const wrap = linksRef.current;
      const link = wrap?.querySelector<HTMLElement>(`[data-id="${active}"]`);
      if (!wrap || !link || !active) {
        setDot((d) => ({ ...d, show: false }));
        hadDot.current = false;
        return;
      }
      const x = link.offsetLeft + link.offsetWidth / 2 - 2.5;
      setDot({ x, show: true, snap: !hadDot.current });
      hadDot.current = true;
    };
    measure();
    const t = window.setTimeout(measure, 560);
    return () => window.clearTimeout(t);
  }, [active, scrolled]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <header className={`hp-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="hp-header-in" ref={menuRef}>
        <nav className="hp-nav glass" aria-label="Primary">
          <a
            href="/"
            className="hp-brand"
            aria-label={home ? "Eklavya Panchani, back to top" : "Eklavya Panchani, home"}
            onClick={(e) => {
              if (!home) return;
              e.preventDefault();
              scrollToTop();
            }}
          >
            <LogoMark className="hp-mark" />
            <span className="hp-wordmark">
              {site.first} {site.last}
            </span>
          </a>
          <div className="hp-links" ref={linksRef}>
            {nav.map((n) => (
              <a key={n.id} href={href(n.id)} data-id={n.id} className={active === n.id ? "is-active" : ""} aria-current={active === n.id ? "true" : undefined}>
                {n.label}
              </a>
            ))}
            <span
              className={`hp-dot ${dot.show ? "show" : ""} ${dot.snap ? "snap" : ""}`}
              style={{ transform: `translateX(${dot.x}px)` }}
              aria-hidden
            />
          </div>
          <div className="hp-actions">
            <a className={`hp-resume ${pathname === "/resume" ? "is-active" : ""}`} href={site.resumePage}>
              Resume
            </a>
            <a className="btn btn-primary hp-cta" href={href("contact")}>
              Let&apos;s talk
            </a>
            <button
              className="hp-burger glass"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="hp-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <Menu open={open} />
            </button>
          </div>
          <span className="hp-progress" aria-hidden />
        </nav>
        <div id="hp-menu" className={`hp-menu glass ${open ? "open" : ""}`} hidden={!open}>
          {nav.map((n) => (
            <a key={n.id} href={href(n.id)} onClick={() => setOpen(false)} className={active === n.id ? "is-active" : ""}>
              {n.label}
            </a>
          ))}
          <div className="hp-menu-actions">
            <a className="btn btn-outline glass" href={site.resumePage}>
              Resume
            </a>
            <a className="btn btn-primary" href={href("contact")} onClick={() => setOpen(false)}>
              Let&apos;s talk
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
