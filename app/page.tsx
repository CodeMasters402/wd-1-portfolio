"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ClipboardList,
  Code2,
  Download,
  Mail,
  PackageCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { FEATURED_PROJECTS } from "@/lib/projects";

const SKILL_GROUPS: { title: string; skills: string[] }[] = [
  {
    title: "Data Analysis",
    skills: ["SQL", "Python", "pandas", "Excel", "Statistics", "A/B Testing"],
  },
  {
    title: "Data Engineering",
    skills: [
      "Python",
      "ETL Pipelines",
      "PostgreSQL",
      "Airflow",
      "dbt",
      "Docker",
    ],
  },
  {
    title: "Web Development",
    skills: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Node.js"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Playwright", "Streamlit", "VS Code", "Vercel"],
  },
];

const STATS: { value: string; label: string }[] = [
  { value: "150+", label: "Fiverr reviews" },
  { value: "4.9★", label: "average rating" },
  { value: "29,397", label: "product photos delivered" },
  { value: "8,729", label: "products in the largest catalogue" },
];

const HOW_I_WORK: { icon: React.ReactNode; title: string; text: string }[] = [
  {
    icon: <ClipboardList className="size-6 text-blue-600 dark:text-blue-400" />,
    title: "1. Scope first",
    text: "What data, what fields, how often. A clear brief means a clean file.",
  },
  {
    icon: <Code2 className="size-6 text-blue-600 dark:text-blue-400" />,
    title: "2. Build in the open",
    text: "Small steps, tested as I go, so there are no surprises at handover.",
  },
  {
    icon: <PackageCheck className="size-6 text-blue-600 dark:text-blue-400" />,
    title: "3. Deliver clean files",
    text: "Checked, deduplicated and documented — ready for your team to use.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Data Engineer &amp; Project Manager
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Muhammad Farhan Younas
            </h1>
            <p className="mt-3 text-lg font-medium text-zinc-700 dark:text-zinc-300">
              Data Analyst · Data Engineer · Web Developer
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              I&apos;m a data engineer and project manager from Lahore, and
              founder of CodeMasters. I help businesses get their data out of
              the web and into clean, usable files — catalogues, listings,
              prices and leads, delivered on schedule.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href="/projects">
                  View Projects
                  <ArrowRight />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="/cv.pdf" download="Muhammad-Farhan-Younas-CV.pdf">
                  <Download />
                  Download CV
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mx-auto w-full max-w-xs"
          >
            <div className="overflow-hidden rounded-2xl border border-zinc-200 shadow-lg dark:border-zinc-800">
              <Image
                src="/photo.jpg"
                alt="Muhammad Farhan Younas"
                width={480}
                height={600}
                className="aspect-[4/5] w-full object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>

        {/* Stats — real delivered numbers only */}
        <motion.dl
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-14 grid grid-cols-2 gap-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900 sm:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-2xl font-bold sm:text-3xl">{s.value}</dd>
              <dd className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 sm:text-sm">
                {s.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight">Skills</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <h3 className="font-semibold">{group.title}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured projects */}
      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold tracking-tight">
            Featured projects
          </h2>
          <Button variant="ghost" asChild>
            <Link href="/projects">
              All 14 projects
              <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* How I work */}
      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight">How I work</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {HOW_I_WORK.map((step) => (
            <div
              key={step.title}
              className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
            >
              {step.icon}
              <h3 className="mt-3 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="flex flex-col items-center gap-4 rounded-2xl bg-blue-600 px-6 py-10 text-center text-white dark:bg-blue-700">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Open to work – let&apos;s talk
          </h2>
          <p className="max-w-lg text-blue-100">
            If your business needs data from the web — a catalogue, a price
            tracker, a lead list — tell me what you need and I&apos;ll give
            you a straight answer.
          </p>
          <Button
            size="lg"
            variant="secondary"
            asChild
            className="bg-white text-blue-700 hover:bg-blue-50 dark:bg-white dark:text-blue-700"
          >
            <a href="/contact">
              <Mail />
              Contact
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
