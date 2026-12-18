"use client"; // needed so the header can see which page is open and underline it

import Link from "next/link";
import { usePathname } from "next/navigation";

// The four pages shown in the header. To rename a link, change "label".
const PAGES = [
  { href: "/", label: "Home" },
  { href: "/changes", label: "What changes" },
  { href: "/dates", label: "Your dates" },
  { href: "/checklist", label: "Checklist" },
];

export default function SiteHeader() {
  const currentPath = usePathname();

  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="site-title">
          IAS 1 → IFRS 18 transition helper
        </Link>
        <nav className="nav" aria-label="Main">
          {PAGES.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className={currentPath === page.href ? "active" : undefined}
              aria-current={currentPath === page.href ? "page" : undefined}
            >
              {page.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
