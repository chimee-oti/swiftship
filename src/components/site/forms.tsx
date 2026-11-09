"use client";

import { useState } from "react";
import { services } from "@/lib/site";

type Errors = Record<string, string>;

function useInquiry(kind: "QUOTE" | "CONTACT") {
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    setFormError("");
    setSending(true);
    const data = Object.fromEntries(
      [...new FormData(e.currentTarget).entries()].filter(([k, v]) => v !== "" || k === "website"),
    );
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        setSent(true);
      } else {
        setErrors(body.fields ?? {});
        setFormError(body.error ?? "That didn't go through. Check your connection and try again.");
      }
    } catch {
      setFormError("That didn't go through. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  return { errors, formError, sending, sent, onSubmit };
}

function Field({
  name,
  label,
  error,
  optional,
  ...rest
}: { name: string; label: string; error?: string; optional?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={name} className="field-label">
        {label}
        {optional && <span className="font-normal text-ink-mute"> (optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        className="field"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        {...rest}
      />
      {error && <p id={`${name}-error`} className="field-error">{error}</p>}
    </div>
  );
}

function TextArea({ name, label, error, optional, ...rest }: { name: string; label: string; error?: string; optional?: boolean } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div>
      <label htmlFor={name} className="field-label">
        {label}
        {optional && <span className="font-normal text-ink-mute"> (optional)</span>}
      </label>
      <textarea
        id={name}
        name={name}
        className="field"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        {...rest}
      />
      {error && <p id={`${name}-error`} className="field-error">{error}</p>}
    </div>
  );
}

// Hidden from people, tempting to bots.
function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

function Sent({ title, body }: { title: string; body: string }) {
  return (
    <div role="status" className="rounded-lg border-[3px] border-go bg-white p-7">
      <p className="semiwide text-2xl font-extrabold text-go">{title}</p>
      <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{body}</p>
    </div>
  );
}

export function QuoteForm({ defaultService = "" }: { defaultService?: string }) {
  const { errors, formError, sending, sent, onSubmit } = useInquiry("QUOTE");
  if (sent) {
    return (
      <Sent
        title="Quote request sent"
        body="We'll reply by email or phone with a price, usually within a couple of working hours."
      />
    );
  }
  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-5">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="origin" label="Pickup from (city, country)" placeholder="London, UK" required error={errors.origin} />
        <Field name="destination" label="Deliver to (city, country)" placeholder="Toronto, Canada" required error={errors.destination} />
        <Field name="weightKg" label="Approx. weight (kg)" type="number" inputMode="decimal" min="0" step="0.1" optional error={errors.weightKg} />
        <div>
          <label htmlFor="service" className="field-label">Service</label>
          <select id="service" name="service" className="field" defaultValue={defaultService}>
            <option value="">Not sure, recommend one</option>
            {services.map((s) => (
              <option key={s.slug} value={s.name}>{s.name}</option>
            ))}
          </select>
        </div>
      </div>
      <TextArea name="message" label="What are you sending?" rows={3} optional placeholder="e.g. two boxes of clothing, about 40 × 30 × 20 cm each" error={errors.message} />
      <div className="grid gap-5 border-t border-line pt-5 sm:grid-cols-2">
        <Field name="name" label="Your name" autoComplete="name" required error={errors.name} />
        <Field name="phone" label="Phone" type="tel" autoComplete="tel" optional error={errors.phone} />
        <div className="sm:col-span-2">
          <Field name="email" label="Email" type="email" autoComplete="email" required error={errors.email} />
        </div>
      </div>
      {formError && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm font-medium text-red-800">{formError}</p>}
      <button type="submit" disabled={sending} className="btn-dark w-full sm:w-auto">
        {sending ? "Sending…" : "Request a quote"}
      </button>
    </form>
  );
}

export function ContactForm() {
  const { errors, formError, sending, sent, onSubmit } = useInquiry("CONTACT");
  if (sent) {
    return <Sent title="Message sent" body="Thanks. We'll get back to you during working hours." />;
  }
  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-5">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Your name" autoComplete="name" required error={errors.name} />
        <Field name="phone" label="Phone" type="tel" autoComplete="tel" optional error={errors.phone} />
      </div>
      <Field name="email" label="Email" type="email" autoComplete="email" required error={errors.email} />
      <TextArea
        name="message"
        label="Message"
        rows={5}
        required
        placeholder="If it's about a parcel, include the tracking number."
        error={errors.message}
      />
      {formError && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm font-medium text-red-800">{formError}</p>}
      <button type="submit" disabled={sending} className="btn-dark w-full sm:w-auto">
        {sending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
