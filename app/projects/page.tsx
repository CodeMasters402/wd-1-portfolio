"use client";

import * as React from "react";
import { LayoutGrid, Orbit, Search, SearchX } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { SpiralGallery } from "@/components/spiral-gallery";
import { ClientProjectCard } from "@/components/client-project-card";
import { CLIENT_PROJECTS } from "@/lib/client-projects";
import { Button } from "@/components/ui/button";
import { PROJECTS, TRACK_LABELS, type Track } from "@/lib/projects";
import { cn } from "@/lib/utils";

type Filter = "all" | Track;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "data-analyst", label: TRACK_LABELS["data-analyst"] },
  { value: "data-engineer", label: TRACK_LABELS["data-engineer"] },
  { value: "web-developer", label: TRACK_LABELS["web-developer"] },
];

export default function ProjectsPage() {
  const [filter, setFilter] = React.useState<Filter>("all");
  const [query, setQuery] = React.useState("");
  const [view, setView] = React.useState<"spiral" | "grid">("spiral");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      if (filter !== "all" && project.track !== filter) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.shortTitle,
        project.summary,
        ...project.tech,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, query]);

  const countFor = (value: Filter) =>
    value === "all"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.track === value).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        All projects
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
        Fifteen projects across data analysis, data engineering and web
        development — built one at a time, in the open. The portfolio site
        itself is project one; the rest follow in order.
      </p>

      {/* Filter tabs */}
      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter by track">
        {FILTERS.map((f) => (
          <Button
            key={f.value}
            variant={filter === f.value ? "default" : "outline"}
            size="sm"
            role="tab"
            aria-selected={filter === f.value}
            onClick={() => setFilter(f.value)}
            className={cn(filter === f.value && "pointer-events-none")}
          >
            {f.label} ({countFor(f.value)})
          </Button>
        ))}
      </div>

      {/* Search */}
      <div className="relative mt-4 max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title or technology…"
          aria-label="Search projects"
          className="h-10 w-full rounded-md border border-zinc-300 bg-white pl-9 pr-3 text-sm outline-none placeholder:text-zinc-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-zinc-600 dark:text-zinc-400" aria-live="polite">
          Showing {filtered.length} of {PROJECTS.length} projects
        </p>
        <div className="flex gap-2" aria-label="Project layout">
          <Button
            type="button"
            variant={view === "spiral" ? "default" : "outline"}
            size="sm"
            aria-pressed={view === "spiral"}
            onClick={() => setView("spiral")}
          >
            <Orbit />
            Spiral
          </Button>
          <Button
            type="button"
            variant={view === "grid" ? "default" : "outline"}
            size="sm"
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
          >
            <LayoutGrid />
            Grid
          </Button>
        </div>
      </div>

      {filtered.length > 0 ? (
        view === "spiral" ? (
          <div className="mt-4">
            <SpiralGallery
              projects={filtered}
              label="All portfolio projects spiral gallery"
            />
          </div>
        ) : (
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )
      ) : (
        <div className="mt-4 flex flex-col items-center rounded-xl border border-dashed border-zinc-300 px-6 py-16 text-center dark:border-zinc-700">
          <SearchX className="size-10 text-zinc-400" />
          <h2 className="mt-4 text-lg font-semibold">No projects found</h2>
          <p className="mt-1 max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
            Nothing matches “{query}”
            {filter !== "all" ? ` in ${TRACK_LABELS[filter]}` : ""}. Try a
            different search or clear the filters.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-5"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
          >
            Clear search and filters
          </Button>
        </div>
      )}

      {/* Client Projects — delivered work, shown anonymised. Kept separate
          from the 15-project program above: no filters, no case studies. */}
      <section className="mt-16 border-t border-zinc-200 pt-10 dark:border-zinc-800">
        <h2 className="text-2xl font-bold tracking-tight">Client Projects</h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          Delivered client work — real catalogues, built and handed over as
          clean data files. Client names and details are kept private.
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {CLIENT_PROJECTS.map((project) => (
            <ClientProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
