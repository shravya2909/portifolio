"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/#about", id: "about", label: "About" },
  { href: "/#experience", id: "experience", label: "Experience" },
  { href: "/#work", id: "work", label: "Work" },
  { href: "/#skills", id: "skills", label: "Skills" },
  { href: "/#education", id: "education", label: "Education" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!isHome) return;

    function onScroll() {
      const vh = window.innerHeight;
      let current: string | null = null;
      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.id);
        if (!section) continue;
        if (section.getBoundingClientRect().top <= vh * 0.35) current = link.id;
      }
      setActive(current);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  return (
    <nav
      className="sticky top-0 z-50 flex items-center justify-between border-b border-[var(--line)] bg-[rgba(20,15,13,0.85)] px-[var(--gutter)] py-[1.1rem] backdrop-blur-sm"
      aria-label="Primary"
    >
      <Link href="/" className="font-serif text-[1.05rem] font-medium tracking-tight">
        Shravya Gadupuri
      </Link>

      <button
        className="z-50 flex h-8 w-8 flex-col items-center justify-center gap-[5px] md:hidden"
        aria-expanded={isOpen}
        aria-controls="nav-links"
        aria-label="Toggle menu"
        onClick={() => setIsOpen((v) => !v)}
      >
        <span
          className={`block h-[1.5px] w-5 bg-cream transition-transform ${isOpen ? "translate-y-[6.5px] rotate-45" : ""}`}
        />
        <span className={`block h-[1.5px] w-5 bg-cream transition-opacity ${isOpen ? "opacity-0" : ""}`} />
        <span
          className={`block h-[1.5px] w-5 bg-cream transition-transform ${isOpen ? "-translate-y-[6.5px] -rotate-45" : ""}`}
        />
      </button>

      <div
        id="nav-links"
        className={`${
          isOpen ? "flex" : "hidden"
        } absolute left-0 top-full w-full flex-col gap-0 bg-charcoal-deep px-[var(--gutter)] py-4 md:static md:flex md:w-auto md:flex-row md:items-center md:gap-7 md:bg-transparent md:p-0`}
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.id}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className={`py-2.5 text-sm transition-colors hover:text-cream md:py-0 ${
              active === link.id ? "text-cream" : "text-cream-dim"
            }`}
          >
            {link.label}
          </Link>
        ))}
        <a
          href="/Shravya%20CV.pdf"
          download
          onClick={() => setIsOpen(false)}
          className="mt-2 inline-block w-fit rounded-full border border-[var(--line-strong)] px-4 py-1.5 text-sm md:ml-2 md:mt-0"
        >
          Résumé
        </a>
      </div>
    </nav>
  );
}
