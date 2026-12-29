import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Small accent label above a section title, like "[ PROJECTS ]". */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">{children}</p>;
}

export function SectionTitle({ eyebrow, title, lead }: { eyebrow: string; title: ReactNode; lead?: string }) {
  return (
    <div className="max-w-3xl" data-reveal="">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-4xl leading-[1.05] font-bold tracking-tight text-ink sm:text-5xl lg:text-[clamp(2.25rem,6.5svh,3.5rem)]">{title}</h2>
      {lead && <p className="mt-4 text-lg leading-relaxed text-muted">{lead}</p>}
    </div>
  );
}

type ButtonProps = { href: string; variant?: "primary" | "secondary"; external?: boolean; children: ReactNode } & Omit<
  ComponentProps<"a">,
  "href"
>;

export function Button({ href, variant = "primary", external, children, className = "", ...rest }: ButtonProps) {
  const style =
    variant === "primary"
      ? "bg-accent text-paper hover:bg-accent-dark"
      : "border border-line bg-card text-ink hover:border-ink";
  const classes = `inline-flex h-12 items-center justify-center gap-2 rounded-md px-6 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${style} ${className}`;
  if (external || href.startsWith("http") || href.startsWith("mailto:") || href.endsWith(".pdf")) {
    return (
      <a href={href} className={classes} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-mint-soft px-3 py-1 text-sm font-medium text-ink">{children}</span>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`size-4 ${className}`}>
      <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** One full-screen "page" on large screens: exactly the screen height below the nav, content centred. */
export const PAGE =
  "py-16 lg:flex lg:min-h-[calc(100svh-4.5rem)] lg:items-center lg:py-[clamp(1.5rem,5svh,3.5rem)]";
