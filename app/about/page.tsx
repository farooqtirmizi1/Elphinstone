import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { CheckIcon } from "@/components/Icons";
import { site, stats, values } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Founded in 1993 as Flexible Benefits Systems, Inc. (FBSI) and now Elphinstone — three decades of independent, transparent retirement plan administration.",
};

const milestones = [
  {
    year: "1993",
    title: "A firm with a single focus",
    body: "Founded as Flexible Benefits Systems, Inc. to provide third party administration to qualified retirement plans — nothing more, nothing less.",
  },
  {
    year: "2000s",
    title: "Daily recordkeeping, done right",
    body: "We invested early in daily-valued recordkeeping and web access, giving sponsors and participants clarity that larger providers struggled to match.",
  },
  {
    year: "2010s",
    title: "Deep advisor partnerships",
    body: "We became the administrator that financial advisors quietly rely on — precisely because we never compete for their client relationships.",
  },
  {
    year: "2026",
    title: "Introducing Elphinstone",
    body: "Same team, same standards, a name built to carry the firm through its next thirty years of service.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Three decades of{" "}
            <span className="italic text-gold-400">independent</span>{" "}
            administration
          </>
        }
        intro={`Elphinstone began in ${site.founded} as Flexible Benefits Systems, Inc. — a team of experienced professionals devoted to running retirement plans the right way. The name is new. The discipline is not.`}
      />

      {/* Intro / mission */}
      <section className="container-x py-24 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <Reveal>
            <span className="eyebrow">Our story</span>
            <h2 className="mt-4 text-balance text-3xl leading-tight sm:text-4xl">
              Built to develop relationships that last decades, not deals that
              close quarters
            </h2>
            <div className="prose-serif mt-6 space-y-4 text-lg">
              <p>
                We were founded on a simple conviction: retirement plans deserve
                administrators who treat every client relationship as a long-term
                responsibility. That has meant special attention to each
                sponsor&apos;s needs, and a willingness to flex our service to
                match — rather than forcing everyone into the same box.
              </p>
              <p>
                Our outsourced services bring together trustee, custodian,
                investment management, daily recordkeeping, and participant and
                sponsor education into one seamless experience. And because we
                believe trust is earned, we provide full disclosure of every fee
                and revenue source associated with a plan.
              </p>
              <p>
                As Elphinstone, we carry that same philosophy forward — the same
                people, the same standards, and a name with the permanence our
                clients have always counted on.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-[1.75rem] border border-navy/10 bg-white p-8 shadow-card">
              <h3 className="text-lg">By the numbers</h3>
              <dl className="mt-6 grid grid-cols-2 gap-6">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="font-serif text-3xl text-teal-700">
                      {s.value}
                    </dt>
                    <dd className="mt-1 text-sm leading-snug text-slate-soft">
                      {s.label}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 rounded-xl2 bg-navy p-6 text-paper">
                <p className="font-serif text-lg italic text-gold-400">
                  &ldquo;{site.tagline}&rdquo;
                </p>
                <p className="mt-3 text-sm text-paper/70">
                  The principle behind everything we do.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white">
        <div className="container-x py-24 sm:py-28">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">The journey</span>
            <h2 className="mt-4 text-balance text-3xl leading-tight sm:text-4xl md:text-[2.75rem]">
              From FBSI to Elphinstone
            </h2>
          </Reveal>

          <div className="relative mx-auto mt-16 max-w-3xl">
            <div
              className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px bg-navy/15 sm:left-1/2"
              aria-hidden="true"
            />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <Reveal
                  as="div"
                  key={m.year}
                  delay={(i % 2) * 80}
                  className={`relative pl-10 sm:w-1/2 ${
                    i % 2 === 0
                      ? "sm:pl-0 sm:pr-12 sm:text-right"
                      : "sm:ml-auto sm:pl-12"
                  }`}
                >
                  <span
                    className={`absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-teal-500 bg-paper ${
                      i % 2 === 0
                        ? "sm:left-auto sm:-right-3"
                        : "sm:-left-3"
                    }`}
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-teal-500" />
                  </span>
                  <p className="font-serif text-2xl text-gold-600">{m.year}</p>
                  <h3 className="mt-1 text-lg">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-soft">
                    {m.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container-x py-24 sm:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">What we stand for</span>
          <h2 className="mt-4 text-balance text-3xl leading-tight sm:text-4xl md:text-[2.75rem]">
            Principles we don&apos;t compromise on
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal
              as="div"
              key={v.title}
              delay={(i % 2) * 90}
              className="card flex gap-5"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 text-gold-700">
                <CheckIcon />
              </span>
              <div>
                <h3 className="text-lg">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-soft">
                  {v.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA
        eyebrow="Say hello"
        title="Meet the team behind three decades of quiet, capable service"
        body="Whether you're a plan sponsor or an advisor, we'd welcome the chance to introduce ourselves."
      />
    </>
  );
}
