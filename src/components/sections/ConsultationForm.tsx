"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field, inputClasses } from "@/components/ui/Field";
import { businessTypes, serviceOptions } from "@/config/site";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "company" | "businessType" | "service" | "message" | "consent", string>>;

function validate(d: Record<string, FormDataEntryValue | null>): Errors {
  const e: Errors = {};
  const s = (k: string) => String(d[k] ?? "").trim();
  if (s("name").length < 2) e.name = "Please enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s("email"))) e.email = "Please enter a valid business email";
  if (!s("company")) e.company = "Please enter your company name";
  if (!s("businessType")) e.businessType = "Please choose a business type";
  if (!s("service")) e.service = "Please choose a service";
  if (s("message").length < 20) e.message = "Please describe the challenge in at least 20 characters";
  if (d.consent !== "on") e.consent = "Please accept the privacy policy to continue";
  return e;
}

export function ConsultationForm({ defaultService }: { defaultService?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [email, setEmail] = useState("");

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    const clientErrors = validate({ ...data, consent: fd.get("consent") });
    setErrors(clientErrors);
    setFormError(null);
    if (Object.keys(clientErrors).length) {
      const first = Object.keys(clientErrors)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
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
          company: data.company,
          businessType: data.businessType,
          service: data.service,
          message: data.message,
          consent: fd.get("consent") === "on",
          website: data.website ?? "",
        }),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.ok) {
        setEmail(String(data.email));
        setStatus("success");
        form.reset();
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
        <h3 className="font-display text-2xl font-semibold">Demo request validated</h3>
        <p className="max-w-[48ch] text-muted">
          The server checked every field and accepted the request from <span className="text-text">{email}</span>. In a
          live project it would now be saved to your CRM and your team would be notified. In this demo nothing was
          stored or sent.
        </p>
        <Button variant="outline" onClick={() => setStatus("idle")}>
          Try the form again
        </Button>
      </div>
    );
  }

  const err = (k: keyof Errors) =>
    errors[k] ? { "aria-invalid": true as const, "aria-describedby": `lead-${k}-error` } : {};

  return (
    <>
    <p className="mb-6 rounded-[10px] border border-cyan/30 bg-cyan/[0.06] px-3.5 py-2.5 text-[0.84rem] text-[#cdf6ff]">
      Demonstration form. Submissions are validated, not saved.
    </p>
    <form noValidate onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <Field id="lead-name" label="Name" error={errors.name}>
        <input id="lead-name" name="name" autoComplete="name" maxLength={100} className={inputClasses} {...err("name")} />
      </Field>
      <Field id="lead-email" label="Business email" error={errors.email}>
        <input id="lead-email" name="email" type="email" autoComplete="email" maxLength={200} className={inputClasses} {...err("email")} />
      </Field>
      <Field id="lead-company" label="Company" error={errors.company}>
        <input id="lead-company" name="company" autoComplete="organization" maxLength={150} className={inputClasses} {...err("company")} />
      </Field>
      <Field id="lead-businessType" label="Business type" error={errors.businessType}>
        <select id="lead-businessType" name="businessType" defaultValue="" className={`${inputClasses} nx-select appearance-none pr-10`} {...err("businessType")}>
          <option value="" disabled>
            Choose one
          </option>
          {businessTypes.map((b) => (
            <option key={b} value={b} className="bg-panel">
              {b}
            </option>
          ))}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <Field id="lead-service" label="Service of interest" error={errors.service}>
          <select id="lead-service" name="service" defaultValue={defaultService ?? ""} className={`${inputClasses} nx-select appearance-none pr-10`} {...err("service")}>
            <option value="" disabled>
              Choose one
            </option>
            {serviceOptions.map((s) => (
              <option key={s} value={s} className="bg-panel">
                {s}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field
          id="lead-message"
          label="What challenge do you want to solve?"
          error={errors.message}
          hint="For example: we answer the same customer questions all day, or our team copies orders between two systems by hand."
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
          <input
            type="checkbox"
            name="consent"
            className="mt-1 h-4 w-4 shrink-0 accent-[var(--nx-cyan)]"
            {...err("consent")}
          />
          <span>
            I agree to the{" "}
            <Link href="/privacy" className="text-text underline underline-offset-2 hover:text-cyan">
              Privacy Policy
            </Link>
            . Demo form: nothing is stored or sent.
          </span>
        </label>
        {errors.consent && (
          <p id="lead-consent-error" className="mt-1.5 text-[0.78rem] text-danger">
            {errors.consent}
          </p>
        )}
      </div>

      {formError && (
        <p role="alert" className="rounded-[10px] border border-danger/40 bg-danger/[0.07] px-3.5 py-2.5 text-[0.86rem] text-[#ffc6d1] sm:col-span-2">
          {formError}
        </p>
      )}

      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
          {status === "submitting" ? (
            <>
              <Loader2 size={17} className="animate-spin" /> Checking…
            </>
          ) : (
            "Submit demo request"
          )}
        </Button>
      </div>
    </form>
    </>
  );
}
