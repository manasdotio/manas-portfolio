import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { PORTFOLIO_DATA } from "../../../data/portfolio";
import CommandMenu from "../../../components/ui/CommandMenu";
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
    <div className="min-h-screen w-full bg-[#07080b] text-zinc-100 selection:bg-blue-400/25 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />

      {/* Top Sticky Bar */}
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#07080b]/85 px-6 sm:px-10 lg:px-16 py-3.5 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1232px] items-center justify-between gap-3">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span>
            <span>Selected Work</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <CommandMenu />
            {project.liveUrl && project.liveUrl !== "#" && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-950 hover:bg-white transition-colors"
              >
                <span>Live</span>
                <span className="font-mono">↗</span>
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.10] bg-[#0c0e13] px-3 py-1.5 text-xs font-mono text-zinc-200 hover:border-white/[0.20] hover:text-white transition-colors"
            >
              <span>GitHub</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-6 py-12 lg:py-20">
        {/* Project Header */}
        <div className="mb-10">
          <div className="mb-5 flex items-center gap-3 font-mono text-xs">
            <span className="text-zinc-400">{project.year}</span>
            <span className="text-zinc-700" aria-hidden="true">/</span>
            <span className="inline-flex items-center gap-2 text-zinc-300">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isLive ? "bg-emerald-400" : "bg-amber-400"
                }`}
              />
              {project.status}
            </span>
          </div>

          <h1 className="font-instrument text-4xl sm:text-6xl font-normal tracking-[-0.02em] text-zinc-100 mb-4">
            {project.name}
          </h1>

          <p className="text-base sm:text-xl text-zinc-400 font-light leading-relaxed max-w-[58ch]">
            {project.caseStudy.tagline}
          </p>

          {/* Tech Stack Pills & Store Links */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/[0.08] bg-[#0c0e13] px-2.5 py-1 font-mono text-[11px] text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>

          {project.storeLinks && project.storeLinks.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-xs">
              {project.storeLinks.map((store) => (
                <a
                  key={store.label}
                  href={store.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-sky-300 transition-colors underline underline-offset-4 decoration-white/15 hover:decoration-sky-300/40"
                >
                  <span>{store.label}</span>
                  <span>↗</span>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Hero Media Preview */}
        <div className="mb-16 overflow-hidden rounded-[14px] border border-white/[0.09] bg-[#0c0e13]">
          <Image
            src={project.image}
            alt={`${project.name} preview`}
            width={1200}
            height={675}
            priority
            sizes="(max-width: 768px) 100vw, 896px"
            className="w-full h-auto object-cover max-h-[540px]"
          />
        </div>

        {/* Secondary Product UI Showcase (if available) */}
        {project.extraImage && (
          <figure className="mb-16 overflow-hidden rounded-[14px] border border-white/[0.09] bg-[#0c0e13]">
            <Image
              src={project.extraImage}
              alt={project.extraImageCaption ?? `${project.name} product views`}
              width={1440}
              height={900}
              sizes="(max-width: 768px) 100vw, 896px"
              className="w-full h-auto object-cover"
            />
            {project.extraImageCaption && (
              <figcaption className="border-t border-white/[0.07] px-5 py-3 font-mono text-[11px] text-zinc-400">
                {project.extraImageCaption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Structured Case Study Sections */}
        <div className="space-y-16 text-sm sm:text-[15px] leading-[1.75] text-zinc-400 font-light">
          {/* Section 1: Overview */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
              <span className="text-zinc-300">01</span>
              <span className="text-zinc-700" aria-hidden="true">/</span>
              <span>Overview</span>
            </div>
            <h2 className="font-instrument text-2xl sm:text-3xl text-zinc-100 font-normal">
              Context &amp; Scope
            </h2>
            <p className="max-w-[65ch] text-zinc-400">
              {project.caseStudy.overview}
            </p>
          </section>

          {/* Problem & Solution Hairline Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px rounded-[14px] border border-white/[0.08] bg-white/[0.08] overflow-hidden">
            <div className="bg-[#0c0e13] p-6 sm:p-7 space-y-3">
              <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">
                The Challenge
              </span>
              <p className="text-[13.5px] text-zinc-300 leading-relaxed">
                {project.caseStudy.problem}
              </p>
            </div>

            <div className="bg-[#0c0e13] p-6 sm:p-7 space-y-3">
              <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-sky-300/90">
                The Solution
              </span>
              <p className="text-[13.5px] text-zinc-300 leading-relaxed">
                {project.caseStudy.solution}
              </p>
            </div>
          </div>

          {/* Section 2: Architecture & Key Decisions */}
          <section className="space-y-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500 mb-2">
                <span className="text-zinc-300">02</span>
                <span className="text-zinc-700" aria-hidden="true">/</span>
                <span>Architecture</span>
              </div>
              <h2 className="font-instrument text-2xl sm:text-3xl text-zinc-100 font-normal">
                System Design &amp; Decisions
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px rounded-[14px] border border-white/[0.08] bg-white/[0.08] overflow-hidden">
              {project.caseStudy.architecture.map((arch, i) => (
                <div
                  key={i}
                  className="bg-[#0c0e13] p-5 sm:p-6 space-y-2.5"
                >
                  <span className="block font-mono text-[10.5px] text-zinc-500 uppercase tracking-wider">
                    0{i + 1}
                  </span>
                  <h4 className="font-medium text-zinc-100 text-sm">{arch.title}</h4>
                  <p className="text-[13px] text-zinc-400 leading-relaxed">{arch.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Key Features Breakdown */}
          <section className="space-y-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500 mb-2">
                <span className="text-zinc-300">03</span>
                <span className="text-zinc-700" aria-hidden="true">/</span>
                <span>Capabilities</span>
              </div>
              <h2 className="font-instrument text-2xl sm:text-3xl text-zinc-100 font-normal">
                Key Features Shipped
              </h2>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.caseStudy.features.map((feat, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-lg border border-white/[0.08] bg-[#0c0e13] p-4 text-[13px] text-zinc-200"
                >
                  <span className="font-mono text-[11px] text-sky-300/80 mt-0.5">—</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 4: What I Learned */}
          <section className="space-y-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500 mb-2">
                <span className="text-zinc-300">04</span>
                <span className="text-zinc-700" aria-hidden="true">/</span>
                <span>Retrospective</span>
              </div>
              <h2 className="font-instrument text-2xl sm:text-3xl text-zinc-100 font-normal">
                What I Learned
              </h2>
            </div>

            <div className="rounded-[14px] border border-white/[0.08] bg-[#0c0e13] p-6">
              <ul className="space-y-3">
                {project.caseStudy.learnings.map((learning, i) => (
                  <li key={i} className="flex items-start gap-3 text-[13.5px] text-zinc-300">
                    <span className="font-mono text-[11px] text-zinc-500 mt-0.5">0{i + 1}</span>
                    <span>{learning}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Bottom Pagination / Next Project */}
        <div className="mt-20 pt-10 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link
            href="/#projects"
            className="text-xs font-mono text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            ← Back to all projects
          </Link>

          {nextProject && nextProject.slug !== project.slug && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col items-end text-right"
            >
              <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                Next Project
              </span>
              <span className="font-instrument text-2xl text-zinc-100 group-hover:text-sky-300 transition-colors">
                {nextProject.name} →
              </span>
            </Link>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
