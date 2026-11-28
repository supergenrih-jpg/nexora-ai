"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Field, inputClasses } from "@/components/ui/Field";
import { businessTypes, serviceOptions, siteConfig } from "@/config/site";

/**
 * Contact form without a backend: everything the visitor fills in becomes a ready
 * message, and Telegram opens with that message prefilled (same approach as the
 * AI Studio portfolio). Email and copy are offered as fallbacks.
 */
type Key = "name" | "businessType" | "service" | "message";
type Errors = Partial<Record<Key, string>>;
type Values = { name: string; company: string; businessType: string; service: string; budget: string; message: string };

export const SELECT_SERVICE_EVENT = "nexora:select-service";

const EMPTY: Values = { name: "", company: "", businessType: "", service: "", budget: "", message: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name";
  if (!v.businessType) e.businessType = "Please choose your type of business";
  if (!v.service) e.service = "Please choose a service";
  if (v.message.trim().length < 10) e.message = "Please describe your task in at least 10 characters";
  return e;
}

function buildMessage(v: Values) {
  const lines = [`Hi! I'm ${v.name.trim()}${v.company.trim() ? ` from ${v.company.trim()}` : ""}.`];
  lines.push(v.service === "Not sure yet" ? "I'd like advice on an AI solution for my business." : `I'm interested in ${v.service}.`);
  lines.push("");
  lines.push(`Business: ${v.businessType}`);
  if (v.budget.trim()) lines.push(`Budget: ${v.budget.trim()}`);
  lines.push("");
  lines.push(v.message.trim());
  lines.push("");
  lines.push("(Sent from the NEXORA AI website)");
  return lines.join("\n");
}

const telegramUrl = (text: string) =>
  `https://t.me/${siteConfig.contact.telegram}?text=${encodeURIComponent(text)}`;
const emailUrl = (v: Values, text: string) =>
  `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(`Project request: ${v.service || "AI solution"}`)}&body=${encodeURIComponent(text)}`;

export function ContactForm() {
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState<string | null>(null); // message after a valid submit
  const [copied, setCopied] = useState(false);

  // "I want this" buttons elsewhere on the page preselect the service.
  useEffect(() => {
    const pick = (e: Event) => {
      const s = (e as CustomEvent<string>).detail;
      if (serviceOptions.includes(s as (typeof serviceOptions)[number])) {
        setV((x) => ({ ...x, service: s }));
        setReady(null);
      }
    };
    window.addEventListener(SELECT_SERVICE_EVENT, pick);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, pick);
  }, []);

  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    setV((x) => ({ ...x, [k]: e.target.value }));
    if (errors[k as Key]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) {
      ev.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    const text = buildMessage(v);
    setReady(text);
    setCopied(false);
    // Opened directly from the click, so browsers don't block it.
    window.open(telegramUrl(text), "_blank", "noopener");
  }

  async function copy() {
    if (!ready) return;
    try {
      await navigator.clipboard.writeText(ready);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  if (ready) {
    return (
      <div role="status" className="flex flex-col gap-5">
        <div>
          <h3 className="font-display text-2xl font-semibold">Your message is ready</h3>
          <p className="mt-2 max-w-[52ch] text-muted">
            Telegram should have opened in a new tab with this message. Just press Send there. If it didn&rsquo;t open,
            use one of the buttons below.
          </p>
        </div>
        <pre className="max-h-64 overflow-auto rounded-[12px] border border-line bg-black/40 p-4 font-sans text-[0.9rem] leading-relaxed whitespace-pre-wrap text-text">
          {ready}
        </pre>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={telegramUrl(ready)} target="_blank" rel="noopener" className={buttonClasses("primary", "lg")}>
            <Send size={17} />
            Open Telegram
          </a>
          <a href={emailUrl(v, ready)} className={buttonClasses("outline", "lg")}>
            <Mail size={17} />
            Send by email
          </a>
          <Button variant="ghost" size="lg" onClick={copy}>
            {copied ? <Check size={17} className="text-ok" /> : <Copy size={17} />}
            {copied ? "Copied" : "Copy message"}
          </Button>
        </div>
        <button type="button" onClick={() => setReady(null)} className="self-start text-[0.88rem] text-muted underline underline-offset-2 hover:text-text">
          Edit the details
        </button>
      </div>
    );
  }

  const err = (k: Key) => (errors[k] ? { "aria-invalid": true as const, "aria-describedby": `lead-${k}-error` } : {});

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <Field id="lead-name" label="Your name" error={errors.name}>
        <input id="lead-name" name="name" autoComplete="name" maxLength={100} value={v.name} onChange={set("name")} className={inputClasses} {...err("name")} />
      </Field>
      <Field id="lead-company" label="Company (optional)">
        <input id="lead-company" name="company" autoComplete="organization" maxLength={150} value={v.company} onChange={set("company")} className={inputClasses} />
      </Field>
      <Field id="lead-businessType" label="Type of business" error={errors.businessType}>
        <select id="lead-businessType" name="businessType" value={v.businessType} onChange={set("businessType")} className={`${inputClasses} nx-select appearance-none pr-10`} {...err("businessType")}>
          <option value="" disabled>Choose one</option>
          {businessTypes.map((b) => (
            <option key={b} value={b} className="bg-panel">{b}</option>
          ))}
        </select>
      </Field>
      <Field id="lead-service" label="Service you need" error={errors.service}>
        <select id="lead-service" name="service" value={v.service} onChange={set("service")} className={`${inputClasses} nx-select appearance-none pr-10`} {...err("service")}>
          <option value="" disabled>Choose one</option>
          {serviceOptions.map((s) => (
            <option key={s} value={s} className="bg-panel">{s}</option>
          ))}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <Field id="lead-budget" label="Your budget (optional)" hint="Any budget is welcome. We'll propose what fits it.">
          <input id="lead-budget" name="budget" maxLength={100} value={v.budget} onChange={set("budget")} placeholder="For example €500 or €3,000" className={inputClasses} />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field
          id="lead-message"
          label="What would you like to automate or build?"
          error={errors.message}
          hint="For example: customers ask the same questions all day, or we copy orders between two systems by hand."
        >
          <textarea id="lead-message" name="message" rows={5} maxLength={2000} value={v.message} onChange={set("message")} className={`${inputClasses} resize-y`} {...err("message")} />
        </Field>
      </div>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          <Send size={17} />
          Send via Telegram
        </Button>
        <p className="text-[0.82rem] text-faint">
          Opens Telegram with your message ready to send. Nothing is stored on this website.
        </p>
      </div>
    </form>
  );
}
