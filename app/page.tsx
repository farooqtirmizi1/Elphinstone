import Link from "next/link";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { ArrowRight, CheckIcon, ServiceIcon } from "@/components/Icons";
import { process, services, site, stats, values } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="relative overflow-hidden bg-navy text-paper">
        <div className="bg-grid absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="absolute -right-40 -top-24 h-[32rem] w-[32rem] rounded-full bg-teal-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-x relative grid items-center gap-16 pb-24 pt-32 sm:pt-36 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-paper/80">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                Formerly FBSI — now Elphinstone
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 text-balance font-serif text-4xl leading-[1.04] text-paper sm:text-5xl md:text-6xl lg:text-[4rem]">
                Retirement plans,{" "}
                <span className="italic text-gold-400">administered</span> with
                intention.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/75">
                For three decades we&apos;ve been the quiet, capable partner
                behind well-run 401(k) and qualified plans — pairing deep
                fiduciary discipline with service that flexes around you and your
                advisor.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact/" className="btn-gold">
                  Talk to us
                  <ArrowRight />
                </Link>
                <Link href="/services/" className="btn-on-dark">
                  Explore our services
                </Link>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
                {stats.slice(0, 3).map((s) => (
                  <div key={s.label}>
                    <dt className="font-serif text-3xl text-gold-400">
                      {s.value}
                    </dt>
                    <dd className="mt-1 text-xs leading-snug text-paper/60">
                      {s.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Plan snapshot visual */}
          <Reveal delay={200} className="relative hidden lg:block">
            <HeroSnapshot />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------- Rebrand */}
      <section className="border-b border-navy/5 bg-paper-100">
        <div className="container-x flex flex-col items-center gap-3 py-6 text-center sm:flex-row sm:justify-center sm:gap-4 sm:text-left">
          <p className="text-sm text-slate-soft">
            <span className="font-semibold text-navy">
              Flexible Benefits Systems, Inc. is now Elphinstone.
            </span>{" "}
            Same team and standards, a name built for the next thirty years.
          </p>
          <Link href="/about/" className="link-underline text-sm">
            Read the story
          </Link>
        </div>
      </section>

      {/* ------------------------------------------------------------- Services */}
      <section className="container-x py-24 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">What we do</span>
            <h2 className="mt-4 text-balance text-3xl leading-tight sm:text-4xl md:text-[2.75rem]">
              A complete back office for qualified retirement plans
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-soft">
              From plan design to daily recordkeeping to the last compliance
              filing, we handle the complexity so sponsors can lead with
              confidence.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="article" key={s.slug} delay={(i % 3) * 80}>
              <Link
                href={`/services/#${s.slug}`}
                className="card card-hover group flex h-full flex-col"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-700/10 text-teal-700 transition-colors group-hover:bg-teal-700 group-hover:text-paper">
                  <ServiceIcon name={s.icon} />
                </span>
                <h3 className="mt-5 text-xl">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-soft">
                  {s.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- Values */}
      <section className="bg-white">
        <div className="container-x grid gap-16 py-24 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <span className="eyebrow">Why Elphinstone</span>
            <h2 className="mt-4 text-balance text-3xl leading-tight sm:text-4xl md:text-[2.75rem]">
              The discipline of a fiduciary, the attentiveness of a small firm
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-soft">
              We were founded in {site.founded} to do one thing exceptionally
              well: administer retirement plans in a way that protects sponsors,
              serves participants, and respects the advisors we work alongside.
            </p>
            <div className="mt-8">
              <Link href="/about/" className="btn-primary">
                About the firm
                <ArrowRight />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal
                as="div"
                key={v.title}
                delay={(i % 2) * 90}
                className="rounded-xl2 border border-navy/10 bg-paper p-6"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500/15 text-gold-700">
                  <CheckIcon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-soft">
                  {v.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------- Process */}
      <section className="container-x py-24 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">How we work</span>
            <h2 className="mt-4 text-balance text-3xl leading-tight sm:text-4xl md:text-[2.75rem]">
              A partnership that starts before day one
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal as="div" key={p.step} delay={(i % 4) * 80} className="relative">
              <div className="card h-full">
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
        </div>
      </section>

      {/* ------------------------------------------------------------- Advisors */}
      <section className="bg-navy text-paper">
        <div className="container-x grid gap-14 py-24 sm:py-28 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow text-teal-400">For advisors</span>
            <h2 className="mt-4 text-balance font-serif text-3xl leading-tight text-paper sm:text-4xl md:text-[2.75rem]">
              We complement your relationship — we never compete for it
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-paper/75">
              Financial advisors trust us because we stay in our lane. You own
              the client relationship and the investment strategy; we handle the
              administration, compliance, and recordkeeping that make the plan
              run — with full fee transparency at every step.
            </p>
            <div className="mt-8">
              <Link href="/contact/" className="btn-gold">
                Partner with us
                <ArrowRight />
              </Link>
            </div>
          </Reveal>

          <div className="space-y-4">
            {[
              "You set the level of service — we scale up or stay light-touch.",
              "Seamless coordination with your chosen trustee and custodian.",
              "Full disclosure of every fee and revenue source, always.",
              "Responsive, named contacts instead of a ticket queue.",
            ].map((item, i) => (
              <Reveal
                as="div"
                key={item}
                delay={i * 80}
                className="flex items-start gap-4 rounded-xl2 border border-white/10 bg-white/5 p-5"
              >
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-500/20 text-teal-300">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <p className="text-paper/85">{item}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- Quote */}
      <section className="container-x py-24 sm:py-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="font-serif text-6xl leading-none text-gold-500">
            &ldquo;
          </span>
          <blockquote className="-mt-4 text-balance font-serif text-2xl leading-snug text-navy sm:text-3xl md:text-[2.1rem]">
            The best administrators are the ones you rarely have to think about.
            Elphinstone is built to be exactly that kind of partner.
          </blockquote>
          <p className="mt-6 text-sm font-semibold uppercase tracking-eyebrow text-teal-700">
            Our founding principle, since 1993
          </p>
        </Reveal>
      </section>

      <CTA />
    </>
  );
}

/* ---------------------------------------------------------- Hero visual mock */
function HeroSnapshot() {
  return (
    <div className="relative mx-auto max-w-md">
      <div
        className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-teal-500/20 via-transparent to-gold-500/20 blur-2xl"
        aria-hidden="true"
      />
      <div className="relative rounded-[1.75rem] border border-white/15 bg-white/[0.06] p-6 shadow-lift backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-eyebrow text-paper/50">
              Plan snapshot
            </p>
            <p className="mt-1 font-serif text-lg text-paper">
              Meridian Mfg. 401(k)
            </p>
          </div>
          <span className="rounded-full bg-teal-500/20 px-3 py-1 text-xs font-semibold text-teal-300">
            Compliant
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-white/5 p-4">
            <p className="text-xs text-paper/50">Participants</p>
            <p className="mt-1 font-serif text-2xl text-paper">248</p>
          </div>
          <div className="rounded-xl bg-white/5 p-4">
            <p className="text-xs text-paper/50">Participation</p>
            <p className="mt-1 font-serif text-2xl text-gold-400">92%</p>
          </div>
        </div>

        {/* Faux contribution chart */}
        <div className="mt-4 rounded-xl bg-white/5 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-paper/50">Contributions YTD</p>
            <p className="text-xs font-medium text-teal-300">On track</p>
          </div>
          <div className="mt-4 flex h-20 items-end gap-1.5">
            {[38, 52, 46, 63, 58, 71, 66, 80, 74, 88, 82, 95].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-teal-500/40 to-teal-400"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-white/5 p-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gold-500/20 text-gold-400">
              <CheckIcon className="h-4 w-4" />
            </span>
            <p className="text-sm text-paper/80">Form 5500 filed</p>
          </div>
          <p className="text-xs text-paper/50">On time</p>
        </div>
      </div>
    </div>
  );
}
