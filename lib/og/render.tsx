import { readFile } from "node:fs/promises";
import { join } from "node:path";

const dir = join(process.cwd(), "lib/og");

export async function ogFonts() {
  const [display, body, mono] = await Promise.all([
    readFile(join(dir, "archivo-cond-800.ttf")),
    readFile(join(dir, "familjen-500.ttf")),
    readFile(join(dir, "plexmono-500.ttf")),
  ]);
  return [
    { name: "Display", data: display, weight: 800 as const, style: "normal" as const },
    { name: "Body", data: body, weight: 500 as const, style: "normal" as const },
    { name: "Mono", data: mono, weight: 500 as const, style: "normal" as const },
  ];
}

export async function ogPortrait() {
  const buf = await readFile(join(dir, "portrait.png"));
  return `data:image/png;base64,${buf.toString("base64")}`;
}

export const Mark = ({ size = 64, color = "#15803d" }: { size?: number; color?: string }) => (
  <svg viewBox="0 0 44 36" width={size} height={(size * 36) / 44} fill="none">
    <path
      d="M7.5 21.5c6.2.6 15.6-1.4 17.6-7.2 1.4-4.2-1.6-7.6-6-6.9-6.2 1-11.4 8.4-11 15 .4 6.4 6.2 9.4 12.6 7.4 3.6-1.1 6.4-3.4 8.6-6"
      stroke={color}
      strokeWidth="4.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="36.6" cy="28.4" r="3.4" fill={color} />
  </svg>
);

/** Shared 1200x630 share card. */
export async function ShareCard({ eyebrow, title, sub }: { eyebrow: string; title: string[]; sub: string }) {
  const photo = await ogPortrait();
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "radial-gradient(120% 120% at 100% 0%, #b8e2bd 0%, #e6efe0 38%, #f4f3ee 70%)",
        fontFamily: "Body",
        color: "#141714",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 60px 72px", width: 820 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Mark size={56} />
          <div style={{ fontFamily: "Display", fontSize: 34, letterSpacing: 1, textTransform: "uppercase" }}>Eklavya Panchani</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: "Mono", fontSize: 22, letterSpacing: 2, textTransform: "uppercase", color: "#3d423b" }}>
            <div style={{ width: 12, height: 12, background: "#15803d" }} />
            {eyebrow}
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 18, fontFamily: "Display", fontSize: 104, lineHeight: 0.88, textTransform: "uppercase" }}>
            {title.map((t, i) => (
              <div key={i} style={{ color: i === title.length - 1 ? "#15803d" : "#141714" }}>
                {t}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 26, fontSize: 28, color: "#3d423b", maxWidth: 640, lineHeight: 1.3 }}>{sub}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, color: "#141714" }}>
          <div style={{ width: 12, height: 12, borderRadius: 12, background: "#22c55e", boxShadow: "0 0 0 6px rgba(34,197,94,.22)" }} />
          Available for freelance and full-time roles
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo} alt="" height={560} style={{ position: "absolute", right: 24, bottom: 0, height: 560 }} />
    </div>
  );
}
