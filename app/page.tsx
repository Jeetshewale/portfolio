import {
  certifications,
  education,
  experience,
  focusAreas,
  principles,
  profile,
  projects,
  skillGroups,
  testimonials,
} from "@/lib/content";
import { JourneyTimeline } from "@/components/AboutVisuals";
import { Footer, ProjectCard } from "@/components/Blocks";
import { ScrollEffects } from "@/components/ScrollEffects";
import { Nav } from "@/components/Nav";
import { CodeWindowVisual } from "@/components/HeroVisuals";
import { ToolStrip } from "@/components/Visuals";
import { Arrow, Button, Container, Eyebrow, PAGE, SectionTitle } from "@/components/ui";

const aiProjects = projects.filter((p) => ["Generative AI", "Multi-Agent AI", "AI Automation"].includes(p.category));
const dataProjects = projects.filter((p) => ["Data Analytics", "Machine Learning"].includes(p.category));

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero and tools strip together fill one screen below the nav */}
        <div id="top" data-snap className="flex flex-col lg:min-h-[calc(100svh-4.5rem)]">
          <section className="flex flex-1 items-center py-12 lg:py-[clamp(1rem,3svh,2rem)]">
            <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] [&>*]:min-w-0">
              <div data-reveal="">
                <h1 className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">
                  {profile.name} · {profile.role} · {profile.location}
                </h1>
                <p className="mt-4 text-5xl leading-[1.02] font-bold tracking-tight text-ink sm:text-6xl lg:text-[clamp(2.75rem,7.2svh,3.75rem)]">
                  {profile.headline}
                </p>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{profile.intro}</p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Button href="#projects">
                    See my projects <Arrow />
                  </Button>
                  <Button href={profile.resume} variant="secondary">
                    Download resume
                  </Button>
                </div>
                <div className="mt-6">
                  <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Latest deployment</p>
                  <a
                    href={profile.liveDemo.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-[15px] font-semibold text-ink hover:text-accent"
                  >
                    <span className="relative flex size-2.5" aria-hidden="true">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                      <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                    </span>
                    {profile.liveDemo.label} ↗
                  </a>
                </div>
              </div>
              <div className="mx-auto w-full max-w-lg lg:max-w-none" data-reveal="150">
                <CodeWindowVisual />
              </div>
            </Container>
          </section>

          {/* Tools strip */}
          <section aria-label="Tools I work with" className="border-y border-line bg-card py-6">
            <p className="mb-4 text-center text-sm font-semibold tracking-[0.14em] text-muted uppercase">Tools I build with</p>
            <ToolStrip />
          </section>
        </div>

        {/* About */}
        <section data-snap id="about" className={`bg-card ${PAGE}`}>
          <Container className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="mx-auto w-full max-w-sm lg:max-w-md" data-reveal="">
              <JourneyTimeline />
            </div>
            <div>
              <SectionTitle eyebrow="About me" title={`Hi, I'm ${profile.shortName}.`} />
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted">
                <p>
                  I studied Computer Science with a specialisation in Business Analytics at VIT Chennai. That mix shapes how I work:
                  I care about what the numbers mean for a business, and about building software that holds up.
                </p>
                <p>
                  At NxtWave I taught 30+ learners how to build with LLMs and AI agents. Explaining things simply made me a better
                  engineer, and it&apos;s why my projects come with tests, evals and clear READMEs.
                </p>
                <p>I&apos;m looking for an entry-level role in AI, data analytics or GenAI engineering.</p>
              </div>
            </div>
          </Container>
        </section>

        {/* What I work on */}
        <section data-snap className={PAGE}>
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <SectionTitle
              eyebrow="What I work on"
              title="Three problems I like solving"
              lead="Most of my work sits where AI meets data: getting trustworthy answers out of documents, agents and numbers."
            />
            <div className="flex flex-col gap-4">
              {focusAreas.map((f, i) => (
                <details key={f.title} open={i === 0} data-reveal={String(i * 120)} className="card-hover group rounded-lg border border-line bg-card p-6 shadow-card">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-xl font-bold text-ink">
                    <span>
                      <span className="mr-3 text-accent">0{i + 1}</span>
                      {f.title}
                    </span>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-mint-soft text-accent transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 text-lg leading-relaxed text-muted">{f.body}</p>
                </details>
              ))}
            </div>
          </Container>
        </section>

        {/* Skills */}
        <section data-snap id="skills" className={`bg-card ${PAGE}`}>
          <Container>
            <SectionTitle
              eyebrow="Skills"
              title="What I bring to a team"
              lead="Three areas I use together: language models, data analysis, and the engineering that keeps them running."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {skillGroups.map((g, i) => (
                <article key={g.title} data-reveal={String(i * 120)} className="card-hover flex flex-col overflow-hidden rounded-lg border border-line bg-paper shadow-card">
                  <div className={`h-3 ${["bg-accent", "bg-mint", "bg-ink"][i]}`} aria-hidden="true" />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-2xl font-bold tracking-tight text-ink">{g.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{g.blurb}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {g.items.map((s) => (
                        <li key={s} className="rounded-md border border-line bg-card px-3 py-1.5 text-sm font-medium text-ink">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* How I work */}
        <section data-snap className={PAGE}>
          <Container>
            <SectionTitle eyebrow="How I work" title="Four habits behind every project" />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {principles.map((p, i) => (
                <div key={p.title} data-reveal={String(i * 100)} className="card-hover rounded-lg border border-line bg-card p-6 shadow-card">
                  <span className="grid size-11 place-items-center rounded-full bg-mint text-accent" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none" className="size-5">
                      <path d="M4.5 10.5l3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-ink">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Projects, page 1: AI applications */}
        <section data-snap id="projects" className={`bg-card ${PAGE}`}>
          <Container>
            <SectionTitle eyebrow="Projects · AI applications" title="Things I've built" />
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {aiProjects.map((p, i) => (
                <ProjectCard key={p.slug} project={p} delay={i * 100} />
              ))}
            </div>
          </Container>
        </section>

        {/* Projects, page 2: data analytics and machine learning */}
        <section data-snap className={PAGE}>
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionTitle eyebrow="Projects · Data & ML" title="Data & machine learning" />
              <div data-reveal="200">
                <Button href={profile.github} variant="secondary">
                  See everything on GitHub ↗
                </Button>
              </div>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {dataProjects.map((p, i) => (
                <ProjectCard key={p.slug} project={p} delay={i * 100} />
              ))}
            </div>
          </Container>
        </section>

        {/* Experience */}
        <section data-snap id="experience" className={`bg-card ${PAGE}`}>
          <Container>
            <SectionTitle eyebrow="Experience" title="Where I've worked" />
            <ol className="mt-10 grid gap-5 lg:grid-cols-3">
              {experience.map((e, i) => (
                <li key={e.role + e.org} data-reveal={String(i * 120)} className="card-hover rounded-lg border border-line bg-card p-6 shadow-card">
                  <p className="text-sm font-semibold text-accent">{e.period}</p>
                  <h3 className="mt-2 text-xl font-bold text-ink">{e.role}</h3>
                  <p className="font-medium text-body">{e.org}</p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-muted">
                    {e.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Education and certifications */}
        <section data-snap className={PAGE}>
          <Container className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionTitle eyebrow="Education" title="Where I studied" />
              <ul className="mt-8 space-y-4">
                {education.map((ed, i) => (
                  <li key={ed.school} data-reveal={String(i * 100)} className="card-hover rounded-lg border border-line bg-paper p-5">
                    <p className="text-sm font-semibold text-accent">{ed.period}</p>
                    <p className="mt-1 text-lg font-bold text-ink">{ed.school}</p>
                    <p className="text-muted">{ed.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:pt-24">
              <Eyebrow>Certifications</Eyebrow>
              <ul className="mt-5 space-y-4">
                {certifications.map((c, i) => (
                  <li key={c} data-reveal={String(150 + i * 100)} className="card-hover flex gap-3 rounded-lg border border-line bg-paper p-5 text-body">
                    <span className="mt-2 size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        {/* Testimonials: only shown once real quotes are added in lib/content.ts */}
        {testimonials.length > 0 && (
          <section data-snap className={PAGE}>
            <Container>
              <SectionTitle eyebrow="Kind words" title="What people say" />
              <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {testimonials.map((t) => (
                  <figure key={t.name} className="card-hover flex flex-col rounded-lg border border-line bg-card p-7 shadow-card">
                    <blockquote className="flex-1 text-lg leading-relaxed text-body">“{t.quote}”</blockquote>
                    <figcaption className="mt-6">
                      <p className="font-bold text-ink">{t.name}</p>
                      <p className="text-sm text-muted">{t.role}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </Container>
          </section>
        )}

        {/* Contact and footer share the last screen */}
        <div id="contact" data-snap className="flex flex-col lg:min-h-[calc(100svh-4.5rem)]">
          <section className="flex flex-1 items-center py-16 lg:py-8">
            <Container>
              <div data-reveal="" className="relative overflow-hidden rounded-xl bg-accent px-8 py-16 text-center sm:px-16">
                <h2 className="mx-auto max-w-3xl text-4xl leading-tight font-bold tracking-tight text-paper sm:text-5xl">
                  Let&apos;s build something useful with AI and data.
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-lg text-paper/85">
                  I&apos;m open to entry-level roles and always happy to talk about RAG, agents or dashboards.
                </p>
                <div className="mt-9 flex flex-wrap justify-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex h-12 items-center rounded-md bg-paper px-6 font-semibold text-accent hover:bg-mint"
                  >
                    Email me
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 items-center rounded-md border border-paper/40 px-6 font-semibold text-paper hover:bg-paper/10"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </Container>
          </section>
          <Footer />
        </div>
      </main>
      <ScrollEffects />
    </>
  );
}
