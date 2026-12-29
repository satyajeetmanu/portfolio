# Satyajeet Gaurav | Portfolio

Run `npm ci` to install dependencies and `npm run dev` to start Vite.

- `src/App.tsx` contains the shared header and footer.
- `src/pages/Home.tsx` contains the landing page.
- `src/components/` contains reusable sections and tag lists.
- `src/data/portfolio.ts` holds the GitHub URL and technology list.

Run `npm run build` to type-check the app and generate static files in `dist/`.
Use `npm run preview` to serve that build locally.

For Vercel, use the Vite preset with the repository root as the project root,
`npm run build` as the build command and `dist` as the output directory.
