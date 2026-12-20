import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, site } from "@/lib/data";
import Mock from "@/components/Mock";
import { Arrow, ArrowLeft } from "@/components/icons";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.title} · Case study`, description: p.summary, openGraph: { title: `${p.title} · Case study`, description: p.summary } };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  const meta = [
    ["Company", p.company],
    ["Role", p.role],
    ["Period", p.period],
    ["Team", p.team],
  ];

  return (
    <article className="cs">
      <div className="container cs-hero">
        <Link href="/#work" className="back-pill glass rise">
          <ArrowLeft /> All work
        </Link>
        <span className="eyebrow rise r2">
          <b>{p.n}</b> Case study · {p.meta}
        </span>
        <h1 className="cs-title rise r2">{p.title}</h1>
        <p className="cs-summary rise r3">{p.summary}</p>
        <div className="btn-row rise r3">
          {p.live && (
            <a className="btn btn-primary" href={p.live.href} target="_blank" rel="noopener">
              Visit site <Arrow className="btn-arrow" />
            </a>
          )}
          <Link className={`btn ${p.live ? "btn-outline glass" : "btn-primary"}`} href="/#contact">
            Build something similar
          </Link>
        </div>
        <dl className="cs-meta glass rise r4">
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="container">
        <div className="cs-visual rise r5">
          <div className="cs-visual-shot">
            <Mock kind={p.mock} />
          </div>
          <span className="cs-status">
            <i /> {p.status}
          </span>
        </div>
      </div>

      <div className="container cs-body">
        <section className="cs-sec" data-reveal>
          <h2>
            <span>01</span> The problem
          </h2>
          <p className="cs-lead">{p.problem}</p>
        </section>

        <section className="cs-sec" data-reveal>
          <h2>
            <span>02</span> What I built
          </h2>
          <ul className="dots cs-list">
            {p.built.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>

        <section className="cs-sec" data-reveal>
          <h2>
            <span>03</span> Architecture decisions
          </h2>
          <div className="cs-decisions">
            {p.decisions.map((d, k) => (
              <div className="cs-dec glass" key={d.t}>
                <span className="cs-dec-n">{String(k + 1).padStart(2, "0")}</span>
                <h3>{d.t}</h3>
                <p>{d.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cs-sec" data-reveal>
          <h2>
            <span>04</span> Stack
          </h2>
          <ul className="chips">
            {p.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        <section className="cs-sec" data-reveal>
          <h2>
            <span>05</span> Result
          </h2>
          <div className="cs-results">
            {p.results.map((r) => (
              <div className="stat" key={r.c}>
                <strong>{r.v}</strong>
                <span>{r.c}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="cs-sec wide" data-reveal>
          <h2>
            <span>06</span> Screens
          </h2>
          <div>
          <div className="cs-screens">
            {p.screens.map((s) => (
              <figure key={s.caption}>
                <div className="cs-screen">
                  <Mock kind={s.kind} />
                </div>
                <figcaption className="caption"># {s.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="cs-note">Drawn previews. Live product screenshots are available on request.</p>
          </div>
        </section>
      </div>

      <div className="container">
        <Link href={`/work/${next.slug}`} className="cs-next glass" data-reveal>
          <span className="eyebrow">Next case study</span>
          <span className="cs-next-title">
            {next.title} <Arrow />
          </span>
          <span className="cs-next-meta">{next.meta}</span>
        </Link>
        <p className="cs-contact" data-reveal>
          Want something like this built? <Link href="/#contact">Let&apos;s talk</Link> or email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
    </article>
  );
}
