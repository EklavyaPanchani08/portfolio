import { ImageResponse } from "next/og";
import { ShareCard, ogFonts } from "@/lib/og/render";

export const alt = "Eklavya Panchani · Senior Full-Stack Engineer · AI Agents & SaaS";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    await ShareCard({
      eyebrow: "Senior Full-Stack Engineer",
      title: ["AI agents &", "SaaS, idea to", "production."],
      sub: "Next.js, Node and TypeScript. Founding engineer of an AI platform for hotels.",
    }),
    { ...size, fonts: await ogFonts() }
  );
}
