import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Database,
  ExternalLink,
  Github,
  Globe,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PROJECTS, TRACK_LABELS, type Track } from "@/lib/projects";
import { getCaseStudyBody } from "@/lib/case-studies";
import { cn } from "@/lib/utils";

const TRACK_ICON: Record<Track, React.ReactNode> = {
  "data-analyst": <BarChart3 className="size-14 text-white/90" />,
  "data-engineer": <Database className="size-14 text-white/90" />,
  "web-developer": <Globe className="size-14 text-white/90" />,
};

const TRACK_GRADIENT: Record<Track, string> = {
  "data-analyst":
    "from-emerald-600 to-teal-700 dark:from-emerald-700 dark:to-teal-800",
  "data-engineer":
    "from-blue-600 to-indigo-700 dark:from-blue-700 dark:to-indigo-800",
  "web-developer":
    "from-violet-600 to-purple-700 dark:from-violet-700 dark:to-purple-800",
};

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.shortTitle} — Muhammad Farhan Younas`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  const Body = getCaseStudyBody(slug);
  if (!project || !Body) notFound();

  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const prev = index > 0 ? PROJECTS[index - 1] : undefined;
  const next =
    index >= 0 && index < PROJECTS.length - 1
      ? PROJECTS[index + 1]
      : undefined;
  const isPlaceholder = (url: string) => url === "#";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
      >
        <ArrowLeft className="size-4" /> All projects
      </Link>

      {/* Cover */}
      <div
        className={cn(
          "mt-6 flex h-44 items-center justify-center rounded-xl bg-gradient-to-br",
          TRACK_GRADIENT[project.track]
        )}
      >
        {TRACK_ICON[project.track]}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Badge variant="secondary">{TRACK_LABELS[project.track]}</Badge>
        <Badge
          variant={project.status === "coming-soon" ? "outline" : "default"}
        >
          {project.status === "in-progress"
            ? "In progress"
            : project.status === "completed"
              ? "Completed"
              : "Coming soon"}
        </Badge>
      </div>

      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
        {project.title}
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
        {project.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <Badge key={t} variant="secondary">
            {t}
          </Badge>
        ))}
      </div>

      {project.status === "coming-soon" && (
        <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <strong>Coming soon.</strong> This project has not been built yet —
          the case study below is the plan for it. Results, screenshots and
          links appear here once the build is done. Nothing on this page is
          finished work.
        </div>
      )}

      <div className="mt-2">
        <Body />
      </div>

      {/* GitHub + live demo */}
      <div className="mt-10 flex flex-wrap gap-3 border-t border-zinc-200 pt-8 dark:border-zinc-800">
        <Button
          asChild={!isPlaceholder(project.githubUrl)}
          disabled={isPlaceholder(project.githubUrl)}
          title={
            isPlaceholder(project.githubUrl)
              ? "GitHub repo — coming soon"
              : "View on GitHub"
          }
        >
          {isPlaceholder(project.githubUrl) ? (
            <span>
              <Github /> GitHub
            </span>
          ) : (
            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              <Github /> GitHub
            </a>
          )}
        </Button>
        <Button
          variant="outline"
          asChild={!isPlaceholder(project.liveUrl)}
          disabled={isPlaceholder(project.liveUrl)}
          title={
            isPlaceholder(project.liveUrl)
              ? "Live demo — coming soon"
              : "Open live demo"
          }
        >
          {isPlaceholder(project.liveUrl) ? (
            <span>
              <ExternalLink /> Live demo
            </span>
          ) : (
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              <ExternalLink /> Live demo
            </a>
          )}
        </Button>
      </div>

      {/* Previous / Next */}
      <nav
        aria-label="Other projects"
        className="mt-10 grid grid-cols-1 gap-3 border-t border-zinc-200 pt-8 sm:grid-cols-2 dark:border-zinc-800"
      >
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="group rounded-xl border border-zinc-200 p-4 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
          >
            <span className="flex items-center gap-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <ArrowLeft className="size-3.5" /> Previous project
            </span>
            <span className="mt-1 block font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400">
              {prev.shortTitle}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/projects/${next.slug}`}
            className="group rounded-xl border border-zinc-200 p-4 text-right hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
          >
            <span className="flex items-center justify-end gap-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Next project <ArrowRight className="size-3.5" />
            </span>
            <span className="mt-1 block font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400">
              {next.shortTitle}
            </span>
          </Link>
        )}
      </nav>
    </div>
  );
}
