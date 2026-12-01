import type { MDXComponents } from "mdx/types";

/**
 * Shared MDX element styling for case-study bodies. Keeps the MDX files
 * plain Markdown — no per-file classNames.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: (props) => (
      <h2
        className="mt-10 scroll-mt-24 text-2xl font-bold tracking-tight first:mt-0"
        {...props}
      />
    ),
    h3: (props) => (
      <h3 className="mt-8 text-lg font-semibold" {...props} />
    ),
    p: (props) => (
      <p className="mt-4 leading-relaxed text-zinc-700 dark:text-zinc-300" {...props} />
    ),
    ul: (props) => (
      <ul
        className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-zinc-700 dark:text-zinc-300"
        {...props}
      />
    ),
    ol: (props) => (
      <ol
        className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed text-zinc-700 dark:text-zinc-300"
        {...props}
      />
    ),
    a: (props) => (
      <a
        className="font-medium text-blue-600 underline underline-offset-2 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        {...props}
      />
    ),
    strong: (props) => <strong className="font-semibold text-zinc-900 dark:text-zinc-100" {...props} />,
    code: (props) => (
      <code
        className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
        {...props}
      />
    ),
    ...components,
  };
}
