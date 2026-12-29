# Vishwajeet Shewale · Portfolio

**My personal site: AI and data analytics projects, skills and experience, presented one full screen at a time.**

🌐 **Live:** https://portfolio-blue-phi-27.vercel.app

![Portfolio home page](docs/screenshot.png)

## Highlights
- **One page per scroll.** On laptops and desktops, each wheel or trackpad scroll glides to the next section, and every section is sized to fill exactly one screen. Long sections scroll normally until their end.
- **Typing code window.** The hero types out a small Python "about me" class, then "runs" it.
- **Animated journey.** In About me, a timeline draws itself and reveals each step in turn.
- **Illustrated project cards.** Every project has its own drawn cover with the logos of its main tools, plus a case-study page.
- **Small touches:** cards lift with an accent line on hover, sections fade in as they appear, and a pulsing "latest deployment" link.
- **Accessible by default:** with "reduce motion" switched on, animations are skipped; screen readers get the full code text; keyboard focus shows the same hover styles.
- **Fully static.** `next build` exports plain HTML, CSS and JavaScript, so the site is fast and cheap to host.

## Tech stack
Next.js (App Router, static export) · TypeScript · Tailwind CSS · Public Sans · Simple Icons · Vercel

## Project structure
```
app/
  page.tsx                  home page: every section, in order
  projects/[slug]/page.tsx  one case-study page per project
  globals.css               colours, fonts, hover and scroll effects
components/
  HeroVisuals.tsx           the typing code window
  AboutVisuals.tsx          the animated journey timeline
  ProjectArt.tsx            the illustrated project covers
  ScrollEffects.tsx         one-section-per-scroll and fade-in animations
  Nav.tsx, Blocks.tsx, ui.tsx, Visuals.tsx
lib/
  content.ts                all the text on the site
public/
  resume.pdf                the "Download resume" file
```

## Updating the content
Everything the site says lives in **`lib/content.ts`**: profile, projects, skills, experience, education, certifications and testimonials.

- **A new project:** add an entry to `projects`. To use a screenshot instead of the drawn cover, put the image in `public/projects/` and set `image: "/projects/<name>.png"`.
- **Latest deployment link:** change `liveDemo` in `profile`.
- **Resume:** replace `public/resume.pdf`.
- **Testimonials:** add real quotes only. The section stays hidden while the list is empty.

## Run it locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static site in out/
```

## Deployment
The repository is connected to Vercel: every push to `main` builds and publishes the site automatically.

## Contact
[LinkedIn](https://www.linkedin.com/in/jeetshewale) · [GitHub](https://github.com/Jeetshewale) · jeetshewale7@gmail.com
