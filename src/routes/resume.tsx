import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download, Mail } from "lucide-react";
import { site, siteHeadMeta } from "@/lib/site";

export const Route = createFileRoute("/resume")({
  component: ResumePage,
  head: () => ({
    meta: siteHeadMeta({
      title: `Resume — ${site.name}`,
      description: `${site.name} — ${site.role}.`,
      path: "/resume",
    }),
  }),
});

const experience = [
  {
    role: "Full-Stack Web & AI Developer",
    summary:
      "Building end-to-end web products with React, TypeScript, APIs, and practical AI integrations.",
    highlights: [
      "Full-stack apps from UI to deployment on Vercel and Firebase",
      "LLM-powered features, automation workflows, and intelligent dashboards",
      "React, TypeScript, Node.js, REST APIs, PostgreSQL, and modern tooling",
    ],
  },
  {
    role: "AI Integration & Product Development",
    summary:
      "Designing and shipping AI-assisted experiences that solve real user and business problems.",
    highlights: [
      "Prompt engineering, AI agents, and workflow automation",
      "Image analysis, summarization, and content intelligence products",
      "ChatGPT, Claude, Gemini, and modern AI development tooling",
    ],
  },
];

function ResumePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border px-6 py-5 print:hidden">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
          >
            <Download className="h-4 w-4" />
            Save as PDF
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <div className="mb-10 border-b border-border pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Resume</p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-tight md:text-5xl">
            {site.name}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">{site.role}</p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
            >
              <Mail className="h-4 w-4" />
              {site.email}
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary"
            >
              {site.github.replace("https://", "")}
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <section className="mb-10">
          <h2 className="font-display text-xl font-semibold">Summary</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Full-stack web and AI developer focused on building complete products — polished React
            frontends, reliable APIs, and intelligent features powered by modern LLMs. Experienced
            shipping dashboards, SaaS-style apps, and AI-assisted workflows to production.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-xl font-semibold">Experience</h2>
          <div className="mt-5 space-y-8">
            {experience.map((item) => (
              <article key={item.role}>
                <h3 className="font-display text-lg font-semibold">{item.role}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-foreground/80">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-xl font-semibold">Skills</h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                AI & automation
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                LLM integration, prompt engineering, AI agents, RAG pipelines, ChatGPT, Claude,
                Gemini, workflow automation
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Full-stack engineering
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                React, TypeScript, Node.js, JavaScript, REST APIs, PostgreSQL, Firebase, Docker,
                Git, Vercel
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold">Certifications</h2>
          <ul className="mt-4 space-y-2 text-sm text-foreground/80">
            <li>Frontend Simplified — FES Institute</li>
            <li>ChatGPT, Claude, Perplexity, Gemini, Midjourney, Canva AI — Coursiv.io</li>
            <li>Kling — In progress</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
