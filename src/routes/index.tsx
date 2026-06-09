import { createFileRoute, Link } from "@tanstack/react-router";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Mail,
  FileText,
  ArrowRight,
  Sparkles,
  Award,
  Code2,
  Layers,
  Rocket,
  MoveUp,
  Menu,
  X,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";
import { useActiveSection } from "@/hooks/use-active-section";
import { projects, type Project } from "@/lib/projects";
import { site, siteHeadMeta } from "@/lib/site";

function externalLinkProps(href: string) {
  return href.startsWith("http") ? ({ target: "_blank", rel: "noopener noreferrer" } as const) : {};
}

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: siteHeadMeta({
      description: site.shortDescription,
    }),
  }),
});

const stats = [
  { value: "4", label: "Featured projects" },
  { value: "2+", label: "Years" },
  { value: "9+", label: "AI certifications" },
];

const skillsAI = [
  "LLM Integration",
  "Prompt Engineering",
  "AI Agents",
  "RAG Pipelines",
  "ChatGPT",
  "Claude",
  "Gemini",
  "Perplexity",
  "Midjourney",
  "Workflow Automation",
];
const skillsDev = [
  "React",
  "TypeScript",
  "Node.js",
  "JavaScript",
  "REST APIs",
  "PostgreSQL",
  "Firebase",
  "Docker",
  "Git",
  "Vercel",
];

const certs = [
  { title: "Frontend Simplified", org: "FES Institute", note: "Frontend Development Certificate" },
  { title: "ChatGPT", org: "Coursiv.io", note: "Practical AI Tooling" },
  { title: "Claude", org: "Coursiv.io", note: "Practical AI Tooling" },
  { title: "Perplexity", org: "Coursiv.io", note: "Practical AI Tooling" },
  { title: "Gemini", org: "Coursiv.io", note: "Practical AI Tooling" },
  { title: "Midjourney", org: "Coursiv.io", note: "Practical AI Tooling" },
  { title: "Canva AI", org: "Coursiv.io", note: "Practical AI Tooling" },
  { title: "Veo", org: "Coursiv.io", note: "Practical AI Tooling" },
  { title: "Kling", org: "In Progress", note: "AI video workflow training" },
];

function HomePage() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div
      id="main-content"
      className="relative min-h-screen overflow-x-clip bg-background text-foreground"
    >
      {!reduceMotion && (
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-primary to-primary-glow"
        />
      )}
      <BackgroundOrbs />
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Certifications />
      <Projects />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  );
}

function BackgroundOrbs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-accent/40 blur-[140px]" />
      <div className="absolute bottom-0 left-1/4 h-[400px] w-[400px] rounded-full bg-primary-glow/15 blur-[120px]" />
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(["home", "about", "work", "contact"]);
  const links = [
    { href: "#home", id: "home", label: "Home" },
    { href: "#about", id: "about", label: "About" },
    { href: "#work", id: "work", label: "Work" },
    { href: "#contact", id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-5 py-3 transition-all ${scrolled ? "mx-4 glass-card md:mx-auto md:max-w-6xl" : "mx-4 md:mx-auto"}`}
      >
        <a href="#home" className="group flex items-center gap-2" onClick={closeMobile}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground font-display text-lg shadow-soft">
            S
          </span>
          <div className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-sm font-semibold">{site.name}</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Full-Stack × AI
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={activeSection === l.id ? "page" : undefined}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeSection === l.id
                  ? "bg-primary/10 text-primary"
                  : "text-foreground/70 hover:text-foreground"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="group hidden items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:scale-105 sm:inline-flex"
          >
            Let's talk{" "}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mt-2 rounded-2xl border border-border bg-card/95 p-4 shadow-card backdrop-blur-xl md:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={closeMobile}
                  aria-current={activeSection === l.id ? "page" : undefined}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    activeSection === l.id
                      ? "bg-primary/10 text-primary"
                      : "text-foreground/80 hover:bg-accent"
                  }`}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={closeMobile}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-foreground px-4 py-3 text-sm font-medium text-background"
              >
                Let's talk <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative px-6 pt-36 pb-20 md:pt-44 md:pb-32">
      <motion.div
        style={{ y, opacity }}
        className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_1fr]"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-primary"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Open to opportunities
          </motion.div>

          <h1 className="font-display text-5xl font-medium leading-[1.02] tracking-tight md:text-7xl">
            {["Hi,", "I'm", "Sam."].map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="mr-3 inline-block"
              >
                {w}
              </motion.span>
            ))}
            <br />
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              className="block"
            >
              I build full-stack apps, <span className="text-gradient italic">ship APIs,</span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="block"
            >
              and integrate <span className="text-gradient italic">intelligent AI.</span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            Full-stack web and AI developer — building end-to-end products with React, TypeScript,
            modern APIs, and practical LLM integrations that solve real problems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-primary to-primary-glow px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.03]"
            >
              View projects{" "}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
            >
              About me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-8 flex items-center gap-3"
          >
            {[
              { href: site.github, icon: GithubIcon, label: "GitHub" },
              { href: site.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
              { href: `mailto:${site.email}`, icon: Mail, label: "Email" },
              { href: "/resume", icon: FileText, label: "Resume", internal: true },
            ].map(({ href, icon: Icon, label, internal }) =>
              internal ? (
                <Link
                  key={label}
                  to={href}
                  aria-label={label}
                  className="group grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-foreground/70 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary hover:shadow-soft"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ) : (
                <a
                  key={label}
                  href={href}
                  {...externalLinkProps(href)}
                  aria-label={label}
                  className="group grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-foreground/70 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary hover:shadow-soft"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ),
            )}
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-12 grid max-w-md grid-cols-3 gap-6"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + i * 0.08 }}
              >
                <dt className="font-display text-3xl font-semibold text-foreground md:text-4xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs leading-tight text-muted-foreground">{s.label}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>

        <HeroVisual />
      </motion.div>
    </section>
  );
}

