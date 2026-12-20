import type { Metadata, Viewport } from "next";
import { Archivo, Familjen_Grotesk, IBM_Plex_Mono } from "next/font/google";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import { Footer } from "@/components/Sections";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" });
const familjen = Familjen_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const title = "Eklavya Panchani · Senior Full-Stack Engineer";
const description =
  "Senior full-stack engineer building AI agents and SaaS products from idea to production. Next.js, Node, TypeScript, system design. Available for freelance and full-time roles.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s · Eklavya Panchani" },
  description,
  openGraph: { title, description, type: "website", siteName: "Eklavya Panchani", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f3ee" },
    { media: "(prefers-color-scheme: dark)", color: "#0d100d" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Runs before paint: theme, JS and motion flags, so nothing flashes.
const boot = `(function(){var d=document.documentElement;d.classList.add('hp-js');try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t}catch(e){d.dataset.theme='light'}if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('hp-motion')}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${familjen.variable} ${plex.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <div className="hp-ambient" aria-hidden>
          <div className="amb-light">
            <span className="blob b1" />
            <span className="blob b2" />
            <span className="blob b3" />
            <span className="blob b4" />
            <span className="blob b5" />
          </div>
          <div className="amb-grid" />
          <div className="amb-grain" />
        </div>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
