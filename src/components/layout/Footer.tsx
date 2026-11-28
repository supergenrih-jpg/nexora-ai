import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { offerings } from "@/config/content";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-10 border-t border-line">
      {/* contact CTA band */}
      <div className="nx-container py-16">
        <div className="nx-neon-border relative overflow-hidden rounded-[var(--nx-r-lg)] bg-[radial-gradient(120%_140%_at_0%_0%,rgba(25,227,255,0.12),transparent_55%),radial-gradient(120%_140%_at_100%_100%,rgba(255,43,214,0.14),transparent_55%)] px-6 py-12 text-center sm:px-12">
          <h2 className="text-[clamp(1.8rem,3.6vw,2.6rem)] font-semibold">Ready to automate the busywork?</h2>
          <p className="mx-auto mt-3 max-w-[50ch] text-muted">
            Tell us what slows your business down. We&rsquo;ll show you what AI can realistically take off your plate.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/#consultation" size="lg">
              Request a consultation
            </ButtonLink>
            <ButtonLink href={`mailto:${siteConfig.contact.email}`} variant="outline" size="lg">
              Email us
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="nx-container grid gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[34ch] text-[0.9rem] text-muted">{siteConfig.description}</p>
        </div>
        <nav aria-label="Services">
          <p className="font-display text-sm font-medium text-text">Services</p>
          <ul className="mt-4 space-y-2.5 text-[0.9rem]">
            {offerings.map((o) => (
              <li key={o.id}>
                <Link href={`/services#${o.id}`} className="text-muted hover:text-text">
                  {o.feature.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <p className="font-display text-sm font-medium text-text">Explore</p>
          <ul className="mt-4 space-y-2.5 text-[0.9rem]">
            <li><Link href="/features" className="text-muted hover:text-text">Features</Link></li>
            <li><Link href="/demo" className="text-muted hover:text-text">Interactive demo</Link></li>
            <li><Link href="/#pricing" className="text-muted hover:text-text">Pricing</Link></li>
            <li><Link href="/contact" className="text-muted hover:text-text">Contact</Link></li>
          </ul>
        </nav>
        <div>
          <p className="font-display text-sm font-medium text-text">Contact</p>
          <ul className="mt-4 space-y-2.5 text-[0.9rem]">
            <li>
              <a href={`mailto:${siteConfig.contact.email}`} className="break-all text-muted hover:text-text">
                {siteConfig.contact.email}
              </a>
            </li>
            {siteConfig.contact.phone && <li className="text-muted">{siteConfig.contact.phone}</li>}
            {siteConfig.contact.location && <li className="text-muted">{siteConfig.contact.location}</li>}
            {siteConfig.social.map((s) => (
              <li key={s.href}>
                <a href={s.href} className="text-muted hover:text-text" rel="noopener noreferrer" target="_blank">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="nx-container flex flex-col gap-3 py-6 text-[0.82rem] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.legalEntity}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-text">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-text">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
