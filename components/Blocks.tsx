import Link from "next/link";
import { siInstagram } from "simple-icons";
import type { Project } from "@/lib/content";
import { profile } from "@/lib/content";
import { ProjectCover } from "./Visuals";
import { Arrow, Container } from "./ui";

export function ProjectCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  return (
    <article data-reveal={String(delay)} className="card-hover group flex flex-col overflow-hidden rounded-lg border border-line bg-card shadow-card">
      <Link href={`/projects/${project.slug}/`} aria-label={`${project.title}: read the case study`}>
        <ProjectCover project={project} short />
      </Link>
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <p className="text-sm font-semibold tracking-wide text-accent uppercase">{project.category}</p>
        <h3 className="text-xl font-bold tracking-tight text-ink">
          <Link href={`/projects/${project.slug}/`} className="hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="text-[15px] leading-relaxed text-muted">{project.summary}</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.map((t) => (
            <span key={t} className="rounded-full bg-mint-soft px-2.5 py-0.5 text-[13px] font-medium text-ink">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 text-sm font-semibold">
          <Link href={`/projects/${project.slug}/`} className="inline-flex items-center gap-1.5 text-accent hover:gap-2.5 hover:transition-all">
            Case study <Arrow />
          </Link>
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="text-ink hover:text-accent">
              Live demo ↗
            </a>
          )}
          <a href={project.github} target="_blank" rel="noreferrer" className="text-ink hover:text-accent">
            Code ↗
          </a>
        </div>
      </div>
    </article>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-card">
      <Container className="flex justify-center py-8 text-[15px] text-muted sm:justify-end">
        <div className="flex items-center gap-6 font-medium">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-accent">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-accent">
            Email
          </a>
          <a
            href={profile.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="grid size-9 place-items-center rounded-md border border-line hover:border-accent hover:text-accent"
          >
            <svg viewBox="0 0 24 24" className="size-[18px] fill-current" aria-hidden="true">
              <path d={siInstagram.path} />
            </svg>
          </a>
        </div>
      </Container>
    </footer>
  );
}
