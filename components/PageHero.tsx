import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
};

export default function PageHero({ eyebrow, title, intro }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-navy/5 bg-navy text-paper">
      <div className="bg-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-teal-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative pb-20 pt-32 sm:pb-24 sm:pt-36">
        <Reveal className="max-w-3xl">
          <span className="eyebrow text-teal-400">{eyebrow}</span>
          <h1 className="mt-5 text-balance font-serif text-4xl leading-[1.05] text-paper sm:text-5xl md:text-6xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/75">
              {intro}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
