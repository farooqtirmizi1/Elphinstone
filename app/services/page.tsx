import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { ArrowRight, CheckIcon, ServiceIcon } from "@/components/Icons";
import { process, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Third party administration, daily recordkeeping, plan design, compliance, payroll integration, and fiduciary support for qualified retirement plans.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Everything a plan needs,{" "}
            <span className="italic text-gold-400">handled</span>
          </>
        }
        intro="Elphinstone delivers the full administrative back office for 401(k) and other qualified plans — the trustee, custodian, and advisor coordination included. Choose the pieces you need; we scale to fit."
      />

      {/* Quick nav */}
      <section className="border-b border-navy/5 bg-paper-100">
        <div className="container-x flex flex-wrap gap-2 py-5">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="rounded-full border border-navy/10 bg-white px-4 py-1.5 text-sm font-medium text-navy transition-colors hover:border-teal-500 hover:text-teal-700"
            >
              {s.title}
            </a>
          ))}
        </div>
      </section>

      {/* Detailed services */}
      <div className="container-x divide-y divide-navy/10">
        {services.map((s, i) => (
          <section
            key={s.slug}
            id={s.slug}
            className="scroll-mt-28 py-20 sm:py-24"
          >
            <div
              className={`grid gap-12 lg:grid-cols-2 lg:items-center ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Reveal>
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-700/10 text-teal-700">
                  <ServiceIcon name={s.icon} className="h-7 w-7" />
                </span>
                <h2 className="mt-6 text-balance text-3xl leading-tight sm:text-4xl">
                  {s.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-slate-soft">
                  {s.summary}
                </p>
                <Link
                  href="/contact/"
                  className="mt-6 inline-flex link-underline text-sm"
                >
                  Ask about {s.title.toLowerCase()}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>

              <Reveal delay={120}>
                <ul className="grid gap-3 rounded-xl2 border border-navy/10 bg-white p-7 shadow-card">
                  {s.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-500/15 text-gold-700">
                        <CheckIcon className="h-4 w-4" />
                      </span>
                      <span className="text-slate-soft">{point}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      {/* Process recap */}
      <section className="bg-white">
        <div className="container-x py-24 sm:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <span className="eyebrow">Onboarding</span>
              <h2 className="mt-4 text-balance text-3xl leading-tight sm:text-4xl md:text-[2.75rem]">
                Switching administrators, without the drama
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-soft">
                Most sponsors dread a conversion. Our structured transition keeps
                participants whole and gets your plan on solid footing quickly.
              </p>
            </Reveal>
          </div>

          <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal as="li" key={p.step} delay={(i % 4) * 80}>
                <div className="rounded-xl2 border border-navy/10 bg-paper p-6">
                  <span className="font-serif text-4xl text-teal-500/50">
                    {p.step}
                  </span>
                  <h3 className="mt-3 text-lg">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-soft">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CTA
        eyebrow="Ready when you are"
        title="Not sure which services you need? Start with a conversation."
        body="We'll review your current plan and providers and tell you honestly where we can help — and where you're already in good shape."
      />
    </>
  );
}
