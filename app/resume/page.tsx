import type { Metadata } from "next";
import Link from "next/link";
import { projects, resume, site, skills } from "@/lib/data";
import ResumeTabs from "@/components/ResumeTabs";
import { Arrow, ArrowLeft } from "@/components/icons";

export const metadata: Metadata = {
  title: "Resume",
  description: resume.summary,
};

export default function ResumePage() {
  const skillRows = skills.filter((s) => s.chips);
  return (
    <div className="rs">
      <div className="container rs-hero">
        <div className="rs-hero-copy">
          <Link href="/" className="back-pill glass rise">
            <ArrowLeft /> Back to portfolio
          </Link>
          <span className="eyebrow rise r2">Resume · {site.city}</span>
          <h1 className="rs-name rise r2">
            <span>{site.first}</span> <span>{site.last}</span>
          </h1>
          <p className="rs-role rise r3">{site.role}</p>
          <p className="rs-tag rise r3">I build AI products from idea to production.</p>
          <p className="rs-summary rise r3">{resume.summary}</p>
          <div className="btn-row rise r4">
            <a className="btn btn-primary" href={site.resumePdf} download>
              Download PDF <Arrow className="btn-arrow" style={{ transform: "rotate(90deg)" }} />
            </a>
            <a className="btn btn-outline glass" href={site.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
          </div>
          <a className="rs-email rise r4" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
        <div className="rs-photo rise r3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/portrait.webp" alt="Eklavya Panchani" width={651} height={1136} />
        </div>
      </div>

      <ResumeTabs
        tabs={[
          { id: "r-experience", label: "Experience" },
          { id: "r-skills", label: "Skills & tools" },
          { id: "r-projects", label: "Projects" },
          { id: "r-education", label: "Education" },
        ]}
      />

      <div className="container rs-body">
        <section id="r-experience" className="rs-sec">
          <h2 className="rs-title" data-reveal>
            <span className="eyebrow">
              <b>01</b>
            </span>
            <span>Experience</span>
          </h2>
          <div className="rs-items">
            {resume.experience.map((e) => (
              <article className="rs-exp" key={e.title} data-reveal>
                <p className="rs-when">{e.dates}</p>
                <h3>{e.title}</h3>
                <p className="rs-org">{e.org}</p>
                <ul className="dots">
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="r-skills" className="rs-sec">
          <h2 className="rs-title" data-reveal>
            <span className="eyebrow">
              <b>02</b>
            </span>
            <span>Skills &amp; tools</span>
          </h2>
          <dl className="rs-skills" data-reveal>
            {skillRows.map((s) => (
              <div key={s.term}>
                <dt>{s.term}</dt>
                <dd>{s.chips!.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="r-projects" className="rs-sec">
          <h2 className="rs-title" data-reveal>
            <span className="eyebrow">
              <b>03</b>
            </span>
            <span>Projects</span>
          </h2>
          <div className="rs-projects" data-reveal>
            {projects.map((p) => (
              <Link href={`/work/${p.slug}`} className="rs-proj glass" key={p.slug}>
                <span className="rs-when">{p.meta}</span>
                <strong>{p.title}</strong>
                <span className="rs-proj-text">{p.summary}</span>
                <span className="work-cta">
                  Read case study <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section id="r-education" className="rs-sec">
          <h2 className="rs-title" data-reveal>
            <span className="eyebrow">
              <b>04</b>
            </span>
            <span>Education</span>
          </h2>
          <div className="rs-items" data-reveal>
            {resume.education.map((e) => (
              <div className="rs-edu" key={e.title}>
                <p className="rs-when">{e.where}</p>
                <h3>{e.title}</h3>
                <p className="rs-org">{e.sub}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="container rs-close" data-reveal>
        <span className="eyebrow">The projects behind this resume</span>
        <h2 className="section-title">See the work, not just the list.</h2>
        <div className="btn-row">
          <Link className="btn btn-primary" href="/#work">
            View selected work <Arrow className="btn-arrow" />
          </Link>
          <Link className="btn btn-outline glass" href="/#contact">
            Let&apos;s talk
          </Link>
        </div>
      </section>
    </div>
  );
}
