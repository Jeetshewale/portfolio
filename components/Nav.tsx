/* eslint-disable @next/next/no-html-link-for-pages -- plain <a> on purpose: Next's <Link> ignores a second click on the same #section */
import Link from "next/link";
import { profile } from "@/lib/content";
import { Container } from "./ui";

const links = [
  { href: "/#about", label: "About me" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <Container className="flex h-18 items-center justify-between gap-6">
        <Link href="/#top" className="flex items-center gap-2.5 text-lg font-bold text-ink">
          <span className="grid size-9 place-items-center rounded-md bg-accent text-sm text-paper" aria-hidden="true">
            {profile.initials}
          </span>
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-[15px] font-medium text-body hover:text-accent">
              {l.label}
            </Link>
          ))}
          <a
            href="/#contact"
            className="inline-flex h-10 items-center rounded-md bg-accent px-5 text-[15px] font-semibold text-paper hover:bg-accent-dark"
          >
            Contact me
          </a>
        </nav>

        {/* Small screens: a menu that needs no JavaScript */}
        <details className="relative md:hidden">
          <summary className="grid size-10 cursor-pointer place-items-center rounded-md border border-line bg-card" aria-label="Open menu">
            <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </summary>
          <div className="absolute right-0 mt-2 flex w-56 flex-col rounded-lg border border-line bg-card p-2 shadow-card">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-md px-3 py-2.5 font-medium text-body hover:bg-paper">
                {l.label}
              </Link>
            ))}
            <a href="/#contact" className="mt-1 rounded-md bg-accent px-3 py-2.5 font-semibold text-paper">
              Contact me
            </a>
          </div>
        </details>
      </Container>
    </header>
  );
}
