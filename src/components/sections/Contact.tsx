import { Mail, Send } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { siteConfig } from "@/config/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-[var(--nx-section-y)]">
      <div className="nx-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 id="contact-title" className="text-[clamp(2rem,4vw,3rem)] font-semibold text-white">
            Let&rsquo;s discuss your project
          </h2>
          <p className="mt-4 max-w-[42ch] text-muted">
            Describe your task and, if you like, the budget you have in mind. We&rsquo;ll reply with ideas on what can
            be built for it. The first conversation is free.
          </p>
          <ul className="mt-10 space-y-4">
            <li>
              <a
                href={`https://t.me/${siteConfig.contact.telegram}`}
                target="_blank"
                rel="noopener"
                className="group flex items-center gap-4 rounded-[12px] border border-line p-4 transition-colors hover:border-cyan/50 hover:bg-white/[0.03]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-cyan/10 text-cyan">
                  <Send size={19} />
                </span>
                <span>
                  <span className="block text-sm text-muted">Telegram</span>
                  <span className="block text-text">@{siteConfig.contact.telegram}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="group flex items-center gap-4 rounded-[12px] border border-line p-4 transition-colors hover:border-cyan/50 hover:bg-white/[0.03]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-magenta/10 text-magenta">
                  <Mail size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-muted">Email</span>
                  <span className="block break-all text-text">{siteConfig.contact.email}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
        <div className="nx-glass nx-neon-border relative rounded-[var(--nx-r-lg)] p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
