import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { updatedAt } from "@/lib/handbook";
import "./globals.css";

const geist = localFont({
  src: [
    { path: "./fonts/Geist-Light.ttf", weight: "300" },
    { path: "./fonts/Geist-Regular.ttf", weight: "400" },
    { path: "./fonts/Geist-Medium.ttf", weight: "500" },
    { path: "./fonts/Geist-SemiBold.ttf", weight: "600" },
    { path: "./fonts/Geist-Bold.ttf", weight: "700" },
  ],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Zend marketing handbook", template: "%s · Zend marketing handbook" },
  description: "How Zend tells its story: vision, positioning, product truth, voice, visuals and copy. Team only.",
  // Internal: never indexed. Following links is allowed so assistants reading the handbook for
  // a team member can move from /llms.txt to the chapters (see public/robots.txt).
  robots: { index: false, follow: true, nocache: true },
};

export const viewport: Viewport = { themeColor: "#F2F1ED", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const updated = updatedAt().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Header />
        {children}
        <footer className="footer">
          <div className="shell footer-row">
            <p className="footer-brand">
              Zend <span className="v-muted">· marketing handbook · team only</span>
            </p>
            <p className="footer-meta">
              Updated {updated}. Source: <code>docs/marketing/</code>
            </p>
            <nav className="footer-nav" aria-label="Footer">
              <a href="https://usezend.app">usezend.app</a>
              <a href="https://usezend.app/zendid">ZendID</a>
              <a href="https://usezend.app/ziro">Ziro</a>
              <a href="https://developers.usezend.app">Developers</a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
