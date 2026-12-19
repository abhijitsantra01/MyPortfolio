import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Layers,
  Play,
  Video,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PROJECTS } from "@/data/projects.config";
import { isConfiguredUrl } from "@/lib/urls";

// Optional: Set your YouTube/Loom embed URL (e.g. "https://www.youtube.com/embed/...")
const SKYDIVE_VIDEO_EMBED_URL = "";
const SKYDIVE_RELEASES_URL =
  "https://github.com/abhijitsantra01/SkyDiveLite/releases";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.summary,
  };
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const hasLiveUrl = isConfiguredUrl(project.liveUrl);
  const hasGithubUrl = isConfiguredUrl(project.githubUrl);
  const isInternalLive = hasLiveUrl && project.liveUrl.startsWith("/");
  const isSelfPage = project.liveUrl === `/projects/${project.slug}`;

  return (
    <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 md:py-16 space-y-10">
        {/* Back Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-[13px] font-mono text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Projects
        </Link>

        {/* Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-mono uppercase tracking-[0.16em] text-accent-primary">
              {project.category}
            </span>
            <span className="text-text-muted">·</span>
            <span className="rounded border border-border-subtle bg-surface px-2.5 py-0.5 text-xs font-mono text-text-secondary">
              {project.liveMode === "embedded-demo"
                ? "Interactive Demo"
                : project.liveMode === "case-study"
                  ? "Case Study"
                  : hasLiveUrl
                    ? "Cloud App"
                    : "Deploying Soon"}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-text-primary">
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl font-normal text-[var(--text-primary)]/85">
            {project.tagline}
          </p>
          <p className="text-base leading-[1.7] text-text-secondary">
            {project.summary}
          </p>

          {/* Dual Action Bar */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            {hasLiveUrl ? (
              isSelfPage ? (
                <a
                  href="#walkthrough"
                  className="inline-flex items-center gap-1.5 rounded-md bg-btn-primary-bg px-4 py-2 text-[13px] font-medium text-btn-primary-text hover:opacity-90 active:scale-[0.98] transition-all"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  {project.liveButtonLabel}
                </a>
              ) : isInternalLive ? (
                <Link
                  href={project.liveUrl}
                  className="inline-flex items-center gap-1.5 rounded-md bg-btn-primary-bg px-4 py-2 text-[13px] font-medium text-btn-primary-text hover:opacity-90 active:scale-[0.98] transition-all"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  {project.liveButtonLabel}
                </Link>
              ) : (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-btn-primary-bg px-4 py-2 text-[13px] font-medium text-btn-primary-text hover:opacity-90 active:scale-[0.98] transition-all"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  {project.liveButtonLabel}
                </a>
              )
            ) : (
              <button
                type="button"
                disabled
                title="Live deployment URL will be enabled after Phase 5"
                className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-4 py-2 text-[13px] font-medium text-text-muted cursor-not-allowed"
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Deploying Soon
              </button>
            )}

            {hasGithubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-4 py-2 text-[13px] font-medium text-text-primary hover:bg-surface-hover hover:border-border-hover active:scale-[0.98] transition-all"
              >
                <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                View on GitHub
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="GitHub repository URL is not yet configured"
                className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-4 py-2 text-[13px] font-medium text-text-muted cursor-not-allowed"
              >
                <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub Pending
              </button>
            )}
          </div>
        </header>

        {/* Verified Metrics */}
        <section className="rounded-xl border border-border-subtle bg-surface p-6 shadow-[var(--card-inset-highlight)] space-y-4">
          <h2 className="text-lg font-semibold tracking-[-0.02em] text-text-primary">
            Verified Metrics &amp; Capabilities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {project.metrics.map((metric) => (
              <div
                key={metric}
                className="rounded-lg border border-border-subtle bg-canvas/70 px-3.5 py-2.5 text-[13px] font-mono tabular-nums text-text-primary"
              >
                {metric}
              </div>
            ))}
          </div>
        </section>

        {/* Architecture Highlights */}
        <section className="rounded-xl border border-border-subtle bg-surface p-6 shadow-[var(--card-inset-highlight)] space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-accent-primary" aria-hidden="true" />
            <h2 className="text-lg font-semibold tracking-[-0.02em] text-text-primary">
              Architecture Highlights
            </h2>
          </div>
          <ul className="space-y-3">
            {project.architectureHighlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-[15px] text-text-secondary leading-relaxed"
              >
                <CheckCircle2
                  className="h-4 w-4 text-accent-primary mt-1 shrink-0"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* SkyDiveLite Video Walkthrough & Local Setup */}
        {project.slug === "skydivelite" && (
          <section
            id="walkthrough"
            className="rounded-xl border border-border-subtle bg-surface p-6 shadow-[var(--card-inset-highlight)] space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Video
                  className="h-4 w-4 text-accent-primary"
                  aria-hidden="true"
                />
                <h2 className="text-base font-medium tracking-[-0.02em] text-text-primary">
                  Video Walkthrough &amp; Local Setup
                </h2>
              </div>

              <a
                href={SKYDIVE_RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-canvas px-3 py-1.5 text-xs font-medium text-text-primary hover:bg-surface-hover hover:border-border-hover transition-colors w-fit"
              >
                <Download className="h-3.5 w-3.5 text-text-secondary" aria-hidden="true" />
                Download GitHub Release
              </a>
            </div>

            {SKYDIVE_VIDEO_EMBED_URL ? (
              <div className="aspect-video w-full overflow-hidden rounded-md border border-border-subtle bg-canvas">
                <iframe
                  src={SKYDIVE_VIDEO_EMBED_URL}
                  title="SkyDiveLite Video Walkthrough"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="aspect-video w-full rounded-md border border-dashed border-border-subtle bg-canvas flex flex-col items-center justify-center p-6 text-center space-y-2">
                <Play
                  className="h-7 w-7 text-text-secondary"
                  aria-hidden="true"
                />
                <p className="text-sm font-medium text-text-primary">
                  90-Second Demo Video Container Ready
                </p>
                <p className="text-xs text-text-secondary max-w-md">
                  SkyDiveLite controls a local Chrome browser via CDP and
                  Gemini Live. Set{" "}
                  <code className="font-mono text-text-primary">
                    SKYDIVE_VIDEO_EMBED_URL
                  </code>{" "}
                  in{" "}
                  <code className="font-mono text-text-primary">
                    src/app/projects/[slug]/page.tsx
                  </code>{" "}
                  with your YouTube or Loom embed URL to display the walkthrough
                  here.
                </p>
              </div>
            )}

            <div className="rounded-lg border border-border-subtle bg-canvas p-4 space-y-2">
              <p className="text-xs font-mono uppercase tracking-wider text-text-secondary">
                Local-First Architecture
              </p>
              <p className="text-xs md:text-sm text-text-secondary leading-relaxed">
                1. Launch the local Python FastAPI bridge with your{" "}
                <span className="font-mono text-text-primary">GEMINI_API_KEY</span>
                . 2. Load the Chrome Extension (MV3) from the{" "}
                <span className="font-mono text-text-primary">SkyDiveLite</span>{" "}
                repository or GitHub Release. 3. Connect via Chrome DevTools
                Protocol (CDP) for hands-free tab, media, and DOM voice control.
              </p>
            </div>
          </section>
        )}

        {/* Tech Stack */}
        <section className="space-y-3">
          <h2 className="text-sm font-mono uppercase tracking-wider text-text-secondary">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border-subtle bg-surface px-3 py-1 text-[13px] font-mono text-text-secondary"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </main>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-text-primary">
      <Navbar />
      <Suspense
        fallback={
          <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 text-sm text-text-secondary">
            Loading project architecture...
          </main>
        }
      >
        <ProjectDetailContent params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}
