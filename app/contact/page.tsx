import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Elphinstone about third party administration, recordkeeping, and plan design for your qualified retirement plan.",
};

const contactCards = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    label: "Phone",
    value: site.phone,
    href: site.phoneHref,
  },
  {
    label: "Office",
    value: `${site.address.line1}, ${site.address.city}, ${site.address.state} ${site.address.zip}`,
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk about your{" "}
            <span className="italic text-gold-400">plan</span>
          </>
        }
        intro="Tell us a little about your situation and we'll get back to you promptly — with a real person who knows retirement plans, not a call center."
      />

      <section className="container-x py-24 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          {/* Details */}
          <Reveal>
            <span className="eyebrow">Reach us directly</span>
            <h2 className="mt-4 text-balance text-3xl leading-tight sm:text-4xl">
              We&apos;re easy to get hold of
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-soft">
              Prefer the phone or email? Use whatever&apos;s easiest. However you
              reach out, you&apos;ll get a knowledgeable, named contact.
            </p>

            <div className="mt-8 space-y-4">
              {contactCards.map((c) => (
                <div
                  key={c.label}
                  className="rounded-xl2 border border-navy/10 bg-white p-5 shadow-card"
                >
                  <p className="text-xs font-semibold uppercase tracking-eyebrow text-teal-700">
                    {c.label}
                  </p>
                  {c.href ? (
                    <a
                      href={c.href}
                      className="mt-1.5 block font-medium text-navy transition-colors hover:text-teal-700"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <p className="mt-1.5 font-medium text-navy">{c.value}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl2 bg-navy p-6 text-paper">
              <p className="font-serif text-lg text-gold-400">Office hours</p>
              <p className="mt-2 text-sm leading-relaxed text-paper/75">
                Monday–Friday, 8:00am–5:00pm MT. Messages sent outside these
                hours are answered the next business day.
              </p>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
