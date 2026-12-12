"use client";

import { useState, type FormEvent } from "react";
import { getDictionary } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

const f = getDictionary().contact.form;
type Fields = { name: string; email: string; company: string; topic: string; message: string; consent: boolean };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(v: Fields): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = f.errors.name;
  if (!EMAIL_RE.test(v.email.trim())) e.email = f.errors.email;
  if (v.message.trim().length < 20) e.message = f.errors.message;
  if (!v.consent) e.consent = f.errors.consent;
  return e;
}

export function ContactForm() {
  const [values, setValues] = useState<Fields>({ name: "", email: "", company: "", topic: f.topics[0], message: "", consent: false });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = <K extends keyof Fields>(k: K, val: Fields[K]) => {
    setValues((s) => ({ ...s, [k]: val }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e = validate(values);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    if (siteConfig.contactEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(siteConfig.contactEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(values),
        });
        setStatus(res.ok ? "sent" : "error");
      } catch {
        setStatus("error");
      }
      return;
    }
    if (siteConfig.contact.email) {
      const body = `${values.message}\n\n— ${values.name}${values.company ? `, ${values.company}` : ""}\n${values.email}`;
      window.location.href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(`[${values.topic}] ${values.name}`)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }
    // No endpoint or email configured yet (development).
    console.info("Contact form submission (no endpoint configured):", values);
    setStatus("sent");
  }

  const input =
    "mt-2 block w-full rounded-lg border bg-white px-4 py-3 text-ink placeholder:text-slate/60 transition-colors focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30";
  const border = (k: keyof Fields) => (errors[k] ? "border-red-500" : "border-line");
  const Err = ({ k }: { k: keyof Fields }) =>
    errors[k] ? <p id={`cf-${k}-err`} className="mt-1.5 text-sm text-red-600">{errors[k]}</p> : null;
  const describedBy = (k: keyof Fields) => (errors[k] ? `cf-${k}-err` : undefined);

  if (status === "sent" || status === "mailto") {
    return (
      <div role="status" className="rounded-2xl border border-teal/30 bg-teal-soft/50 p-8">
        <p className="font-serif text-2xl font-semibold text-ink">{status === "sent" ? f.success : f.mailtoNote}</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5" aria-describedby="cf-required">
      <p id="cf-required" className="text-sm text-slate">
        <span aria-hidden="true" className="text-teal-dark">*</span> {f.required}
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="text-sm font-medium">{f.name} <span aria-hidden="true" className="text-teal-dark">*</span></label>
          <input id="cf-name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={describedBy("name")} className={`${input} ${border("name")}`} value={values.name} onChange={(e) => set("name", e.target.value)} />
          <Err k="name" />
        </div>
        <div>
          <label htmlFor="cf-email" className="text-sm font-medium">{f.email} <span aria-hidden="true" className="text-teal-dark">*</span></label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={describedBy("email")} className={`${input} ${border("email")}`} value={values.email} onChange={(e) => set("email", e.target.value)} />
          <Err k="email" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-company" className="text-sm font-medium">{f.company}</label>
          <input id="cf-company" name="company" autoComplete="organization" className={`${input} border-line`} value={values.company} onChange={(e) => set("company", e.target.value)} />
        </div>
        <div>
          <label htmlFor="cf-topic" className="text-sm font-medium">{f.topic}</label>
          <select id="cf-topic" name="topic" className={`${input} border-line`} value={values.topic} onChange={(e) => set("topic", e.target.value)}>
            {f.topics.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" className="text-sm font-medium">{f.message} <span aria-hidden="true" className="text-teal-dark">*</span></label>
        <textarea id="cf-message" name="message" rows={6} required aria-invalid={!!errors.message} aria-describedby={describedBy("message")} className={`${input} ${border("message")} resize-y`} value={values.message} onChange={(e) => set("message", e.target.value)} />
        <Err k="message" />
      </div>
      <div>
        <label className="flex items-start gap-3 text-sm text-slate">
          <input id="cf-consent" type="checkbox" className="mt-1 h-4 w-4 accent-teal" checked={values.consent} aria-invalid={!!errors.consent} aria-describedby={describedBy("consent")} onChange={(e) => set("consent", e.target.checked)} />
          <span>{f.consent} <span aria-hidden="true" className="text-teal-dark">*</span></span>
        </label>
        <Err k="consent" />
      </div>
      {status === "error" && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{f.failure}</p>}
      <button type="submit" disabled={status === "sending"} className="inline-flex items-center justify-center rounded-full bg-navy px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal hover:text-ink disabled:opacity-60">
        {status === "sending" ? f.sending : f.submit}
      </button>
    </form>
  );
}
