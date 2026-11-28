"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field, inputClasses } from "@/components/ui/Field";
import { businessTypes, serviceOptions, siteConfig } from "@/config/site";

type Status = "idle" | "submitting" | "success" | "error";
type Key = "name" | "email" | "company" | "businessType" | "service" | "budget" | "message" | "consent";
type Errors = Partial<Record<Key, string>>;

export const SELECT_SERVICE_EVENT = "nexora:select-service";

function validate(d: Record<string, FormDataEntryValue | null>): Errors {
  const e: Errors = {};
  const s = (k: string) => String(d[k] ?? "").trim();
  if (s("name").length < 2) e.name = "Please enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s("email"))) e.email = "Please enter a valid email";
  if (!s("businessType")) e.businessType = "Please choose your type of business";
  if (!s("service")) e.service = "Please choose a service";
  if (s("message").length < 10) e.message = "Please describe your task in at least 10 characters";
  if (d.consent !== "on") e.consent = "Please accept the privacy policy to continue";
  return e;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [service, setService] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  // A "Discuss this solution" button elsewhere on the page can preselect the service.
  useEffect(() => {
    const pick = (e: Event) => {
      const v = (e as CustomEvent<string>).detail;
      if (serviceOptions.includes(v as (typeof serviceOptions)[number])) setService(v);
    };
    window.addEventListener(SELECT_SERVICE_EVENT, pick);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, pick);
  }, []);

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    const clientErrors = validate({ ...data, consent: fd.get("consent") });
    setErrors(clientErrors);
    setFormError(null);
    if (Object.keys(clientErrors).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(clientErrors)[0]}"]`)?.focus();
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          company: data.company ?? "",
          businessType: data.businessType,
          service: data.service,
          budget: data.budget ?? "",
          message: data.message,
          consent: fd.get("consent") === "on",
          website: data.website ?? "",
        }),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.ok) {
        setStatus("success");
        form.reset();
        setService("");
        return;
      }
      if (json?.error?.fields) setErrors(json.error.fields);
      setFormError(json?.error?.message ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setFormError("Network error. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <CheckCircle2 size={40} className="text-ok" />
        <h3 className="font-display text-2xl font-semibold">Request sent</h3>
        <p className="max-w-[46ch] text-muted">
          Thank you. We&rsquo;ve received your request and will get back to you by email shortly to discuss your
          project.
        </p>
        <Button variant="outline" onClick={() => setStatus("idle")}>
          Send another request
        </Button>
      </div>
    );
  }

  const err = (k: Key) => (errors[k] ? { "aria-invalid": true as const, "aria-describedby": `lead-${k}-error` } : {});

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <Field id="lead-name" label="Your name" error={errors.name}>
        <input id="lead-name" name="name" autoComplete="name" maxLength={100} className={inputClasses} {...err("name")} />
      </Field>
      <Field id="lead-email" label="Email" error={errors.email}>
        <input id="lead-email" name="email" type="email" autoComplete="email" maxLength={200} className={inputClasses} {...err("email")} />
      </Field>
      <Field id="lead-company" label="Company (optional)" error={errors.company}>
        <input id="lead-company" name="company" autoComplete="organization" maxLength={150} className={inputClasses} {...err("company")} />
      </Field>
      <Field id="lead-businessType" label="Type of business" error={errors.businessType}>
        <select id="lead-businessType" name="businessType" defaultValue="" className={`${inputClasses} nx-select appearance-none pr-10`} {...err("businessType")}>
          <option value="" disabled>Choose one</option>
          {businessTypes.map((b) => (
            <option key={b} value={b} className="bg-panel">{b}</option>
          ))}
        </select>
      </Field>
      <Field id="lead-service" label="Service you need" error={errors.service}>
        <select
          id="lead-service"
          name="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={`${inputClasses} nx-select appearance-none pr-10`}
          {...err("service")}
        >
          <option value="" disabled>Choose one</option>
          {serviceOptions.map((s) => (
            <option key={s} value={s} className="bg-panel">{s}</option>
          ))}
        </select>
      </Field>
      <Field id="lead-budget" label="Your budget (optional)" error={errors.budget} hint="Any budget is welcome. We'll propose what fits it.">
        <input id="lead-budget" name="budget" maxLength={100} placeholder="For example €500 or €3,000" className={inputClasses} {...err("budget")} />
      </Field>
      <div className="sm:col-span-2">
        <Field
          id="lead-message"
          label="What would you like to automate or build?"
          error={errors.message}
          hint="For example: customers ask the same questions all day, or we copy orders between two systems by hand."
        >
          <textarea id="lead-message" name="message" rows={5} maxLength={3000} className={`${inputClasses} resize-y`} {...err("message")} />
        </Field>
      </div>

      {/* honeypot: hidden from people, visible to naive bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="lead-website">Website</label>
        <input id="lead-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-[0.86rem] text-muted">
          <input type="checkbox" name="consent" className="mt-1 h-4 w-4 shrink-0 accent-[var(--nx-cyan)]" {...err("consent")} />
          <span>
            I agree that {siteConfig.name} uses these details to reply to my request, as described in the{" "}
            <Link href="/privacy" className="text-text underline underline-offset-2 hover:text-cyan">Privacy Policy</Link>.
          </span>
        </label>
        {errors.consent && <p id="lead-consent-error" className="mt-1.5 text-[0.78rem] text-danger">{errors.consent}</p>}
      </div>

      {formError && (
        <div role="alert" className="rounded-[10px] border border-danger/40 bg-danger/[0.07] px-3.5 py-2.5 text-[0.86rem] text-[#ffc6d1] sm:col-span-2">
          {formError}{" "}
          <a href={`https://t.me/${siteConfig.contact.telegram}`} target="_blank" rel="noopener" className="underline">Telegram</a>
          {" · "}
          <a href={`mailto:${siteConfig.contact.email}`} className="underline">{siteConfig.contact.email}</a>
        </div>
      )}

      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
          {status === "submitting" ? (<><Loader2 size={17} className="animate-spin" /> Sending…</>) : "Send request"}
        </Button>
      </div>
    </form>
  );
}
