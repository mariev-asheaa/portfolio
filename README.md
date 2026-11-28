# Mariev Asheaa — Flutter Mobile Developer

A responsive personal portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide React.

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local preview URL (usually `http://localhost:5173`). To create a production build, run `npm run build`.

## Update portfolio content

- Project descriptions, case study details, technologies and external URLs: `src/projects.ts`
- Main page sections and experience: `src/App.tsx`
- Styling and responsive breakpoints: `src/styles.css`
- Original images: `public/images/` (referenced in the site without modifying them)

Empty project URLs are intentionally hidden in the case study. Add a URL to the relevant `links` entry in `src/projects.ts` when one becomes available.
