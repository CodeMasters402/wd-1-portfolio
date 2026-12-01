"use client";

import * as React from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

type FormState =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "not-configured" }
  | { kind: "error"; message: string };

export default function ContactPage() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [state, setState] = React.useState<FormState>({ kind: "idle" });
  const [errors, setErrors] = React.useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  const inputClass =
    "w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-blue-400";
  const labelClass = "mb-1.5 block text-sm font-medium";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (name.trim().length < 2) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      nextErrors.email = "Please enter a valid email address.";
    if (message.trim().length < 10)
      nextErrors.message = "Please write at least a sentence or two.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        configured?: boolean;
        error?: string;
      };
      if (res.status === 503 || data.configured === false) {
        setState({ kind: "not-configured" });
      } else if (res.ok && data.ok) {
        setState({ kind: "sent" });
      } else {
        setState({
          kind: "error",
          message:
            data.error ?? "Something went wrong sending your message.",
        });
      }
    } catch {
      setState({
        kind: "error",
        message: "Could not reach the server. Please try email instead.",
      });
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Contact</h1>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        If your business needs data from the web — a catalogue, a price
        tracker, a lead list — tell me what you need and I&apos;ll give you a
        straight answer.
      </p>

      {state.kind === "sent" ? (
        <div className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-900 dark:bg-emerald-950/40">
          <h2 className="font-semibold text-emerald-900 dark:text-emerald-200">
            Message sent — thank you.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-emerald-800 dark:text-emerald-300">
            I&apos;ll get back to you at {email}. If you don&apos;t hear from
            me within a couple of working days, email me directly at{" "}
            <a
              href="mailto:codemasters402@gmail.com"
              className="font-medium underline"
            >
              codemasters402@gmail.com
            </a>
            .
          </p>
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          noValidate
          className="mt-8 space-y-5 rounded-xl border border-zinc-200 p-6 dark:border-zinc-800"
        >
          <div>
            <label htmlFor="contact-name" className={labelClass}>
              Your name
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
              placeholder="Your name"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className={labelClass}>
              Your email
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              placeholder="you@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-message" className={labelClass}>
              What do you need?
            </label>
            <textarea
              id="contact-message"
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={inputClass}
              placeholder="e.g. I need prices and stock for ~2,000 products from three supplier sites, updated weekly."
            />
            {errors.message && (
              <p className="mt-1 text-sm text-red-600">{errors.message}</p>
            )}
          </div>

          {state.kind === "not-configured" && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              <strong>Email sending isn&apos;t configured yet.</strong> The
              form is ready, but no email service key has been added, so your
              message wasn&apos;t sent. Please email me directly at{" "}
              <a
                href="mailto:codemasters402@gmail.com"
                className="font-medium underline"
              >
                codemasters402@gmail.com
              </a>{" "}
              instead.
            </div>
          )}
          {state.kind === "error" && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
              {state.message}
            </div>
          )}

          <Button
            type="submit"
            size="lg"
            disabled={state.kind === "sending"}
            className="w-full sm:w-auto"
          >
            <Send />
            {state.kind === "sending" ? "Sending…" : "Send message"}
          </Button>
        </form>
      )}

      <div className="mt-8 flex flex-wrap gap-3 text-sm">
        <Button variant="outline" asChild>
          <a href="mailto:codemasters402@gmail.com">
            <Mail /> codemasters402@gmail.com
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
    </div>
  );
}
