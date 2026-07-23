"use client";

import { useState } from "react";
import { ArrowRight, CheckIcon } from "./Icons";
import { site } from "@/lib/site";

type Role = "Plan sponsor" | "Financial advisor" | "Participant" | "Other";

const roles: Role[] = [
  "Plan sponsor",
  "Financial advisor",
  "Participant",
  "Other",
];

export default function ContactForm() {
  const [role, setRole] = useState<Role>("Plan sponsor");
  const [submitted, setSubmitted] = useState(false);

  const inputCls =
    "w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-navy placeholder:text-slate-soft/60 shadow-sm transition-colors focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/30";

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const company = String(data.get("company") ?? "");
    const message = String(data.get("message") ?? "");

    // Static site: no server. Compose a mailto so the message is never lost,
    // then show a confirmation state.
    const subject = encodeURIComponent(`Website enquiry — ${role}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nI am a: ${role}\n\n${message}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center rounded-[1.75rem] border border-navy/10 bg-white p-10 text-center shadow-card">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-teal-700/10 text-teal-700">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-2xl">Thank you — your email is ready to send.</h3>
        <p className="mt-3 max-w-md text-slate-soft">
          We&apos;ve opened a pre-filled message in your email app. If it
          didn&apos;t appear, reach us directly at{" "}
          <a
            href={`mailto:${site.email}`}
            className="font-semibold text-teal-700"
          >
            {site.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="btn-ghost mt-7"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[1.75rem] border border-navy/10 bg-white p-7 shadow-card sm:p-9"
    >
      <fieldset>
        <legend className="text-sm font-semibold text-navy">
          I&apos;m reaching out as a…
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {roles.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              aria-pressed={role === r}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                role === r
                  ? "bg-navy text-paper"
                  : "border border-navy/15 bg-white text-navy hover:border-teal-500"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-navy">Full name</span>
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Jane Sponsor"
            className={`mt-2 ${inputCls}`}
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-navy">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="jane@company.com"
            className={`mt-2 ${inputCls}`}
          />
        </label>
      </div>

      <label className="mt-5 block">
        <span className="text-sm font-medium text-navy">
          Company{" "}
          <span className="font-normal text-slate-soft">(optional)</span>
        </span>
        <input
          name="company"
          type="text"
          autoComplete="organization"
          placeholder="Meridian Manufacturing"
          className={`mt-2 ${inputCls}`}
        />
      </label>

      <label className="mt-5 block">
        <span className="text-sm font-medium text-navy">How can we help?</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell us about your plan, your timeline, and what you're looking for."
          className={`mt-2 resize-y ${inputCls}`}
        />
      </label>

      <button type="submit" className="btn-primary mt-7 w-full sm:w-auto">
        Send message
        <ArrowRight />
      </button>
      <p className="mt-4 text-xs text-slate-soft">
        By submitting, you agree to be contacted about your enquiry. We never
        share your information.
      </p>
    </form>
  );
}
