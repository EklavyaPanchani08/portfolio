import Link from "next/link";
import { about, contact, notes, projects, roles, site, skills, timeline } from "@/lib/data";
import Mock from "./Mock";
import Rail from "./Rail";
import ContactForm from "./ContactForm";
import { BackToTop, ThemeToggle } from "./Theme";
import { Arrow, Bolt, Layers, LogoMark, Quote, Spark } from "./icons";

export function HeadingPair({ n, label, title, lead }: { n: string; label: string; title: React.ReactNode; lead?: string }) {
  return (
    <div className="heading-pair" data-reveal>
      <span className="eyebrow">
        <b>{n}</b> {label}
      </span>
      <h2 className="section-title">{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

/* 01 WORK */
export function Work() {
  return (
    <section id="work" className="section">
      <div className="container">
        <HeadingPair
          n="01"
          label="Selected work"
          title="Products I built and shipped"
          lead="AI agents, site builders and SaaS platforms in production. Each one built end to end, from data model to deploy."
        />
      </div>
      <div className="container rail-container" data-reveal>
        <Rail label="Selected work" className="work-rail">
          {projects.map((w) => (
            <Link className="work-card" key={w.slug} href={`/work/${w.slug}`}>
              <div className="work-art">
                <div className="work-shot">
                  <Mock kind={w.mock} />
                </div>
              </div>
              <div className="work-body glass">
                <div className="work-top">
                  <span className="work-meta">{w.meta}</span>
                  <span className="work-num" aria-hidden>
                    {w.n}
                  </span>
                </div>
                <h3 className="work-title">{w.title}</h3>
                <p className="work-text">{w.card}</p>
                <div className="work-foot">
                  <span className="status">
                    <i /> {w.status}
                  </span>
                  <span className="work-cta">
                    Read case study <Arrow />
                  </span>
                </div>
              </div>
            </Link>
          ))}
          <a className="work-card more" href={site.github} target="_blank" rel="noopener">
            <div className="work-art">
              <div className="work-shot">
                <Mock kind="code" />
              </div>
            </div>
            <div className="work-body glass">
              <div className="work-top">
                <span className="work-meta">GitHub · Open source</span>
                <span className="work-num" aria-hidden>
                  +
                </span>
              </div>
              <h3 className="work-title">Code, experiments and side projects</h3>
              <p className="work-text">Prototypes, AI experiments and small tools I build to try ideas before they reach a client.</p>
              <div className="work-foot">
                <span className="status">
                  <i /> Always building
                </span>
                <span className="work-cta">
                  Open GitHub <Arrow />
                </span>
              </div>
            </div>
          </a>
        </Rail>
      </div>
    </section>
  );
}

/* 02 ABOUT */
export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <span className="eyebrow" data-reveal>
          <b>02</b> About
        </span>
        <div className="showcase" data-reveal>
          <div className="showcase-art" data-loop>
            <div className="scene">
              <div className="scene-win w-left">
                <Mock kind="report" />
              </div>
              <div className="scene-win w-main">
                <Mock kind="builder" />
              </div>
              <div className="scene-win w-right">
                <Mock kind="catalog" />
              </div>
              <div className="scene-phone">
                <Mock kind="chat" bar={false} />
              </div>
              {[
                ["k1", "Frontend"],
                ["k2", "API"],
                ["k3", "AI agent"],
              ].map(([k, label]) => (
                <span className={`cursor ${k}`} key={k}>
                  <svg viewBox="0 0 16 16" aria-hidden>
                    <path d="M2 1l11 6-5 1.4L6 14z" />
                  </svg>
                  <em>{label}</em>
                </span>
              ))}
            </div>
          </div>
          <div className="showcase-body">
            <h2 className="display">{about.heading}</h2>
            <p>{about.body}</p>
            <div className="btn-row">
              <a className="btn btn-primary" href="#experience">
                My experience <Arrow className="btn-arrow" />
              </a>
              <a className="btn btn-outline glass" href={site.linkedin} target="_blank" rel="noopener">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="about-foot">
          <div data-reveal>
            <span className="eyebrow">Full-stack product engineering</span>
            <ul className="pill-cloud">
              {about.pills.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <span className="eyebrow">In numbers</span>
            <div className="stats">
              {about.stats.map((s) => (
                <div className="stat" key={s.c}>
                  <strong>{s.v}</strong>
                  <span>{s.c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 04 EXPERIENCE */
export function Experience() {
  const pct = (m: number) => `${(m / timeline.months) * 100}%`;
  return (
    <section id="experience" className="section">
      <div className="container">
        <HeadingPair
          n="04"
          label="Experience"
          title="Where I have built"
          lead="Three years shipping client products at ScaleTeam, then founding engineer at Apycue. Today I also run my own product and freelance with clients."
        />
        <div className="timeline glass" data-reveal>
          <div className="tl-in">
            <div className="tl-axis">
              <span />
              <div className="tl-years">
                {timeline.years.map((y, i) => (
                  <span key={y} className={i % 2 ? "odd" : ""}>
                    {y}
                  </span>
                ))}
              </div>
            </div>
            {timeline.rows.map((r, i) => {
              const span = r.end - r.start;
              return (
                <div className="tl-row" key={r.title}>
                  <div className="tl-label">
                    <strong>{r.title}</strong>
                    <span>{r.org}</span>
                    <span className="tl-mdate">{r.label}</span>
                  </div>
                  <div className="tl-track" style={{ ["--cols" as string]: timeline.years.length }}>
                    <div
                      className={`tl-bar ${r.kind} ${span < 10 ? "short" : ""} ${span > 30 ? "long" : ""}`}
                      style={{ left: pct(r.start), width: pct(span), ["--d" as string]: `${i * 0.1}s` }}
                    >
                      <span className="tl-date">{r.label}</span>
                      {r.kind === "current" && <i className="pulse" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="roles">
          {roles.map((r) => (
            <article className="role glass" key={r.title} data-reveal>
              <div className="role-head">
                <p className="role-when">{r.dates}</p>
                <h3>{r.title}</h3>
                <p className="role-org">
                  <b>{r.org}</b> <span>· {r.note}</span>
                </p>
              </div>
              <ul className="dots">
                {r.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 05 COLLABORATION */
export function Collaboration() {
  return (
    <section id="collaboration" className="section">
      <div className="container">
        <span className="eyebrow" data-reveal>
          <b>05</b> How I work with teams
        </span>
        <h2 className="capsule-head" data-reveal>
          <span className="sr-only">Building AI agents, SaaS products and systems that scale</span>
          <span className="cl" aria-hidden>
            Building <span className="cap mint">AI agents,</span>
          </span>
          <span className="cl" aria-hidden>
            <span className="chip accent">
              <Spark />
            </span>{" "}
            SaaS products
          </span>
          <span className="cl i1" aria-hidden>
            and <span className="cap accent">systems</span> that
          </span>
          <span className="cl i2" aria-hidden>
            scale{" "}
            <span className="chip mint">
              <Bolt />
            </span>{" "}
            <span className="chip accent">
              <Layers />
            </span>
          </span>
        </h2>
        <p className="lead collab-lead" data-reveal>
          I work directly with founders, product leads and vendors. Clear updates, honest trade-offs and a working build at every milestone.
        </p>
      </div>
      <div className="container rail-container" data-reveal>
        <Rail label="What people say" className="note-rail">
          {notes.map((n, i) => (
            <figure className="note glass" key={i}>
              <blockquote>{n.q}</blockquote>
              <figcaption>
                <span className="note-av">
                  <Quote />
                </span>
                <span>
                  <strong>{n.name}</strong>
                  <em>{n.role}</em>
                </span>
              </figcaption>
            </figure>
          ))}
        </Rail>
      </div>
    </section>
  );
}

/* 06 SKILLS */
export function Skills() {
  return (
    <section id="skills" className="section no-top">
      <div className="container">
        <div className="cred-panel glass" data-reveal>
          <div className="cred-title">
            <span className="eyebrow">
              <b>06</b> Skills
            </span>
            <h2 className="display">Skills and expertise</h2>
            <p className="cred-lead">From system design and data models to AI agents and the interface on top.</p>
          </div>
          <dl className="specs">
            {skills.map((c) => (
              <div className="spec" key={c.term}>
                <dt>{c.term}</dt>
                <dd>
                  {c.chips && (
                    <ul className="chips">
                      {c.chips.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  )}
                  {c.list && (
                    <ul className="spec-list">
                      {c.list.map((x) => (
                        <li key={x.n}>
                          <strong>{x.n}</strong>
                          <span>{x.i}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* 07 CONTACT */
export function Contact() {
  return (
    <section id="contact" className="section closing">
      <div className="container contact-grid">
        <div className="contact-copy" data-reveal>
          <span className="eyebrow">
            <b>07</b> Let&apos;s talk
          </span>
          <h2 className="section-title closing-title">{contact.heading}</h2>
          <p className="lead">{contact.lead}</p>
          <div className="btn-row">
            <a className="btn btn-outline glass" href={`mailto:${site.email}`}>
              Email me
            </a>
            <a className="btn btn-outline glass" href={site.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
          </div>
          <p className="contact-meta">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <i>·</i>
            <span>{site.timezone}</span>
          </p>
        </div>
        <div className="contact-form-wrap" data-reveal>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

/* FOOTER */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>Navigate</h3>
            <Link href="/#work">Work</Link>
            <Link href="/#about">About</Link>
            <Link href="/#experience">Experience</Link>
            <Link href="/#skills">Skills</Link>
          </div>
          <div>
            <h3>Case studies</h3>
            {projects.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}`}>
                {p.title}
              </Link>
            ))}
          </div>
          <div>
            <h3>Connect</h3>
            <a href={site.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noopener">
              GitHub
            </a>
            <Link href={site.resumePage}>Resume</Link>
          </div>
          <div>
            <h3>Contact</h3>
            <a href={`mailto:${site.email}`}>Email</a>
            <Link href="/#contact">Start a project</Link>
            <span>{site.footerNote}</span>
          </div>
        </div>
        <div className="legal">
          <span className="legal-brand">
            <LogoMark size={24} /> © 2026 {site.first} {site.last}
          </span>
          <span className="legal-r">
            <ThemeToggle className="glass footer-theme" label />
            <BackToTop className="to-top">
              Back to top <Arrow style={{ transform: "rotate(-90deg)" }} />
            </BackToTop>
          </span>
        </div>
      </div>
    </footer>
  );
}
