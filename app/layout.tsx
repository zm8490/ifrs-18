import type { Metadata, Viewport } from "next";
import SiteHeader from "./components/SiteHeader";
import "./globals.css";

// Title and description shown in the browser tab and search results.
export const metadata: Metadata = {
  title: "IFRS 18 transition helper (practice site)",
  description:
    "A practice site to help a Pakistani finance team move from IAS 1 to IFRS 18: key facts, what changes, your dates and a checklist.",
};

// Makes the site scale properly on phones.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// This layout wraps every page: header at the top, footer at the bottom.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>
          <div className="container">{children}</div>
        </main>
        <footer className="site-footer">
          <div className="container">
            This is a practice site, not professional advice. Check the IFRS Foundation&apos;s
            own pages and your adviser before relying on anything here.
          </div>
        </footer>
      </body>
    </html>
  );
}
