import * as icons from "simple-icons";
import type { Project } from "@/lib/content";
import { profile } from "@/lib/content";
import { ProjectArt, hasArt } from "./ProjectArt";

/** Your photo, or a tidy placeholder until public/me.jpg is added. */
export function Portrait({ className = "" }: { className?: string }) {
  if (profile.photo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={profile.photo} alt={`Photo of ${profile.name}`} className={`h-full w-full rounded-lg object-cover ${className}`} />;
  }
  return (
    <div
      className={`relative grid h-full w-full place-items-center overflow-hidden rounded-lg bg-mint ${className}`}
      role="img"
      aria-label={`${profile.name}, photo coming soon`}
    >
      <DotGrid />
      <span className="relative text-7xl font-bold tracking-tight text-accent sm:text-8xl">{profile.initials}</span>
    </div>
  );
}

function DotGrid() {
  return (
    <svg className="absolute inset-0 h-full w-full text-accent/15" aria-hidden="true">
      <defs>
        <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.6" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dots)" />
    </svg>
  );
}

const coverIcon: Record<Project["category"], string> = {
  "Generative AI": "M12 3l1.8 4.9L19 9.7l-4.6 2.6L12 17l-2.4-4.7L5 9.7l5.2-1.8L12 3z",
  "Multi-Agent AI": "M6 7a2 2 0 104 0 2 2 0 10-4 0M14 7a2 2 0 104 0 2 2 0 10-4 0M10 16a2 2 0 104 0 2 2 0 10-4 0M8 9l3 5M16 9l-3 5M10 7h4",
  "AI Automation": "M4 12h4l2-5 4 10 2-5h4",
  "Data Analytics": "M5 19V11M10 19V6M15 19v-5M20 19V8",
  "Machine Learning": "M4 17l5-5 4 3 7-8",
};

/** A generated cover for a project card, or its screenshot if one is set. */
export function ProjectCover({ project, short = false }: { project: Project; short?: boolean }) {
  const ratio = short ? "aspect-[2/1] lg:aspect-auto lg:h-[clamp(5rem,16svh,9.5rem)]" : "aspect-[21/8]";
  if (project.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={project.image} alt={`Screenshot of ${project.title}`} className={`${ratio} w-full object-cover`} />;
  }
  if (hasArt(project.slug)) {
    return (
      <div className={`${ratio} w-full`}>
        <ProjectArt slug={project.slug} title={project.title} />
      </div>
    );
  }
  return (
    <div className={`relative grid ${ratio} w-full place-items-center overflow-hidden bg-mint-soft`}>
      <DotGrid />
      <div className="relative flex flex-col items-center gap-3">
        <span className={`grid place-items-center rounded-xl bg-card shadow-card ${short ? "size-12" : "size-16"}`}>
          <svg viewBox="0 0 24 24" fill="none" className={`text-accent ${short ? "size-6" : "size-8"}`} aria-hidden="true">
            <path d={coverIcon[project.category]} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        {!short && <span className="text-2xl font-bold tracking-tight text-ink">{project.title}</span>}
      </div>
    </div>
  );
}

type IconLike = { title: string; path: string };
const toolIcons: IconLike[] = [
  icons.siPython,
  icons.siPostgresql,
  icons.siFastapi,
  icons.siNextdotjs,
  icons.siCrewai,
  icons.siN8n,
  icons.siGooglegemini,
  icons.siPandas,
  icons.siScikitlearn,
  icons.siTensorflow,
  icons.siReact,
  icons.siDocker,
  icons.siSupabase,
  icons.siMysql,
  icons.siGithubactions,
];
// Brands without an icon in the set are shown as words.
const toolWords = ["Power BI", "Tableau", "RAG", "LLM Evals"];

/** The tools strip: one row that scrolls slowly, shown twice so the loop is seamless. */
export function ToolStrip() {
  const row = (
    <ul className="flex shrink-0 items-center gap-12 pr-12" aria-hidden="false">
      {toolIcons.map((icon) => (
        <li key={icon.title} className="flex items-center gap-2.5 text-muted">
          <svg viewBox="0 0 24 24" className="size-7 fill-current" aria-hidden="true">
            <path d={icon.path} />
          </svg>
          <span className="text-base font-semibold whitespace-nowrap">{icon.title}</span>
        </li>
      ))}
      {toolWords.map((w) => (
        <li key={w} className="text-base font-semibold whitespace-nowrap text-muted">
          {w}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee">
        {row}
        <div aria-hidden="true">{row}</div>
      </div>
    </div>
  );
}
