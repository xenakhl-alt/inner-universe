"use client";

import { FormEvent, useState } from "react";
import { profile } from "@/content/profile";
import type { Dict } from "@/lib/dictionaries";

type Status = "idle" | "sending" | "sent" | "not-connected" | "failed" | "invalid";

export function BookingForm({ t }: { t: Dict }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const message = String(data.get("message") || "").trim();
    const agree = data.get("agree") === "on";
    const next: Record<string, string> = {};
    if (name.length < 2) next.name = t.contacts.required;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact) && contact.replace(/\D/g, "").length < 6) {
      next.contact = t.contacts.emailOrPhone;
    }
    if (message.length < 8) next.message = t.contacts.tooShort;
    if (!agree) next.agree = t.contacts.consentNeeded;
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("invalid");
      return;
    }
    if (!profile.formEndpoint) {
      setStatus("not-connected");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch(profile.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact, message }),
      });
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  const note =
    status === "not-connected"
      ? t.contacts.notConnected
      : status === "sent"
        ? t.contacts.sent
        : status === "failed"
          ? t.contacts.failed
          : status === "sending"
            ? t.contacts.sending
            : "";

  return (
    <form id="book" className="book" onSubmit={onSubmit} noValidate>
      <label>
        {t.contacts.name}
        <input name="name" autoComplete="name" aria-invalid={Boolean(errors.name)} />
        {errors.name ? <small>{errors.name}</small> : null}
      </label>
      <label>
        {t.contacts.contact}
        <input name="contact" autoComplete="email" aria-invalid={Boolean(errors.contact)} />
        {errors.contact ? <small>{errors.contact}</small> : null}
      </label>
      <label>
        {t.contacts.message}
        <textarea name="message" rows={5} aria-invalid={Boolean(errors.message)} />
        {errors.message ? <small>{errors.message}</small> : null}
      </label>
      <label className="check">
        <input name="agree" type="checkbox" />
        <span>{t.contacts.agree}</span>
      </label>
      {errors.agree ? <small>{errors.agree}</small> : null}
      <button type="submit" disabled={status === "sending"}>{t.contacts.send}</button>
      <p className={status === "sent" ? "form-note ok" : "form-note"} role="status">{note}</p>
    </form>
  );
}
