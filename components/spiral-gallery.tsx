"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

interface SpiralGalleryProps {
  projects: Project[];
  label: string;
  autoPlay?: boolean;
}

function circularOffset(index: number, active: number, total: number) {
  let offset = index - active;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

export function SpiralGallery({
  projects,
  label,
  autoPlay = true,
}: SpiralGalleryProps) {
  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [interacting, setInteracting] = React.useState(false);
  const [viewportWidth, setViewportWidth] = React.useState(1024);
  const dragStart = React.useRef<number | null>(null);
  const projectKey = projects.map((project) => project.slug).join("|");

  React.useEffect(() => {
    setActive(0);
  }, [projectKey]);

  React.useEffect(() => {
    const updateWidth = () => setViewportWidth(window.innerWidth);
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const move = React.useCallback(
    (direction: 1 | -1) => {
      setActive((current) =>
        projects.length
          ? (current + direction + projects.length) % projects.length
          : 0
      );
    },
    [projects.length]
  );

  React.useEffect(() => {
    if (!autoPlay || paused || interacting || projects.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => move(1), 4200);
    return () => window.clearInterval(timer);
  }, [autoPlay, interacting, move, paused, projects.length]);

  if (!projects.length) return null;

  const isMobile = viewportWidth < 640;
  const spacing = isMobile ? 112 : viewportWidth < 1024 ? 168 : 218;
  const visibleDistance = isMobile ? 2 : 3;
  const activeProject = projects[active];

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={() => setInteracting(false)}
    >
      <div
        className="relative h-[650px] touch-pan-y overflow-hidden rounded-[2rem] border border-blue-100 bg-[radial-gradient(circle_at_50%_42%,rgba(59,130,246,0.16),transparent_34%),linear-gradient(145deg,rgba(239,246,255,0.95),rgba(255,255,255,0.72)_48%,rgba(245,243,255,0.95))] shadow-inner outline-none dark:border-zinc-800 dark:bg-[radial-gradient(circle_at_50%_42%,rgba(59,130,246,0.22),transparent_36%),linear-gradient(145deg,rgba(24,24,27,0.98),rgba(9,9,11,0.92)_52%,rgba(30,27,75,0.72))] sm:h-[690px]"
        style={{ perspective: "1400px" }}
        onPointerDown={(event) => {
          dragStart.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (dragStart.current === null) return;
          const distance = event.clientX - dragStart.current;
          dragStart.current = null;
          if (Math.abs(distance) > 48) move(distance < 0 ? 1 : -1);
        }}
        onPointerCancel={() => {
          dragStart.current = null;
        }}
      >
        {/* Decorative orbit rings behind the project helix. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[430px] w-[920px] max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-6 rounded-[50%] border border-dashed border-blue-300/50 dark:border-blue-500/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[330px] w-[760px] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-3 rounded-[50%] border border-violet-300/40 dark:border-violet-500/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[560px] max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-[50%] border border-emerald-300/35 dark:border-emerald-500/20"
        />

        <p className="absolute left-1/2 top-5 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/75 px-3 py-1 text-xs font-medium text-zinc-600 shadow-sm backdrop-blur dark:bg-zinc-900/75 dark:text-zinc-300">
          Drag, use the arrows, or tap a side project
        </p>

        <div
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          {projects.map((project, index) => {
            const offset = circularOffset(index, active, projects.length);
            const distance = Math.abs(offset);
            const isActive = offset === 0;
            const isVisible = distance <= visibleDistance;

            return (
              <div
                key={project.slug}
                className="absolute left-1/2 top-1/2 w-[min(350px,82vw)] will-change-transform"
                style={{
                  zIndex: 20 - distance,
                  opacity: isVisible ? 1 - distance * 0.17 : 0,
                  pointerEvents: isVisible ? "auto" : "none",
                  transform: [
                    "translate(-50%, -50%)",
                    `translate3d(${offset * spacing}px, ${offset * 34}px, ${-distance * 165}px)`,
                    `rotateY(${-offset * 31}deg)`,
                    `rotateZ(${offset * 2.4}deg)`,
                    `scale(${1 - distance * 0.065})`,
                  ].join(" "),
                  transition:
                    "transform 720ms cubic-bezier(0.22, 1, 0.36, 1), opacity 520ms ease",
                }}
              >
                <div
                  className={cn(
                    "relative rounded-xl transition-shadow duration-500",
                    isActive
                      ? "shadow-[0_28px_70px_rgba(37,99,235,0.28)] ring-2 ring-blue-500/70"
                      : "shadow-[0_18px_45px_rgba(15,23,42,0.18)]"
                  )}
                >
                  <div aria-hidden={!isActive} inert={!isActive ? true : undefined}>
                    <ProjectCard project={project} />
                  </div>
                  {!isActive && isVisible && (
                    <button
                      type="button"
                      tabIndex={-1}
                      aria-label={`Show ${project.shortTitle}`}
                      className="absolute inset-0 z-10 cursor-pointer rounded-xl bg-transparent"
                      onClick={() => setActive(index)}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center gap-3">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => move(-1)}
            aria-label="Previous project"
          >
            <ChevronLeft />
          </Button>
          <div className="min-w-44 text-center" aria-live="polite">
            <p className="text-sm font-semibold">{activeProject.shortTitle}</p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {active + 1} of {projects.length}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => move(1)}
            aria-label="Next project"
          >
            <ChevronRight />
          </Button>
          {autoPlay && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? "Resume automatic rotation" : "Pause automatic rotation"}
            >
              {paused ? <Play /> : <Pause />}
            </Button>
          )}
        </div>

        <div className="flex max-w-full flex-wrap justify-center gap-1.5" aria-label="Choose project">
          {projects.map((project, index) => (
            <button
              key={project.slug}
              type="button"
              aria-label={`Show ${project.shortTitle}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => setActive(index)}
              className={cn(
                "h-2 rounded-full transition-all",
                index === active
                  ? "w-7 bg-blue-600 dark:bg-blue-400"
                  : "w-2 bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-700 dark:hover:bg-zinc-600"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
