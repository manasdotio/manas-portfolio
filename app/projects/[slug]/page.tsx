import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { PORTFOLIO_DATA } from "../../../data/portfolio";
import TerminalDemo from "../../../components/ui/TerminalDemo";
import PlaybackDemo from "../../../components/ui/PlaybackDemo";
import ProjectPreview from "../../../components/ui/ProjectPreview";
import CommandMenu from "../../../components/ui/CommandMenu";
import ThemeToggle from "../../../components/ui/ThemeToggle";
import Footer from "../../../components/sections/Footer";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return PORTFOLIO_DATA.projects
    .filter((p) => p.enabled)
    .map((p) => ({
      slug: p.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.projects.find((p) => p.slug === slug && p.enabled);

  if (!project) {
    return {
      title: "Project Not Found | Manas Singh",
    };
  }

  return {
    title: `${project.name} — Technical Case Study`,
    description: project.caseStudy.tagline,
    keywords: [project.name, ...project.tags, PORTFOLIO_DATA.personal.name, "Technical Case Study", "Web Development"],
    alternates: {
      canonical: `https://manassingh.dev/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} — Technical Case Study | ${PORTFOLIO_DATA.personal.name}`,
      description: project.caseStudy.tagline,
      url: `https://manassingh.dev/projects/${project.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — Technical Case Study | ${PORTFOLIO_DATA.personal.name}`,
      description: project.caseStudy.tagline,
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.projects.find((p) => p.slug === slug && p.enabled);

  if (!project) {
    notFound();
  }

  const isLive = project.status === "Live";
  const enabledProjects = PORTFOLIO_DATA.projects.filter((p) => p.enabled);
  const currentIndex = enabledProjects.findIndex((p) => p.slug === slug);
  const nextProject = enabledProjects[(currentIndex + 1) % enabledProjects.length];

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    description: project.description,
    applicationCategory: "WebApplication",
    operatingSystem: "Web browser",
    author: {
      "@type": "Person",
      name: PORTFOLIO_DATA.personal.name,
      url: "https://manassingh.dev",
    },
    offers: {
      "@type": "Offer",
      price: "0",
    },
  };

  return (
    <div className="min-h-screen w-full bg-[var(--surface-0)] text-[var(--color-text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />

      {/* Top Sticky Bar */}
      <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--surface-glass-scrolled)] px-3 sm:px-10 py-2.5 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1080px] items-center justify-between gap-1">
          <Link
            href="/#projects"
            className="group inline-flex min-h-10 items-center gap-1 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span>
            <span>Work</span>
          </Link>

          <div className="flex items-center gap-1 sm:gap-2.5">
            <CommandMenu />
            <ThemeToggle className="size-10" />
            {project.liveUrl && project.liveUrl !== "#" && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] min-h-10 px-2 sm:px-3 text-xs font-medium text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)] transition-colors"
              >
                <span>{isLive ? "Live" : "Preview"}</span>
                <span className="font-mono">↗</span>
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--surface-1)] min-h-10 px-2 sm:px-3 text-xs font-mono text-[var(--color-text-primary)] hover:border-[var(--border-hover)] transition-colors"
            >
              <span>GitHub</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="main" tabIndex={-1} className="mx-auto max-w-4xl px-6 py-12 lg:py-20">
        {/* Project Header */}
        <div className="mb-10">
          <div className="mb-5 flex items-center gap-3 font-mono text-xs">
            <span className="text-[var(--color-text-muted)]">{project.year}</span>
            <span className="text-[var(--color-text-ghost)]" aria-hidden="true">/</span>
            <span className="inline-flex items-center gap-2 text-[var(--color-text-secondary)]">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor: project.status === "In Progress" ? "var(--color-status-wip)" : "var(--color-status-live)",
                }}
              />
              {project.status}
            </span>
          </div>

          <h1 className="font-instrument text-4xl sm:text-6xl font-normal tracking-[-0.02em] text-[var(--color-text-primary)] mb-4">
            {project.name}
          </h1>

          <p className="text-base sm:text-xl text-[var(--color-text-secondary)] font-light leading-relaxed max-w-[58ch]">
            {project.caseStudy.tagline}
          </p>

          {!isLive && project.liveUrl && project.liveUrl !== "#" && (
            <p className="mt-4 max-w-prose text-sm text-[var(--color-text-muted)]">
              This project is still in progress. If the preview takes a while to load, you can explore the architecture below.
            </p>
          )}

          {/* Tech Stack Pills & Store Links */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-1)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-text-muted)]"
              >
                {tag}
              </span>
            ))}
          </div>

          {project.storeLinks && project.storeLinks.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-xs">
              {project.storeLinks.some(store=>store.users !== undefined) && <p className="w-full text-[var(--color-text-muted)]">Store user counts on 23 Dec 2026</p>}
              {project.storeLinks.map((store) => (
                <a
                  key={store.label}
                  href={store.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--color-text-secondary)] hover:text-[var(--color-accent-strong)] transition-colors underline underline-offset-4 decoration-[var(--border-default)] hover:decoration-[var(--color-accent-strong)]"
                >
                  <span>{store.label}{store.users !== undefined && " · "+store.users+" users"}</span>
                  <span>↗</span>
                </a>
              ))}
            </div>
          )}
        </div>

        {project.slug === "operating-system" && <TerminalDemo />}
        {project.slug === "vividstream" && <PlaybackDemo />}
        <ProjectPreview name={project.name} image={project.image} original={project.altImage} />

        {/* Secondary Product UI Showcase (if available) */}
        {project.extraImage && (
          <figure className="mb-16 overflow-hidden rounded-[14px] border border-[var(--border-default)] bg-[var(--surface-stage)]">
            <Image
              src={project.extraImage}
              alt={project.extraImageCaption ?? `${project.name} product views`}
              width={1440}
              height={900}
              sizes="(max-width: 768px) 100vw, 896px"
              className="w-full h-auto object-cover"
            />
            {project.extraImageCaption && (
              <figcaption className="border-t border-[var(--border-subtle)] bg-[var(--surface-1)] px-5 py-3 font-mono text-[11px] text-[var(--color-text-muted)]">
                {project.extraImageCaption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Structured Case Study Sections */}
        <div className="space-y-12 text-base leading-[1.75] text-[var(--color-text-secondary)]">
          {/* Section 1: Overview */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
              <span className="text-[var(--color-text-secondary)]">01</span>
              <span className="text-[var(--color-text-ghost)]" aria-hidden="true">/</span>
              <span>Overview</span>
            </div>
            <h2 className="font-instrument text-4xl sm:text-[42px] text-[var(--color-text-primary)] font-normal">
              What I built
            </h2>
            <p className="max-w-[65ch] text-[var(--color-text-secondary)]">
              {project.caseStudy.overview}
            </p>
          </section>

          {/* Problem & Solution Hairline Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px rounded-[14px] border border-[var(--border-subtle)] bg-[var(--border-subtle)] overflow-hidden">
            <div className="bg-[var(--surface-1)] p-6 sm:p-7 space-y-3">
              <span className="block font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                The Challenge
              </span>
              <p className="text-base text-[var(--color-text-secondary)] leading-relaxed">
                {project.caseStudy.problem}
              </p>
            </div>

            <div className="bg-[var(--surface-1)] p-6 sm:p-7 space-y-3">
              <span className="block font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-accent-strong)]">
                The Solution
              </span>
              <p className="text-base text-[var(--color-text-secondary)] leading-relaxed">
                {project.caseStudy.solution}
              </p>
            </div>
          </div>

          {/* Section 2: Architecture & Key Decisions */}
          <section className="space-y-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)] mb-2">
                <span className="text-[var(--color-text-secondary)]">02</span>
                <span className="text-[var(--color-text-ghost)]" aria-hidden="true">/</span>
                <span>Architecture</span>
              </div>
              <h2 className="font-instrument text-4xl sm:text-[42px] text-[var(--color-text-primary)] font-normal">
                How it works
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px rounded-[14px] border border-[var(--border-subtle)] bg-[var(--border-subtle)] overflow-hidden">
              {project.caseStudy.architecture.map((arch, i) => (
                <div
                  key={i}
                  className="bg-[var(--surface-1)] p-5 sm:p-6 space-y-2.5"
                >
                  <span className="block font-mono text-xs text-[var(--color-text-muted)] uppercase tracking-wider">
                    0{i + 1}
                  </span>
                  <h3 className="font-medium text-[var(--color-text-primary)] text-sm">{arch.title}</h3>
                  <p className="text-[15px] text-[var(--color-text-secondary)] leading-relaxed">{arch.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Key Features Breakdown */}
          <section className="space-y-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)] mb-2">
                <span className="text-[var(--color-text-secondary)]">03</span>
                <span className="text-[var(--color-text-ghost)]" aria-hidden="true">/</span>
                <span>Features</span>
              </div>
              <h2 className="font-instrument text-4xl sm:text-[42px] text-[var(--color-text-primary)] font-normal">
                What it does
              </h2>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.caseStudy.features.map((feat, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-1)] p-4 text-[15px] text-[var(--color-text-primary)]"
                >
                  <span className="font-mono text-[11px] text-[var(--color-accent-strong)] mt-0.5">—</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 4: What I learned */}
          <section className="space-y-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)] mb-2">
                <span className="text-[var(--color-text-secondary)]">04</span>
                <span className="text-[var(--color-text-ghost)]" aria-hidden="true">/</span>
                <span>Retrospective</span>
              </div>
              <h2 className="font-instrument text-4xl sm:text-[42px] text-[var(--color-text-primary)] font-normal">
                What I Learned
              </h2>
            </div>

            <div className="rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
              <ul className="space-y-3">
                {project.caseStudy.learnings.map((learning, i) => (
                  <li key={i} className="flex items-start gap-3 text-base text-[var(--color-text-secondary)]">
                    <span className="font-mono text-[11px] text-[var(--color-text-muted)] mt-0.5">0{i + 1}</span>
                    <span>{learning}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Bottom Pagination / Next Project */}
        <div className="mt-20 pt-10 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link
            href="/#projects"
            className="text-xs font-mono text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            ← Back to all projects
          </Link>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-3 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-[var(--btn-primary-fg)] transition-colors hover:bg-accent-strong"
          >
            Say hello <span aria-hidden="true">↗</span>
          </Link>

          {nextProject && nextProject.slug !== project.slug && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col items-end text-right"
            >
              <span className="text-[11px] font-mono text-[var(--color-text-muted)] uppercase tracking-wider">
                Next Project
              </span>
              <span className="font-instrument text-2xl text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-strong)] transition-colors">
                {nextProject.name} →
              </span>
            </Link>
          )}
        </div>
      </main>

      <Footer showSearch={false} />
    </div>
  );
}
