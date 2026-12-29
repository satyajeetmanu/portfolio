# Satyajeet Gaurav | Portfolio

Run `npm ci` to install dependencies and `npm run dev` to start Vite.

- `src/App.tsx` contains the shared header and footer.
- `src/pages/Home.tsx` contains the landing page.
- `src/components/` contains reusable sections and tag lists.
- `src/data/portfolio.ts` holds the profile, section headings, projects, experience, skills, achievements, links, and labels. Vite also uses it for page metadata.

Run `npm run build` to type-check the app and generate static files in `dist/`.
Use `npm run preview` to serve that build locally.

For Vercel, use the Vite preset with the repository root as the project root,
`npm run build` as the build command and `dist` as the output directory.
The original portrait is archived in `assets/`. Replace the optimized WebP photo and downloadable PDF in `public/`. Update the paths in `src/data/portfolio.ts` if the filenames change.

## Project showcase

Add entries to the typed `projects` array in `src/data/portfolio.ts` in display order.
Supply a unique `title`, a `problem` statement, and string arrays for `features` and `techStack`.
Optional fields are `architecture` (text), `githubUrl`, `demoUrl`, and `screenshot` (an object with `src` and descriptive `alt` text).
For local screenshots, place files under `public/projects/` and use paths starting with `/projects/`.
An empty array keeps the hero focused on experience. Resume highlights live separately in `workHighlights`.
