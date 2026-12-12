/**
 * Architecture diagram for the WD-1 case study. Pure CSS boxes and arrows —
 * no fake infrastructure. The Resend node is labelled honestly: the form
 * route exists, but no API key is configured yet.
 */
export function ArchitectureDiagram() {
  const box =
    "rounded-lg border border-zinc-200 bg-white px-4 py-3 text-center text-sm dark:border-zinc-800 dark:bg-zinc-900";
  const arrow = (
    <div aria-hidden className="flex justify-center py-1 text-zinc-400">
      ↓
    </div>
  );

  return (
    <figure className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="mx-auto max-w-md">
        <div className={box}>
          <span className="font-semibold">Visitor</span>
          <span className="block text-xs text-zinc-500 dark:text-zinc-400">
            Recruiter or client, on any device
          </span>
        </div>
        {arrow}
        <div className={box}>
          <span className="font-semibold">Vercel</span>
          <span className="block text-xs text-zinc-500 dark:text-zinc-400">
            Hosting (planned)
          </span>
        </div>
        {arrow}
        <div className={box}>
          <span className="font-semibold">Next.js 15 App Router</span>
          <span className="block text-xs text-zinc-500 dark:text-zinc-400">
            TypeScript · Tailwind CSS · statically rendered pages
          </span>
        </div>
        {arrow}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className={box}>
            <span className="font-semibold">MDX case studies</span>
            <span className="block text-xs text-zinc-500 dark:text-zinc-400">
              One file per project
            </span>
          </div>
          <div className={box}>
            <span className="font-semibold">lib/projects.ts</span>
            <span className="block text-xs text-zinc-500 dark:text-zinc-400">
              All 14 projects, one source of truth
            </span>
          </div>
          <div className={box}>
            <span className="font-semibold">Contact form</span>
            <span className="block text-xs text-zinc-500 dark:text-zinc-400">
              API route → Resend
            </span>
          </div>
        </div>
        {arrow}
        <div className={box}>
          <span className="font-semibold">Resend</span>
          <span className="block text-xs text-zinc-500 dark:text-zinc-400">
            Email sending — not configured yet (no API key)
          </span>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-xs text-zinc-500 dark:text-zinc-400">
        How this site is put together — no other services are involved.
      </figcaption>
    </figure>
  );
}
