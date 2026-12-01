import type { Metadata } from "next";
import Link from "next/link";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About — Muhammad Farhan Younas",
  description:
    "Data Engineer & Project Manager, founder of CodeMasters. BS Software Engineering, Lahore Garrison University. Freelancing on Fiverr since 2021.",
};

const TIMELINE = [
  {
    date: "Nov 2021",
    title: "Started freelancing on Fiverr",
    text: "Data engineering and web development — scraping and extraction for e-commerce, real estate and product catalogues, delivered as clean Excel/CSV.",
  },
  {
    date: "2023",
    title: "Founded CodeMasters",
    text: "A data engineering team delivering website development, data engineering, data analysis and web scraping for international clients.",
  },
  {
    date: "2025",
    title: "BS Software Engineering",
    text: "Lahore Garrison University, Lahore, Pakistan (2021–2025).",
  },
  {
    date: "Present",
    title: "Founder & Project Manager, CodeMasters",
    text: "Leading a team of developers, analysts and engineers — scoping, planning and delivering every project end to end.",
  },
];

const DELIVERIES = [
  {
    client: "SalonCentric (retail)",
    text: "Product photography for 29,397 products — $120 + $30 tip. Follow-on 3,554-product job priced at $750.",
  },
  {
    client: "David Austin Roses",
    text: "Full scrape: 911 products with images and descriptions. Similar deliveries for Crocus and Gardening Express.",
  },
  {
    client: "Reelly (real estate)",
    text: "2,097 UAE off-plan projects from Reelly.AI into structured data — $180, delivered complete.",
  },
  {
    client: "Garden catalogues",
    text: "Four sites counted and sampled — Burncoose 4,087, Edulis 1,145, Big Plant Nursery 685, Woottens ~610 — ~6,527 plants total.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">About</h1>
      <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
        Data Engineer &amp; Project Manager — Founder, CodeMasters
      </p>

      <section className="mt-8">
        <h2 className="text-2xl font-bold tracking-tight">Who I am</h2>
        <p className="mt-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
          I&apos;m a data engineer and project manager from Lahore, Pakistan.
          As founder of CodeMasters I lead a team of developers, analysts and
          engineers — scoping, planning and delivering every project end to
          end. I&apos;m specialised in large-scale data extraction and
          pipelines, with catalogues of tens of thousands of products
          delivered as clean Excel/CSV for retail, real estate and
          e-commerce clients.
        </p>
        <p className="mt-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
          My delivery standard is simple: prove a sample on the live source
          first, and verify every total two ways. It&apos;s why clients come
          back — repeat orders, delivered in stages, each site or dataset
          complete before the next begins. I&apos;m rated 4.9 stars from 153
          reviews on one Fiverr profile and a Level 2 seller at 4.8 stars on
          the other.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">Timeline</h2>
        <ol className="mt-6 space-y-6 border-l-2 border-zinc-200 pl-6 dark:border-zinc-800">
          {TIMELINE.map((item) => (
            <li key={item.date + item.title} className="relative">
              <span
                aria-hidden
                className="absolute -left-[31px] top-1.5 size-3 rounded-full bg-blue-600"
              />
              <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                {item.date}
              </p>
              <h3 className="mt-1 font-semibold">{item.title}</h3>
              <p className="mt-1 leading-relaxed text-zinc-700 dark:text-zinc-300">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">Education</h2>
        <div className="mt-4 rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
          <h3 className="font-semibold">BS Software Engineering</h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Lahore Garrison University, Lahore, Pakistan — 2021–2025
          </p>
        </div>
        <p className="mt-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
          Languages: English (professional working proficiency), Urdu
          (native).
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">
          Selected client deliveries
        </h2>
        <ul className="mt-4 space-y-4">
          {DELIVERIES.map((d) => (
            <li
              key={d.client}
              className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800"
            >
              <h3 className="font-semibold">{d.client}</h3>
              <p className="mt-1 leading-relaxed text-zinc-700 dark:text-zinc-300">
                {d.text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">
          What I&apos;m looking for
        </h2>
        <p className="mt-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
          I&apos;m available for remote data engineering and project delivery
          work — data engineering roles and project management roles where I
          can own delivery end to end, from scoping and quoting to handover.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/contact">
              <Mail /> Contact me
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <a href="/cv.pdf" download="Muhammad-Farhan-Younas-CV.pdf">
              <Download /> Download CV
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a
              href="https://www.linkedin.com/in/muhammad-farhan-younas-131976451"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin /> LinkedIn
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a
              href="https://github.com/CodeMasters402"
              target="_blank"
              rel="noreferrer"
            >
              <Github /> GitHub
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
