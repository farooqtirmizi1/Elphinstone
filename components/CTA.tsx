import Link from "next/link";
import { ArrowRight } from "./Icons";
import { site } from "@/lib/site";
import Reveal from "./Reveal";

type Props = {
  eyebrow?: string;
  title?: string;
  body?: string;
};

export default function CTA({
  eyebrow = "Let's talk",
  title = "A retirement plan partner that actually picks up the phone.",
  body = "Tell us about your plan and your goals. We'll show you what thoughtful administration feels like.",
}: Props) {
  return (
    <section className="container-x py-20 sm:py-28">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-navy px-8 py-16 text-paper shadow-lift sm:px-14 sm:py-20">
        <div className="bg-grid absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-2xl text-center">
          <span className="eyebrow text-teal-400">{eyebrow}</span>
          <h2 className="mt-5 text-balance font-serif text-3xl leading-tight text-paper sm:text-4xl md:text-[2.75rem]">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-paper/75">
            {body}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/contact/" className="btn-gold">
              Talk to us
              <ArrowRight />
            </Link>
            <a href={site.phoneHref} className="btn-on-dark">
              {site.phone}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
