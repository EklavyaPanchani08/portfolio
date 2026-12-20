import type { MockKind } from "@/lib/data";

/**
 * Drawn product screens used in place of screenshots.
 * To use a real screenshot instead, render <img className="mk-img" src="..." /> in its place.
 */
export default function Mock({ kind, bar = true }: { kind: MockKind; bar?: boolean }) {
  return (
    <div className={`mk mk-${kind}`} aria-hidden>
      {bar && (
        <div className="mk-bar">
          <i />
          <i />
          <i />
          <span className="mk-url">{urls[kind]}</span>
        </div>
      )}
      <div className="mk-body">{bodies[kind]}</div>
    </div>
  );
}

const urls: Record<MockKind, string> = {
  agent: "app.apycue.com/inbox",
  builder: "app.apycue.com/site",
  site: "grandhotel.com",
  chat: "24x7customer.com",
  catalog: "procat360.com/store",
  report: "axiv.app/report",
  code: "github.com/EklavyaPanchani08",
  audit: "app.apycue.com/audit",
  configurator: "procat360.com/configure",
  billing: "24x7customer.com/billing",
};

const Lines = ({ n = 3, w = [90, 70, 50] }: { n?: number; w?: number[] }) => (
  <div className="mk-lines">
    {Array.from({ length: n }).map((_, i) => (
      <b key={i} style={{ width: `${w[i % w.length]}%` }} />
    ))}
  </div>
);

