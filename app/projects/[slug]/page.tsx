import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Blocks";
import { Nav } from "@/components/Nav";
import { ProjectCover } from "@/components/Visuals";
import { Button, Container, Eyebrow, Tag } from "@/components/ui";
import { profile, projects } from "@/lib/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project ? `${project.title} | ${profile.name}` : profile.name, description: project?.summary };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <Nav />
      <main className="py-14 sm:py-20">
        <Container className="max-w-4xl">
          <Link href="/#projects" className="text-[15px] font-semibold text-muted hover:text-accent">
            ← All projects
          </Link>
          <Eyebrow>
            <span className="mt-8 block">{project.category}</span>
          </Eyebrow>
          <h1 className="mt-3 text-5xl leading-[1.05] font-bold tracking-tight text-ink sm:text-6xl">{project.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-muted">{project.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {project.live && <Button href={project.live}>Open the live demo ↗</Button>}
            <Button href={project.github} variant={project.live ? "secondary" : "primary"}>
              View the code ↗
            </Button>
          </div>

          <div className="mt-12 overflow-hidden rounded-lg border border-line shadow-card">
            <ProjectCover project={project} />
          </div>

          <section className="mt-14">
            <h2 className="text-3xl font-bold tracking-tight text-ink">Overview</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{project.overview}</p>
          </section>

          <section className="mt-12">
            <h2 className="text-3xl font-bold tracking-tight text-ink">What I built</h2>
            <ul className="mt-5 space-y-3">
              {project.built.map((b) => (
                <li key={b} className="flex gap-3 text-lg leading-relaxed text-body">
                  <span className="mt-3 size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </section>

          {project.results && (
            <section className="mt-12 rounded-lg bg-mint-soft p-8">
              <h2 className="text-3xl font-bold tracking-tight text-ink">Results</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-3">
                {project.results.map((r) => (
                  <li key={r} className="rounded-md bg-card p-5 font-semibold leading-snug text-ink shadow-card">
                    {r}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-16 flex items-center justify-between border-t border-line pt-8">
            <Link href="/#projects" className="font-semibold text-muted hover:text-accent">
              ← All projects
            </Link>
            <Link href={`/projects/${next.slug}/`} className="font-semibold text-ink hover:text-accent">
              Next: {next.title} →
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
