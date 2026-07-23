import Link from "next/link";
import Logo from "./Logo";
import { nav, services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-paper/80">
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-x relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/70">
              {site.description}
            </p>
            <p className="mt-5 text-xs text-paper/50">
              Formerly {site.formerName}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-eyebrow text-teal-400">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/#${s.slug}`}
                    className="text-paper/70 transition-colors hover:text-paper"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-eyebrow text-teal-400">
              Company
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-paper/70 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/"
                  className="text-paper/70 transition-colors hover:text-paper"
                >
                  Home
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-eyebrow text-teal-400">
              Get in touch
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-paper/70 transition-colors hover:text-paper"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.phoneHref}
                  className="text-paper/70 transition-colors hover:text-paper"
                >
                  {site.phone}
                </a>
              </li>
              <li className="pt-1 text-paper/60">
                {site.address.line1}
                <br />
                {site.address.city}, {site.address.state} {site.address.zip}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.founded}–2026 {site.legalName}. All rights reserved.
          </p>
          <p className="max-w-xl text-paper/40">
            Elphinstone provides third party administration and recordkeeping
            services. This site is informational and not investment, tax, or
            legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
