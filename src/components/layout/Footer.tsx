import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { offerings } from "@/config/content";
import { builtBy, siteConfig } from "@/config/site";
import { buttonClasses } from "@/components/ui/Button";
import { OpenChatButton } from "@/components/ui/OpenChatButton";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-10 border-t border-line">
      {/* CTA band: the point of the showcase */}
      <div className="nx-container py-16">
        <div className="nx-neon-border relative overflow-hidden rounded-[var(--nx-r-lg)] bg-[radial-gradient(120%_140%_at_0%_0%,rgba(25,227,255,0.12),transparent_55%),radial-gradient(120%_140%_at_100%_100%,rgba(255,43,214,0.14),transparent_55%)] px-6 py-12 text-center sm:px-12">
          <h2 className="text-[clamp(1.8rem,3.6vw,2.6rem)] font-semibold">Want a solution like this for your business?</h2>
          <p className="mx-auto mt-3 max-w-[52ch] text-muted">
            Everything on this site is a working demonstration built by {builtBy.name}. The same assistant, dashboard
            and automations can be built around your own data and tools.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={builtBy.url} target="_blank" rel="noopener" className={buttonClasses("primary", "lg")}>
              Visit {builtBy.name}
              <ArrowUpRight size={17} />
            </a>
            <OpenChatButton variant="outline" size="lg" />
          </div>
        </div>
      </div>

      <div className="nx-container grid gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[36ch] text-[0.9rem] text-muted">{siteConfig.description}</p>
        </div>
        <nav aria-label="Solutions">
          <p className="font-display text-sm font-medium text-text">Solutions</p>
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
        <nav aria-label="Demos">
          <p className="font-display text-sm font-medium text-text">Live demos</p>
          <ul className="mt-4 space-y-2.5 text-[0.9rem]">
            <li><Link href="/demo" className="text-muted hover:text-text">Workflow dashboard</Link></li>
            <li><Link href="/contact" className="text-muted hover:text-text">Lead capture form</Link></li>
            <li><Link href="/#showcase" className="text-muted hover:text-text">What this demo shows</Link></li>
            <li><Link href="/features" className="text-muted hover:text-text">All capabilities</Link></li>
          </ul>
        </nav>
        <div>
          <p className="font-display text-sm font-medium text-text">Built by</p>
          <a
            href={builtBy.url}
            target="_blank"
            rel="noopener"
            className="mt-4 inline-flex items-center gap-1 text-[0.9rem] text-muted hover:text-text"
          >
            {builtBy.name}
            <ArrowUpRight size={14} />
          </a>
          <p className="mt-2 max-w-[28ch] text-[0.84rem] text-faint">AI development for businesses. 100% remote.</p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="nx-container flex flex-col gap-3 py-6 text-[0.82rem] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {builtBy.name}. {siteConfig.name} is a demonstration project.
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
