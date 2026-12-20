import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

/** Handwritten "e." monogram. Drawn as one brush stroke plus a dot. */
export function LogoMark({ size = 34, ...p }: P & { size?: number }) {
  return (
    <svg viewBox="0 0 44 36" width={size} height={(size * 36) / 44} fill="none" aria-hidden {...p}>
      <path
        d="M7.5 21.5c6.2.6 15.6-1.4 17.6-7.2 1.4-4.2-1.6-7.6-6-6.9-6.2 1-11.4 8.4-11 15 .4 6.4 6.2 9.4 12.6 7.4 3.6-1.1 6.4-3.4 8.6-6"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="36.6" cy="28.4" r="3.4" fill="currentColor" />
    </svg>
  );
}

export function Arrow(p: P) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden {...p}>
      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowLeft(p: P) {
  return <Arrow {...p} style={{ transform: "rotate(180deg)", ...(p.style || {}) }} />;
}

export function ArrowUp(p: P) {
  return <Arrow {...p} style={{ transform: "rotate(-90deg)", ...(p.style || {}) }} />;
}

export function Spark(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" aria-hidden {...p}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Bolt(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" aria-hidden {...p}>
      <path d="M13 3 5 13.5h6L10 21l9-11h-6l0-7Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function Layers(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" aria-hidden {...p}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z M3 13l9 5 9-5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function Quote(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden {...p}>
      <path d="M9.5 6C6 7.3 4 10 4 13.6V18h6v-6H7.2c.2-2 1.4-3.4 3.2-4.2L9.5 6Zm10 0C16 7.3 14 10 14 13.6V18h6v-6h-2.8c.2-2 1.4-3.4 3.2-4.2L19.5 6Z" />
    </svg>
  );
}

export function Menu({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden>
      {open ? (
        <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}
