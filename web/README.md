# 154 days to AI engineer: website

A React + Vite site for the roadmap in `../roadmap/`.

The site reads the markdown files directly, so they remain the single source of truth. Edit any file in `../roadmap/` and the site updates (instantly in dev, or on the next build).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build for hosting

```bash
npm run build      # outputs dist/
npm run preview    # check the production build locally
```

`dist/` is a static site that works on GitHub Pages, Netlify, Vercel, or Cloudflare Pages. It uses hash URLs (`#/day/12`), so no server rewrites are needed. For GitHub Pages under a sub-path, add `base: '/<repo-name>/'` to `vite.config.ts`.

## What's in it

- **Day map**: all 154 days, one row per phase. The shape shows the day type (circle = learn, square = build, framed square = capstone, diamond = job hunt), and a filled shape means done. Click any day to open it.
- **Progress**: tick days off on a day page or in a phase list. Progress is saved in your browser (localStorage), and "Continue with Day N" jumps to the first unfinished day.
- **Search**: type 2+ characters to find every day that mentions a topic.

## Markdown format the parser expects

- Phase files start with `# Phase N: Title (Days a–b)`.
- Days are `### Day N · LEARN · Title`, `### Day N · BUILD · Title`, `### Day N: Title` (inside a capstone), or `### Days a–b · Title`.
- A capstone starts with `## ... Capstone N (Days a–b): Name`. A bold paragraph after its last day (for example `**Done when:**`) becomes the capstone summary.
- Any other `## Heading` after the days is shown at the end of the phase page.
