import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { services } from "@/config/services";
import { builtBy, siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-line">
      <div className="nx-container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[38ch] text-[0.9rem] text-muted">{siteConfig.description}</p>
        </div>
        <nav aria-label="Services">
          <p className="font-display text-sm font-medium text-text">Services</p>
          <ul className="mt-4 space-y-2.5 text-[0.9rem]">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/#${s.id}`} className="text-muted hover:text-text">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-display text-sm font-medium text-text">Contact</p>
          <ul className="mt-4 space-y-2.5 text-[0.9rem]">
            <li>
              <a href={`https://t.me/${siteConfig.contact.telegram}`} target="_blank" rel="noopener" className="text-muted hover:text-text">
                Telegram @{siteConfig.contact.telegram}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.contact.email}`} className="break-all text-muted hover:text-text">
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="text-faint">100% remote, worldwide</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="nx-container flex flex-col gap-3 py-6 text-[0.82rem] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name} by{" "}
            <a href={builtBy.url} target="_blank" rel="noopener" className="inline-flex items-center gap-0.5 text-muted hover:text-text">
              {builtBy.name}
              <ArrowUpRight size={12} />
            </a>
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-text">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-text">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