function HeroVisual() {
  const summarist = projects.find((p) => p.name === "Summarist")!;
  const skinstric = projects.find((p) => p.name === "Skinstric Internship")!;
  const movieExplorer = projects.find((p) => p.name === "Movie Explorer")!;
  const netflix = projects.find((p) => p.name === "Netflix Clone")!;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto aspect-square w-full max-w-[560px]"
    >
      <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary/15 via-card to-accent/20 shadow-card" />

      <FloatingProjectCard
        project={summarist}
        className="absolute left-1/2 top-6 z-30 w-[min(100%,18rem)] -translate-x-1/2 md:left-auto md:right-4 md:translate-x-0"
        delay={0.1}
        rotate="0deg"
        featured
      />

      <FloatingProjectCard
        project={skinstric}
        className="absolute -left-1 top-28 z-20 w-40 md:left-0 md:w-44"
        delay={0.25}
        rotate="-5deg"
      />

      <FloatingProjectCard
        project={movieExplorer}
        className="absolute -left-1 bottom-14 z-20 w-40 md:left-2 md:w-44"
        delay={0.45}
        rotate="-3deg"
      />

      <FloatingProjectCard
        project={netflix}
        className="absolute -right-1 bottom-6 z-20 w-40 md:right-0 md:w-44"
        delay={0.65}
        rotate="5deg"
      />
    </motion.div>
  );
}

function FloatingProjectCard({
  project,
  className,
  delay = 0,
  rotate = "0deg",
  featured = false,
}: {
  project: Project;
  className?: string;
  delay?: number;
  rotate?: string;
  featured?: boolean;
}) {
  return (
    <motion.a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 + delay, duration: 0.7 }}
      whileHover={{ y: -6, rotate: "0deg", scale: 1.03 }}
      style={{ ["--r" as string]: rotate }}
      className={`glass-card animate-float block overflow-hidden rounded-2xl border border-border/80 bg-card/95 shadow-card ${className}`}
    >
      <img
        src={project.image}
        alt={`Screenshot of ${project.name}`}
        className={`w-full bg-muted object-cover object-top ${featured ? "h-36" : "h-28"}`}
        loading="eager"
      />
      <div className="p-4">
        {featured && (
          <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">
            Featured
          </p>
        )}
        <p
          className={`font-display font-semibold leading-tight ${featured ? "text-lg" : "text-base"}`}
        >
          {project.name}
        </p>
        <p className="mt-1 text-[11px] text-muted-foreground">
          {project.tech.slice(0, 3).join(" • ")}
        </p>
      </div>
    </motion.a>
  );
}

