# Samuel Schill — Portfolio

Personal portfolio site for **Samuel Schill**, a full-stack web and AI developer. Built with TanStack Start, React, and Tailwind CSS.

## Features

- Single-page home with about, skills, certifications, and contact sections
- Printable resume page at `/resume`
- Four featured projects with live demos and screenshots
- Midnight Cinema dark theme with custom scrollbar
- Framer Motion animations and scroll-aware navigation
- SEO metadata, Open Graph tags, and web manifest

## Tech stack

- [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Nitro](https://nitro.build/) (production server)

## Requirements

- Node.js 20+
- [pnpm](https://pnpm.io/) 10+

## Getting started

```bash
pnpm install
cp .env.example .env
pnpm dev
```

The dev server runs at [http://127.0.0.1:3000](http://127.0.0.1:3000).

### Environment variables

| Variable        | Description                                      |
| --------------- | ------------------------------------------------ |
| `VITE_SITE_URL` | Public site URL for canonical links and OG tags  |

Set `VITE_SITE_URL` to your deployed domain (e.g. `https://your-domain.com`) before production builds.

## Scripts

| Command            | Description                          |
| ------------------ | ------------------------------------ |
| `pnpm dev`         | Start development server             |
| `pnpm build`       | Production build                     |
| `pnpm start`       | Run production server                |
| `pnpm preview`     | Preview Vite build                   |
| `pnpm preview:prod`| Run built Nitro server locally       |
| `pnpm typecheck`   | TypeScript check                     |
| `pnpm lint`        | ESLint                               |
| `pnpm format`      | Prettier                             |
| `pnpm check`       | Typecheck, lint, and build           |

## Project structure

```
src/
├── assets/projects/   # Project screenshots
├── components/        # Shared UI (icons)
├── hooks/             # Custom React hooks
├── lib/
│   ├── projects.ts    # Featured project data
│   └── site.ts        # Site metadata and contact info
├── routes/
│   ├── __root.tsx     # App shell
│   ├── index.tsx      # Home page
│   └── resume.tsx     # Resume page
├── server.ts          # Nitro server entry
├── start.ts           # TanStack Start middleware
└── styles.css         # Design tokens and global styles
```

## Featured projects

- [Skinstric Internship](https://beth-skinstric-internship.vercel.app/) — AI-powered skin analysis
- [Summarist](https://beth-summarist-app.vercel.app/) — Book summary platform with Firebase
- [Movie Explorer](https://beth-movie-explorer.vercel.app/) — Movie discovery app
- [Netflix Clone](https://beth-netflix-clone.vercel.app/) — Streaming UI clone

## Deployment

```bash
pnpm build
pnpm start
```

The build output is written to `.output/`. Deploy that directory to any Node.js host, or use a platform that supports TanStack Start / Nitro.

## Contact

- **Email:** [samuelsch002@gmail.com](mailto:samuelsch002@gmail.com)
- **GitHub:** [@sstech02](https://github.com/sstech02)
- **LinkedIn:** [Samuel Schill](https://www.linkedin.com/in/samuel-schill-017b3826a/)

## License

Private — all rights reserved.
