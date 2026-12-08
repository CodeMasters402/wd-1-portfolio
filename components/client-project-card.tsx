import { Database } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ClientProject } from "@/lib/client-projects";

/**
 * Static card for a delivered client project. Same card shell as
 * ProjectCard (gradient cover, badges, body) but no case-study, live-demo
 * or GitHub links — client work is shown anonymised, with no links out.
 */
export function ClientProjectCard({ project }: { project: ClientProject }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      {/* Cover: data-engineer gradient, matching ProjectCard's track cover. */}
      <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-700 dark:from-blue-700 dark:to-indigo-800">
        <Database className="size-10 text-white/90" />
        <span className="absolute left-3 top-3">
          <Badge variant="secondary">Data Engineer</Badge>
        </span>
        <span className="absolute right-3 top-3">
          <Badge variant="outline">Delivered</Badge>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold leading-snug">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {project.body}
        </p>

        <p className="mt-4 text-sm font-medium">{project.scope}</p>

        <p className="mt-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
          <span className="font-medium text-zinc-600 dark:text-zinc-300">
            {project.sourcesLabel}:{" "}
          </span>
          {project.sources.join(", ")}
        </p>
      </div>
    </article>
  );
}
