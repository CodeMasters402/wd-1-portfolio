import Link from "next/link";
import { BarChart3, Database, ExternalLink, Github, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TRACK_LABELS, type Project, type Track } from "@/lib/projects";
import { cn } from "@/lib/utils";

const TRACK_ICON: Record<Track, React.ReactNode> = {
  "data-analyst": <BarChart3 className="size-10 text-white/90" />,
  "data-engineer": <Database className="size-10 text-white/90" />,
  "web-developer": <Globe className="size-10 text-white/90" />,
};

const TRACK_GRADIENT: Record<Track, string> = {
  "data-analyst":
    "from-emerald-600 to-teal-700 dark:from-emerald-700 dark:to-teal-800",
  "data-engineer":
    "from-blue-600 to-indigo-700 dark:from-blue-700 dark:to-indigo-800",
  "web-developer":
    "from-violet-600 to-purple-700 dark:from-violet-700 dark:to-purple-800",
};

export function ProjectCard({ project }: { project: Project }) {
  const isPlaceholder = (url: string) => url === "#";

  return (
    <article
      id={project.slug}
      className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
    >
      {/* Cover: gradient + track icon. Real screenshots are added when each
          project is built; no fake screenshots are used. */}
      <div
        className={cn(
          "relative flex h-40 items-center justify-center bg-gradient-to-br",
          TRACK_GRADIENT[project.track]
        )}
      >
        {TRACK_ICON[project.track]}
        <span className="absolute left-3 top-3">
          <Badge variant="secondary">{TRACK_LABELS[project.track]}</Badge>
        </span>
        <span className="absolute right-3 top-3">
          <Badge variant={project.status === "coming-soon" ? "outline" : "default"}>
            {project.status === "in-progress"
              ? "In progress"
              : project.status === "completed"
                ? "Completed"
                : "Coming soon"}
          </Badge>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold leading-snug">
          {project.shortTitle}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <Badge key={t} variant="secondary">
              {t}
            </Badge>
          ))}
        </div>

        <div className="mt-5 flex gap-2">
          <Button
            variant="outline"
            size="sm"
            asChild
            className="flex-1"
            title={`Read the ${project.shortTitle} case study`}
          >
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`Case study for ${project.shortTitle}`}
            >
              Case study
            </Link>
          </Button>
          <Button
            variant="outline"
            size="sm"
            asChild
            className="flex-1"
            title={
              isPlaceholder(project.liveUrl)
                ? "Live demo — coming soon"
                : "Open live demo"
            }
          >
            <a
              href={isPlaceholder(project.liveUrl) ? undefined : project.liveUrl}
              onClick={
                isPlaceholder(project.liveUrl)
                  ? (e) => e.preventDefault()
                  : undefined
              }
              aria-disabled={isPlaceholder(project.liveUrl)}
            >
              <ExternalLink />
              Live demo
            </a>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            asChild
            title={
              isPlaceholder(project.githubUrl)
                ? "GitHub repo — coming soon"
                : "View on GitHub"
            }
          >
            <a
              href={isPlaceholder(project.githubUrl) ? undefined : project.githubUrl}
              onClick={
                isPlaceholder(project.githubUrl)
                  ? (e) => e.preventDefault()
                  : undefined
              }
              aria-disabled={isPlaceholder(project.githubUrl)}
              aria-label={`GitHub for ${project.shortTitle}`}
            >
              <Github />
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}