const bodies: Record<MockKind, React.ReactNode> = {
  agent: (
    <div className="mk-split">
      <aside className="mk-side">
        {["WhatsApp", "Web chat", "Phone", "Email"].map((c, i) => (
          <div key={c} className={`mk-thread ${i === 0 ? "on" : ""}`}>
            <span className="mk-av" />
            <div>
              <em>{c}</em>
              <b style={{ width: `${70 - i * 10}%` }} />
            </div>
          </div>
        ))}
      </aside>
      <div className="mk-chat">
        <div className="mk-msg in">Do you have a deluxe room for 12–14 Jan?</div>
        <div className="mk-msg out">Yes! Deluxe King is ₹6,400/night. Shall I hold it for you?</div>
        <div className="mk-msg in">Please hold it.</div>
        <div className="mk-chip-row">
          <span className="mk-tag ok">Hold created</span>
          <span className="mk-tag">Live rate</span>
        </div>
        <div className="mk-input" />
      </div>
    </div>
  ),
  builder: (
    <div className="mk-split">
      <aside className="mk-side narrow">
        {["Hero", "Rooms", "Gallery", "Offers", "Reviews", "Footer"].map((s, i) => (
          <div key={s} className={`mk-layer ${i === 1 ? "on" : ""}`}>
            {s}
          </div>
        ))}
      </aside>
      <div className="mk-canvas">
        <div className="mk-hero-blk">
          <b />
          <b />
          <span className="mk-btn" />
        </div>
        <div className="mk-grid3">
          <div />
          <div />
          <div />
        </div>
        <Lines n={2} w={[60, 40]} />
      </div>
    </div>
  ),
  site: (
    <div className="mk-canvas full">
      <div className="mk-hero-blk tall">
        <b />
        <b />
        <span className="mk-btn" />
      </div>
      <div className="mk-grid3">
        <div />
        <div />
        <div />
      </div>
    </div>
  ),
  chat: (
    <div className="mk-widget-wrap">
      <div className="mk-page">
        <Lines n={4} w={[80, 60, 70, 40]} />
        <div className="mk-grid2">
          <div />
          <div />
        </div>
      </div>
      <div className="mk-widget">
        <div className="mk-wh">
          <span className="mk-av sm" />
          <em>Support · online</em>
        </div>
        <div className="mk-msg out sm">Hi! How can I help?</div>
        <div className="mk-msg in sm">Where is my order?</div>
        <div className="mk-msg out sm">Shipped today, arriving Friday.</div>
      </div>
    </div>
  ),
  catalog: (
    <div className="mk-catalog">
      <div className="mk-filters">
        <span className="mk-tag ok">Sofas</span>
        <span className="mk-tag">Chairs</span>
        <span className="mk-tag">Fabric</span>
      </div>
      <div className="mk-grid3 prod">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="mk-prod">
            <span className={`sw s${i % 3}`} />
            <b />
          </div>
        ))}
      </div>
    </div>
  ),
  report: (
    <div className="mk-report">
      <div className="mk-rh">
        <em>Daily report · Tower B</em>
        <span className="mk-tag ok">Sealed</span>
      </div>
      <div className="mk-kpis">
        <div>
          <strong>68%</strong>
          <span>Complete</span>
        </div>
        <div>
          <strong>12</strong>
          <span>Updates</span>
        </div>
        <div>
          <strong>2</strong>
          <span>Blockers</span>
        </div>
      </div>
      <div className="mk-rows">
        {["Slab casting · L7", "Plaster · L4", "Plumbing · L3", "Tiling · L2"].map((r, i) => (
          <div key={r} className="mk-row">
            <span className="mk-thumb" />
            <em>{r}</em>
            <span className={`mk-st st${i}`} />
          </div>
        ))}
      </div>
    </div>
  ),
  code: (
    <div className="mk-code">
      <aside className="mk-files">
        {["agent.ts", "tools/", "queue.ts", "schema.sql", "README.md"].map((f, i) => (
          <em key={f} className={i === 0 ? "on" : ""}>
            {f}
          </em>
        ))}
      </aside>
      <pre className="mk-src">
        <span><i>01</i><s className="k">export const</s> agent = <s className="f">createAgent</s>({"{"}</span>
        <span><i>02</i>  model: <s className="s">&quot;gemini-2.5-flash&quot;</s>,</span>
        <span><i>03</i>  tools: [quoteRate, createHold],</span>
        <span><i>04</i>  trace: <s className="k">true</s>,</span>
        <span><i>05</i>{"});"}</span>
        <span><i>06</i></span>
        <span><i>07</i><s className="c">{"// queue follow-ups for quiet guests"}</s></span>
        <span><i>08</i><s className="k">await</s> queue.<s className="f">add</s>(<s className="s">&quot;follow-up&quot;</s>, job)</span>
      </pre>
    </div>
  ),
  audit: (
    <div className="mk-audit">
      <div className="mk-ring" style={{ ["--p" as string]: "72%" }}>
        <strong>72</strong>
        <span>Score</span>
      </div>
      <div className="mk-bars">
        {[
          ["SEO", 80],
          ["Speed", 64],
          ["Reviews", 88],
          ["Social", 52],
        ].map(([k, v]) => (
          <div key={k as string}>
            <em>{k}</em>
            <b style={{ width: `${v}%` }} />
          </div>
        ))}
      </div>
    </div>
  ),
  configurator: (
    <div className="mk-config">
      <div className="mk-sofa">
        <span className="mk-sofa-back" />
        <span className="mk-sofa-seat" />
      </div>
      <div className="mk-opts">
        <em>Fabric</em>
        <div className="mk-sw-row">
          <span className="sw s0 on" />
          <span className="sw s1" />
          <span className="sw s2" />
        </div>
        <em>Size</em>
        <div className="mk-chip-row">
          <span className="mk-tag ok">3-seat</span>
          <span className="mk-tag">2-seat</span>
        </div>
        <span className="mk-btn" />
      </div>
    </div>
  ),
  billing: (
    <div className="mk-billing">
      {[
        ["Starter", "$29"],
        ["Growth", "$79"],
        ["Scale", "$199"],
      ].map(([n, p], i) => (
        <div key={n} className={`mk-plan ${i === 1 ? "on" : ""}`}>
          <em>{n}</em>
          <strong>{p}</strong>
          <Lines n={3} w={[80, 60, 70]} />
          <span className="mk-btn" />
        </div>
      ))}
    </div>
  ),
};
