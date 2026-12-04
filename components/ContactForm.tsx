"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClasses =
  "mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-base text-sage-950 placeholder:text-sage-500 transition-colors focus-visible:border-sage-700 motion-reduce:transition-none";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const website = String(data.get("website") ?? ""); // honeypot

    const next: Errors = {};
    if (!name) next.name = "Please enter your name.";
    if (!EMAIL_RE.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 10) next.message = "Please write at least 10 characters.";

    setErrors(next);
    if (Object.keys(next).length > 0) {
      // Move focus to the first invalid field so keyboard and screen-reader users land on it.
      const first = (["name", "email", "message"] as const).find((k) => next[k]);
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const fieldClass = (key: keyof Errors) =>
    `${inputClasses} ${errors[key] ? "border-red-700" : "border-sage-300"}`;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby="form-status">
      <div>
        <label htmlFor="name" className="block text-base font-semibold text-sage-900">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder="Your name"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={fieldClass("name")}
        />
        {errors.name && (
          <p id="name-error" className="mt-2 text-sm font-medium text-red-800">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-base font-semibold text-sage-900">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={fieldClass("email")}
        />
        {errors.email && (
          <p id="email-error" className="mt-2 text-sm font-medium text-red-800">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="block text-base font-semibold text-sage-900">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="How can I help?"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${fieldClass("message")} resize-y`}
        />
        {errors.message && (
          <p id="message-error" className="mt-2 text-sm font-medium text-red-800">
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>

        {/* Polite live region so status changes are announced. */}
        <p id="form-status" role="status" aria-live="polite" className="text-base font-medium">
          {status === "success" && (
            <span className="text-sage-800">Thanks! Your message has been sent.</span>
          )}
          {status === "error" && (
            <span className="text-red-800">
              Something went wrong. Please try again or email me directly.
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