function Marquee() {
  const tech = [
    "React",
    "TypeScript",
    "Node.js",
    "REST APIs",
    "PostgreSQL",
    "Firebase",
    "LLMs",
    "AI Agents",
    "Vite",
    "Vercel",
    "Docker",
    "Git",
  ];

  return (
    <section
      aria-hidden
      className="relative border-y border-border/60 bg-card/40 py-6 backdrop-blur-sm"
    >
      <div className="flex overflow-hidden">
        {[0, 1].map((track) => (
          <div
            key={track}
            className="flex shrink-0 animate-marquee items-center gap-12 pr-12 font-display text-2xl font-medium text-foreground/40 md:text-3xl"
          >
            {tech.map((t) => (
              <span key={`${track}-${t}`} className="flex items-center gap-12">
                {t}
                <span className="h-1.5 w-1.5 rounded-full bg-primary/60" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-primary"
    >
      <span className="h-px w-8 bg-primary" /> {children}
    </motion.div>
  );
}

function About() {
  const paragraphs = [
    "I'm a full-stack web and AI developer who builds complete products — from polished React frontends to APIs, data layers, and intelligent features powered by modern LLMs.",
    "My work spans dashboards, SaaS-style apps, and AI-assisted workflows: image analysis, summarization platforms, automation tools, and production-ready deployments on Vercel and Firebase.",
    "I care about clear architecture, fast interfaces, and AI that actually helps users — not demos for their own sake. React, TypeScript, Node.js, REST APIs, and practical prompt design are my daily toolkit.",
    "When I'm not shipping code, I'm exploring new AI tooling, refining system design, and staying current with the fast-moving intersection of web development and machine intelligence.",
  ];
  return (
    <section id="about" className="relative px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>About me</SectionLabel>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl font-display text-4xl font-medium leading-[1.1] tracking-tight md:text-6xl"
        >
          Building full-stack products with{" "}
          <span className="text-gradient italic">intelligent, user-friendly</span> experiences.
        </motion.h2>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-16">
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                {p}
              </motion.p>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:self-start">
            {[
              {
                icon: Code2,
                title: "Full-Stack",
                text: "React, TypeScript, APIs, and databases — from UI to deployment.",
              },
              {
                icon: Sparkles,
                title: "AI Systems",
                text: "LLM integrations, agents, and automation that enhance real workflows.",
              },
              {
                icon: Layers,
                title: "Architecture",
                text: "Clean system design, scalable patterns, and maintainable codebases.",
              },
              {
                icon: Rocket,
                title: "Delivery",
                text: "Production-ready apps shipped with clarity, speed, and polish.",
              },
            ].map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-card"
              >
                <Icon className="h-6 w-6 text-primary" />
                <h3 className="mt-3 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>Skills & tools</SectionLabel>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl font-display text-3xl font-medium md:text-5xl"
        >
          Full-stack engineering <span className="text-gradient italic">meets</span> AI craft.
        </motion.h2>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <SkillColumn title="AI & automation" items={skillsAI} />
          <SkillColumn title="Full-stack engineering" items={skillsDev} />
        </div>
      </div>
    </section>
  );
}

function SkillColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </p>
      <div className="flex flex-wrap gap-2">
        {items.map((s, i) => (
          <motion.span
            key={s}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ scale: 1.05, y: -2 }}
            className="cursor-default rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/80 transition-colors hover:border-primary/50 hover:text-primary"
          >
            {s}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function Certifications() {
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>Certifications & learning</SectionLabel>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl font-display text-3xl font-medium md:text-5xl"
        >
          Always building <span className="text-gradient italic">practical skills.</span>
        </motion.h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certs.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-card"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-primary/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <Award className="h-6 w-6 text-primary" />
              <h3 className="mt-3 font-display text-lg font-semibold">{c.title}</h3>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{c.org}</p>
              <p className="mt-2 text-sm text-foreground/70">{c.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="work" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div>
          <SectionLabel>Selected work</SectionLabel>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl font-medium tracking-tight md:text-6xl"
          >
            My <span className="text-gradient italic">work.</span>
          </motion.h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Four focused builds — AI-powered apps, a Firebase product, and cinematic React
            experiences powered by live APIs.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-shadow hover:shadow-card"
            >
              <div className="relative h-52 overflow-hidden bg-muted">
                <img
                  src={p.image}
                  alt={`Screenshot of ${p.name}`}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur">
                  {p.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="flex items-start justify-between gap-2 font-display text-xl font-semibold">
                  {p.name}
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.blurb}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-foreground/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-transform hover:scale-105"
                  >
                    Live demo <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-foreground/80 transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <GithubIcon className="h-3 w-3" /> Code
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2.5rem] border border-border bg-gradient-to-br from-card via-background to-accent/30 p-12 text-center shadow-card md:p-20"
        >
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-primary-glow/20 blur-3xl" />
          <SectionLabel>Get in touch</SectionLabel>
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-medium leading-tight tracking-tight md:text-6xl">
            Let's build something <span className="text-gradient italic">useful.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground md:text-lg">
            Have a full-stack product, AI feature, or web app idea? I'd love to hear about it.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${site.email}?subject=Portfolio%20Inquiry`}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-primary to-primary-glow px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.04]"
            >
              Send a message{" "}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <Link
              to="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
            >
              <FileText className="h-4 w-4" /> View resume
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <p>
          © {new Date().getFullYear()} {site.name} — Crafted with care.
        </p>
        <div className="flex items-center gap-2">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center rounded-full border border-border transition-colors hover:border-primary/40 hover:text-primary"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="grid h-9 w-9 place-items-center rounded-full border border-border transition-colors hover:border-primary/40 hover:text-primary"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="grid h-9 w-9 place-items-center rounded-full border border-border transition-colors hover:border-primary/40 hover:text-primary"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-foreground text-background shadow-card transition-transform hover:scale-110"
          aria-label="Back to top"
        >
          <MoveUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
