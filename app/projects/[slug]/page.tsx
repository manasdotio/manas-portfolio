import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { PORTFOLIO_DATA, getEnabledProjects } from "../../../data/portfolio";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return PORTFOLIO_DATA.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found | Manas Singh" };
  }

  return {
    title: `${project.name} — Technical Case Study`,
    description: project.caseStudy.tagline,
    keywords: [project.name, ...project.tags, "Manas Singh", "Technical Case Study", "Web Development"],
    alternates: { canonical: `https://manassingh.dev/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} — Technical Case Study | Manas Singh`,
      description: project.caseStudy.tagline,
      url: `https://manassingh.dev/projects/${project.slug}`,
      images: [{ url: `https://manassingh.dev${project.image}`, alt: `${project.name} preview screenshot` }],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — Technical Case Study | Manas Singh`,
      description: project.caseStudy.tagline,
      images: [`https://manassingh.dev${project.image}`],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.projects.find((p) => p.slug === slug);

  if (!project) notFound();

  const enabledProjects = getEnabledProjects();
  const currentIndex = enabledProjects.findIndex((p) => p.slug === slug);
  const nextProject = enabledProjects[(currentIndex + 1) % enabledProjects.length];
  const isLive = project.status === "Live";

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    description: project.description,
    applicationCategory: "WebApplication",
    operatingSystem: "Web browser",
    author: { "@type": "Person", name: "Manas Singh", url: "https://manassingh.dev" },
    offers: { "@type": "Offer", price: "0" },
  };

  return (
    <div className="min-h-screen w-full bg-[var(--paper)] text-[var(--ink)] selection:bg-[var(--terracotta)] selection:text-[#18120e]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }} />

      <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[rgba(16,17,19,0.94)] px-5 py-3.5 backdrop-blur-md sm:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link href="/#projects" className="group inline-flex items-center gap-2 text-xs text-[var(--ink-soft)] transition-colors hover:text-[var(--terracotta-dark)]">
            <span className="transition-transform group-hover:-translate-x-1">←</span>
            <span>Back to the desk</span>
          </Link>

          <div className="flex items-center gap-3">
            {project.liveUrl && project.liveUrl !== "#" && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[var(--terracotta)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#18120e] transition-colors hover:bg-[var(--terracotta-dark)]"
              >
                {project.slug === "intentional-yt" ? "Visit site" : "Live demo"} <span>↗</span>
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 border border-[var(--border-default)] bg-[var(--paper-light)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-soft)] transition-colors hover:border-[var(--terracotta)] hover:text-[var(--terracotta-dark)] sm:inline-flex"
            >
              GitHub <span>↗</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-14 sm:px-8 lg:py-24">
        <div className="mb-10 max-w-3xl">
          <div className="mb-5 flex flex-wrap items-center gap-3 text-[10px] font-mono uppercase tracking-[0.1em]">
            <span className="text-[var(--terracotta-dark)]">{project.year}</span>
            <span className="text-[var(--faint)]">/</span>
            <span className={`inline-flex items-center gap-1.5 ${isLive ? "text-[var(--sage)]" : "text-[var(--ochre)]"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${isLive ? "bg-[var(--sage)]" : "bg-[var(--ochre)]"}`} />
              {project.status}
            </span>
          </div>

          <h1 className="font-instrument text-[clamp(3.5rem,8vw,7rem)] font-normal leading-[0.88] tracking-[-0.06em] text-[var(--ink)]">
            {project.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-[1.65] text-[var(--ink-soft)] sm:text-xl">
            {project.caseStudy.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[10px] font-mono uppercase tracking-[0.07em] text-[var(--muted)]">
            {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </div>

        <figure className="mb-16 overflow-hidden border border-[var(--border-default)] bg-[var(--paper-light)]">
          <Image
            src={project.image}
            alt={`${project.name} interface preview`}
            width={1200}
            height={675}
            priority
            sizes="(max-width: 768px) 100vw, 960px"
            className="h-auto max-h-[580px] w-full object-cover"
          />
          <figcaption className="border-t border-[var(--border-subtle)] px-4 py-3 text-xs leading-relaxed text-[var(--muted)] sm:px-5">
            {project.previewCaption}
          </figcaption>
        </figure>

        <div className="space-y-20 text-sm leading-[1.8] text-[var(--ink-soft)] sm:text-base">
          <section className="grid gap-5 md:grid-cols-[170px_minmax(0,1fr)]">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--terracotta-dark)]">01 / Context</div>
            <div>
              <h2 className="font-instrument text-3xl font-normal leading-none tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">Overview &amp; context</h2>
              <p className="mt-5 max-w-2xl">{project.caseStudy.overview}</p>
            </div>
          </section>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="border border-[var(--border-default)] bg-[var(--paper-deep)] p-6">
              <div className="mb-3 flex items-center gap-2 text-[var(--ochre)]">
                <span className="font-instrument text-xl">?</span>
                <h3 className="text-sm font-semibold text-[var(--ink)]">The question</h3>
              </div>
              <p className="text-sm leading-[1.7]">{project.caseStudy.problem}</p>
            </div>
            <div className="border border-[rgba(167,211,179,0.35)] bg-[rgba(167,211,179,0.08)] p-6">
              <div className="mb-3 flex items-center gap-2 text-[var(--sage)]">
                <span className="font-instrument text-xl">✳</span>
                <h3 className="text-sm font-semibold text-[var(--ink)]">The approach</h3>
              </div>
              <p className="text-sm leading-[1.7]">{project.caseStudy.solution}</p>
            </div>
          </div>

          <section className="grid gap-5 md:grid-cols-[170px_minmax(0,1fr)]">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--terracotta-dark)]">02 / Decisions</div>
            <div>
              <h2 className="font-instrument text-3xl font-normal leading-none tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">How it holds together</h2>
              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                {project.caseStudy.architecture.map((arch, i) => (
                  <div key={i} className="border-t border-[var(--border-default)] pt-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--terracotta-dark)]">Decision 0{i + 1}</span>
                    <h4 className="mt-3 text-sm font-semibold text-[var(--ink)]">{arch.title}</h4>
                    <p className="mt-2 text-xs leading-[1.65]">{arch.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="grid gap-5 md:grid-cols-[170px_minmax(0,1fr)]">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--terracotta-dark)]">03 / Shipped</div>
            <div>
              <h2 className="font-instrument text-3xl font-normal leading-none tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">What shipped</h2>
              <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {project.caseStudy.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 border-t border-[var(--border-subtle)] pt-3 text-sm">
                    <span className="font-instrument text-lg leading-none text-[var(--terracotta)]">✳</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="grid gap-5 md:grid-cols-[170px_minmax(0,1fr)]">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--terracotta-dark)]">04 / Notes</div>
            <div className="border-l-2 border-[var(--sage)] pl-5">
              <h2 className="font-instrument text-3xl font-normal leading-none tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">What stayed with me</h2>
              <ul className="mt-6 space-y-3 text-sm">
                {project.caseStudy.learnings.map((learning, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--sage)]" />
                    <span>{learning}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <div className="mt-24 flex flex-col items-start justify-between gap-6 border-t border-[var(--border-default)] pt-7 sm:flex-row sm:items-end">
          <Link href="/#projects" className="site-link text-xs">← Back to all projects</Link>
          {nextProject && (
            <Link href={`/projects/${nextProject.slug}`} className="group text-left sm:text-right">
              <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">Next project</span>
              <span className="font-instrument text-2xl text-[var(--ink)] transition-colors group-hover:text-[var(--terracotta-dark)]">{nextProject.name} →</span>
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
