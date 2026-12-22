"use client";

import { CircleAlert, CircleCheck, LoaderCircle, Mail, Send } from "lucide-react";
import { type FormEvent, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { type ContactErrors, type ContactFields, mailtoLink, readContactFields, validateContact } from "@/lib/contact";

type Status =
  | { state: "idle" | "sending" | "sent" | "opened" }
  | { state: "failed"; message: string; fields: ContactFields };

/**
 * `sendTo` is the Formspree address from data/site.ts. Formspree emails you each message.
 * Without one, the form opens the visitor's own email app instead of pretending.
 */
export function ContactForm({ sendTo, email }: { sendTo: string; email: string }) {
  const canSend = sendTo !== "";
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  function showErrors(next: ContactErrors) {
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const fields = readContactFields(Object.fromEntries(data));

    const found = validateContact(fields);
    setStatus({ state: "idle" });
    showErrors(found);
    if (Object.keys(found).length > 0) return;

    if (!canSend) {
      window.location.href = mailtoLink(email, fields);
      setStatus({ state: "opened" });
      return;
    }

    setStatus({ state: "sending" });
    try {
      for (const [name, value] of Object.entries(fields)) data.set(name, value);
      const response = await fetch(sendTo, { method: "POST", headers: { Accept: "application/json" }, body: data });
      if (response.ok) {
        form.reset();
        setStatus({ state: "sent" });
        return;
      }
      console.error("Contact form:", response.status, await response.text());
      setStatus({ state: "failed", message: "The message could not be sent.", fields });
    } catch {
      setStatus({ state: "failed", message: "The message could not be sent. Check your connection.", fields });
    }
  }

  const sending = status.state === "sending";

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="rounded-2xl border border-line bg-surface p-6 sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" autoComplete="name" error={errors.name} />
        <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
        <Field label="Subject" name="subject" error={errors.subject} className="sm:col-span-2" />
        <Field label="Message" name="message" multiline error={errors.message} className="sm:col-span-2" />
      </div>
      {/* Spam trap: invisible to people, tempting to bots. Formspree drops messages that fill it in. */}
      <input name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />

      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button type="submit" size="lg" disabled={sending}>
          {sending ? <LoaderCircle className="animate-spin" /> : canSend ? <Send /> : <Mail />}
          {sending ? "Sending" : canSend ? "Send message" : "Continue in email app"}
        </Button>
        {!canSend && <p className="text-[0.95rem] text-muted">Your message opens in your email app, ready to send.</p>}
      </div>

      <div aria-live="polite">
        {status.state === "sent" && (
          <p className="mt-5 flex gap-2.5 text-ok">
            <CircleCheck className="mt-0.5 size-5 shrink-0" /> Message sent. I&apos;ll reply to the email address you gave.
          </p>
        )}
        {status.state === "opened" && (
          <p className="mt-5 text-muted">
            Your email app should be open. If nothing happened, write to{" "}
            <a href={`mailto:${email}`} className="text-accent-text underline underline-offset-4">{email}</a>.
          </p>
        )}
        {status.state === "failed" && (
          <p className="mt-5 flex gap-2.5 text-danger">
            <CircleAlert className="mt-0.5 size-5 shrink-0" />
            <span>
              {status.message}{" "}
              <a href={mailtoLink(email, status.fields)} className="underline underline-offset-4">Send it from your email app</a> instead.
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
