import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import type { ClientProject } from "@/lib/client-projects";

/**
 * Static card for a delivered client project. Same card shell as
 * ProjectCard (cover, badges, body) but no case-study, live-demo
 * or GitHub links — client work is shown anonymised, with no links out.
 * The cover is a real representative photo (local file under public/),
 * with a top scrim so the badges stay readable on the photo.
 */
export function ClientProjectCard({ project }: { project: ClientProject }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      {/* Cover: representative photo. */}
      <div className="relative h-40">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
        <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/45 via-black/10 to-transparent" />
        <span className="absolute left-3 top-3">
          <Badge variant="secondary">Data Engineer</Badge>
        </span>
        <span className="absolute right-3 top-3">
          <Badge variant="outline" className="border-white/70 bg-black/25 text-white">
            Delivered
          </Badge>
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
