import type { Metadata } from "next";
import { Download, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Resume — Muhammad Farhan Younas",
  description:
    "Resume of Muhammad Farhan Younas, Data Engineer & Project Manager. Founder of CodeMasters, freelancing on Fiverr since 2021.",
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="border-b-2 border-zinc-900 pb-2 text-xl font-bold tracking-wide dark:border-zinc-100">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Muhammad Farhan Younas
        </h1>
        <p className="mt-2 text-lg font-medium text-blue-600 dark:text-blue-400">
          Data Engineer &amp; Project Manager
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          <li className="flex items-center gap-1.5">
            <Phone className="size-4" /> +92 316 4464582
          </li>
          <li className="flex items-center gap-1.5">
            <Mail className="size-4" />
            <a
              href="mailto:codemasters402@gmail.com"
              className="hover:underline"
            >
              codemasters402@gmail.com
            </a>
          </li>
          <li className="flex items-center gap-1.5">
            <MapPin className="size-4" /> Lahore, Pakistan
          </li>
          <li className="flex items-center gap-1.5">
            <Linkedin className="size-4" />
            <a
              href="https://www.linkedin.com/in/muhammad-farhan-younas-131976451"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              LinkedIn
            </a>
          </li>
          <li className="flex items-center gap-1.5">
            <Github className="size-4" />
            <a
              href="https://github.com/CodeMasters402"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              GitHub
            </a>
          </li>
        </ul>
        <div className="mt-6">
          <Button asChild>
            <a href="/cv.pdf" download="Muhammad-Farhan-Younas-CV.pdf">
              <Download /> Download CV (PDF)
            </a>
          </Button>
        </div>
      </header>

      <Section title="Professional Summary">
        <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
          Data Engineer and Project Manager. As Founder of CodeMasters, I lead
          a team of developers, analysts and engineers — scoping, planning and
          delivering every project end to end. Specialised in large-scale data
          extraction and pipelines, with catalogues of tens of thousands of
          products delivered as clean Excel/CSV for retail, real estate and
          e-commerce clients. Rated 4.9 stars from 153 reviews on one Fiverr
          profile and Level 2 seller at 4.8 stars on the other.
        </p>
      </Section>

      <Section title="Professional Experience">
        <div className="space-y-8">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-semibold">
                Founder &amp; Project Manager — CodeMasters
              </h3>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">
                2023 — Present
              </span>
            </div>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Data engineering team — website development, data engineering,
              data analysis, web scraping
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-zinc-700 dark:text-zinc-300">
              <li>
                Lead a team of developers, analysts and engineers delivering
                for international clients.
              </li>
              <li>
                Own projects end to end: requirements, fixed-price quoting,
                schedule, updates, handover.
              </li>
              <li>
                Run need-based outreach with custom proposals and free samples
                as proof of work.
              </li>
              <li>
                Delivery standard: prove a sample on the live source first;
                verify every total two ways.
              </li>
            </ul>
          </div>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-semibold">
                Freelance Data Engineer &amp; Web Developer — Fiverr
              </h3>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">
                Nov 2021 — Present
              </span>
            </div>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Profiles: farhanyounas402 (4.9 stars, 153 reviews) and
              code_masters402 (Level 2 seller, 4.8 stars)
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-zinc-700 dark:text-zinc-300">
              <li>
                Scraping and extraction for e-commerce, real estate and
                product catalogues — clean Excel/CSV delivery.
              </li>
              <li>
                Also: CRM/ERP, WordPress/Shopify, WooCommerce scraping,
                Flutter / React Native — ten active listings.
              </li>
              <li>
                Repeat clients on staged deliveries: each site or dataset
                complete before the next begins.
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section title="Selected Client Deliveries">
        <dl className="space-y-4">
          <div>
            <dt className="font-semibold">SalonCentric (retail)</dt>
            <dd className="mt-1 leading-relaxed text-zinc-700 dark:text-zinc-300">
              Product photography for 29,397 products — $120 + $30 tip.
              Follow-on 3,554-product job priced at $750.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">David Austin Roses</dt>
            <dd className="mt-1 leading-relaxed text-zinc-700 dark:text-zinc-300">
              Full scrape: 911 products with images and descriptions. Similar
              deliveries for Crocus and Gardening Express.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Reelly (real estate)</dt>
            <dd className="mt-1 leading-relaxed text-zinc-700 dark:text-zinc-300">
              2,097 UAE off-plan projects from Reelly.AI into structured data
              — $180, delivered complete.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Garden catalogues</dt>
            <dd className="mt-1 leading-relaxed text-zinc-700 dark:text-zinc-300">
              Four sites counted and sampled — Burncoose 4,087, Edulis 1,145,
              Big Plant Nursery 685, Woottens ~610 — ~6,527 plants total.
            </dd>
          </div>
        </dl>
      </Section>

      <Section title="Technical Skills">
        <dl className="space-y-3 leading-relaxed">
          <div className="grid gap-1 sm:grid-cols-[180px_1fr]">
            <dt className="font-semibold">Languages &amp; data</dt>
            <dd className="text-zinc-700 dark:text-zinc-300">
              Python, SQL, JavaScript, HTML, CSS, Microsoft Excel, CSV / JSON
            </dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[180px_1fr]">
            <dt className="font-semibold">Data engineering</dt>
            <dd className="text-zinc-700 dark:text-zinc-300">
              ETL pipeline design, data modelling, data warehousing basics,
              database design, data migration, data quality, validation and
              deduplication, API integration, workflow automation, Docker
            </dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[180px_1fr]">
            <dt className="font-semibold">Extraction tools</dt>
            <dd className="text-zinc-700 dark:text-zinc-300">
              Playwright, Selenium, custom Python scrapers, Streamlit
              dashboards
            </dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[180px_1fr]">
            <dt className="font-semibold">Project &amp; team</dt>
            <dd className="text-zinc-700 dark:text-zinc-300">
              Agile delivery, sprint planning, task delegation, stakeholder
              management, resource and timeline planning, risk management,
              mentoring, quality review, remote team coordination
            </dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[180px_1fr]">
            <dt className="font-semibold">Platforms</dt>
            <dd className="text-zinc-700 dark:text-zinc-300">
              Shopify, WooCommerce, WordPress, Fiverr, LinkedIn, GitHub
            </dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[180px_1fr]">
            <dt className="font-semibold">Development</dt>
            <dd className="text-zinc-700 dark:text-zinc-300">
              Websites, e-commerce stores, CRM/ERP, Flutter and React Native
              apps
            </dd>
          </div>
        </dl>
      </Section>

      <Section title="Education">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-semibold">BS Software Engineering</h3>
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            2021 — 2025
          </span>
        </div>
        <p className="mt-1 text-zinc-700 dark:text-zinc-300">
          Lahore Garrison University, Lahore, Pakistan
        </p>
      </Section>

      <Section title="Languages">
        <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
          English — professional working proficiency · Urdu — native
        </p>
      </Section>

      <Section title="Availability">
        <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
          Available for remote data engineering and project delivery work.
        </p>
        <div className="mt-6">
          <Button asChild>
            <a href="/cv.pdf" download="Muhammad-Farhan-Younas-CV.pdf">
              <Download /> Download CV (PDF)
            </a>
          </Button>
        </div>
      </Section>
    </div>
  );
}
