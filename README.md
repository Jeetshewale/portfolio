# Vishwajeet Shewale · Portfolio

My personal site: AI and data analytics projects, skills and experience.

Built with **Next.js**, **TypeScript** and **Tailwind CSS**, exported as a static site and hosted on **Vercel**.

## Edit the content
Everything the site says lives in [`lib/content.ts`](lib/content.ts): profile, projects, skills, experience, education, certifications and testimonials.

- **Photo:** add `public/me.jpg`, then set `photo: "/me.jpg"` in `lib/content.ts`.
- **Resume:** add your latest resume as `public/resume.pdf`.
- **Project screenshots:** add images to `public/projects/` and set `image: "/projects/<name>.png"` on the project.
- **Testimonials:** add real quotes only; the section stays hidden while the list is empty.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```
