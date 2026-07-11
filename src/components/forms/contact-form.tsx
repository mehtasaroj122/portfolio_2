"use client";

import { CheckCircle2, Clipboard, Send, XCircle } from "lucide-react";
import { useState } from "react";
import { contact } from "@/data/contact";
import { profile } from "@/data/profile";

type FormState =
  | { status: "idle"; message: string }
  | { status: "loading"; message: string }
  | { status: "success"; message: string }
  | { status: "error"; message: string }
  | { status: "setup"; message: string };

export function ContactForm() {
  const [state, setState] = useState<FormState>({ status: "idle", message: "" });
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setState({ status: "loading", message: "Checking message details" });

    try {
      const response = await fetch(contact.formEndpoint, {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as { message?: string; setup?: string };

      if (response.ok) {
        setState({
          status: "success",
          message: result.message ?? "Message submitted successfully.",
        });
        form.reset();
        return;
      }

      if (response.status === 501) {
        setState({
          status: "setup",
          message: result.setup ?? contact.setupNote,
        });
        return;
      }

      setState({
        status: "error",
        message: result.message ?? "Please check the form and try again.",
      });
    } catch {
      setState({
        status: "error",
        message: "The contact endpoint could not be reached. Please use the email link instead.",
      });
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  const isBusy = state.status === "loading";

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-xl border border-border bg-surface p-5 shadow-soft sm:p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-primary">
          Name
          <input
            required
            className="field"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            minLength={2}
            maxLength={80}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-primary">
          Email
          <input
            required
            className="field"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            maxLength={120}
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium text-primary">
        Opportunity type
        <select className="field" name="type" defaultValue="Internship or job">
          <option>Internship or job</option>
          <option>Freelance project</option>
          <option>Collaboration</option>
          <option>General message</option>
        </select>
      </label>
      <label className="hidden" aria-hidden="true">
        Company website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="grid gap-2 text-sm font-medium text-primary">
        Message
        <textarea
          required
          className="field min-h-36 resize-y"
          name="message"
          minLength={20}
          maxLength={1600}
          placeholder="Tell Saroj what you would like to build or discuss."
        />
      </label>

      <div aria-live="polite" className="min-h-7">
        {state.message ? (
          <div
            className={`flex gap-2 rounded-lg border p-3 text-sm leading-6 ${
              state.status === "success"
                ? "border-accent/40 bg-soft text-primary"
                : state.status === "setup"
                  ? "border-border bg-background text-secondary"
                  : "border-red-500/40 bg-red-500/10 text-primary"
            }`}
          >
            {state.status === "success" ? (
              <CheckCircle2 className="mt-0.5 shrink-0 text-accent" aria-hidden="true" size={18} />
            ) : state.status === "error" ? (
              <XCircle className="mt-0.5 shrink-0 text-red-400" aria-hidden="true" size={18} />
            ) : null}
            <span>{state.message}</span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-semibold text-primary transition hover:border-accent/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <Clipboard aria-hidden="true" size={17} />
          {copied ? "Email copied" : "Copy email"}
        </button>
        <button
          type="submit"
          disabled={isBusy}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-accent bg-accent px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-70"
        >
          <Send aria-hidden="true" size={17} />
          {isBusy ? "Checking" : "Send message"}
        </button>
      </div>
      <p className="text-sm text-secondary">
        Prefer email? Use{" "}
        <a
          className="font-semibold text-accent underline-offset-4 hover:underline"
          href={`mailto:${profile.email}`}
        >
          {profile.email}
        </a>
        .
      </p>
    </form>
  );
}
