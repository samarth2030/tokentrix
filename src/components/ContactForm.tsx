"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/data/tools";

type FormState = {
  name: string;
  email: string;
  message: string;
  consent: boolean;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initial: FormState = { name: "", email: "", message: "", consent: false };

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email address.";
  if (!values.message.trim()) errors.message = "Message is required.";
  if (!values.consent) errors.consent = "Please agree to be contacted about your message.";
  return errors;
}

export function ContactForm() {
  const router = useRouter();
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const onChange = (field: keyof FormState, value: string | boolean) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    const subject = encodeURIComponent(`Tokentrix contact from ${values.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\nMessage:\n${values.message.trim()}\n`
    );

    // Open the user's mail client with a prefilled draft, then show confirmation.
    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
    window.setTimeout(() => {
      router.push("/thank-you");
    }, 400);
  };

  return (
    <form onSubmit={onSubmit} className="card p-6 md:p-7 space-y-5" noValidate>
      <div>
        <label htmlFor="contact-name" className="label">Name</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          className="input-base min-h-[44px]"
          value={values.name}
          onChange={(e) => onChange("name", e.target.value)}
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          required
        />
        {errors.name && <p id="contact-name-error" className="mt-2 text-[12px]" style={{ color: "var(--danger)" }} role="alert">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="contact-email" className="label">Email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          className="input-base min-h-[44px]"
          value={values.email}
          onChange={(e) => onChange("email", e.target.value)}
          autoComplete="email"
          inputMode="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          required
        />
        {errors.email && <p id="contact-email-error" className="mt-2 text-[12px]" style={{ color: "var(--danger)" }} role="alert">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="contact-message" className="label">Message</label>
        <textarea
          id="contact-message"
          name="message"
          className="input-base min-h-[160px]"
          value={values.message}
          onChange={(e) => onChange("message", e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          required
        />
        {errors.message && <p id="contact-message-error" className="mt-2 text-[12px]" style={{ color: "var(--danger)" }} role="alert">{errors.message}</p>}
      </div>

      <div>
        <label className="flex items-start gap-3 text-[13px] text-muted leading-6">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(e) => onChange("consent", e.target.checked)}
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "contact-consent-error" : undefined}
            className="mt-1 h-4 w-4"
            required
          />
          <span>I agree to be contacted about my message.</span>
        </label>
        {errors.consent && <p id="contact-consent-error" className="mt-2 text-[12px]" style={{ color: "var(--danger)" }} role="alert">{errors.consent}</p>}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button type="submit" className="btn btn-primary min-h-[44px]" disabled={loading}>
          {loading ? "Sending..." : "Send message"}
        </button>
        <Link href="/tools" className="btn btn-secondary min-h-[44px]">Browse tools</Link>
      </div>
      <p className="text-[12px] text-faint">
        This form opens your email app with a prefilled message to {siteConfig.contactEmail}.
      </p>
    </form>
  );
}
