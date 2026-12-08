"use client";

import { useId, useState, type FormEvent } from "react";
import Link from "next/link";
import type { FormCopy, FormField } from "@/content/types";
import { btnPrimary } from "@/lib/styles";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

type Props = {
  copy: FormCopy;
  accessKey: string | null;
  to: string;
  subject: string;
};

const ENDPOINT = "https://api.web3forms.com/submit";

export default function LeadForm({ copy, accessKey, to, subject }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const uid = useId();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;

    const answers = copy.fields.map((f) => [f.label, String(data.get(f.name) ?? "").trim()] as const);

    if (!accessKey) {
      const body = answers.map(([k, v]) => `${k}: ${v || "-"}`).join("\n");
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject,
          from_name: "lightinfusionventure.com",
          replyto: String(data.get("email") ?? ""),
          "Consent given": "Yes",
          ...Object.fromEntries(answers),
        }),
      });
      const json = (await res.json()) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("submit failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" aria-live="polite" className="py-4">
        <p className="label text-accent">Checked in</p>
        <h3 className="mt-3 font-display text-step-2 text-fg">{copy.success.title}</h3>
        <p className="mt-4 max-w-prose text-fg-muted">{copy.success.body}</p>
      </div>
    );
  }

  const wide = (f: FormField) => f.wide || f.type === "textarea" || f.type === "url" || f.type === "select" || Boolean(f.help);

  return (
    <form
      onSubmit={onSubmit}
      action={accessKey ? ENDPOINT : `mailto:${to}`}
      method="POST"
      encType={accessKey ? undefined : "text/plain"}
      className="grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2"
    >
      {accessKey && <input type="hidden" name="access_key" value={accessKey} />}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {copy.fields.map((f) => {
        const id = `${uid}-${f.name}`;
        const helpId = f.help ? `${id}-help` : undefined;
        return (
          <div key={f.name} className={wide(f) ? "sm:col-span-2" : undefined}>
            <label htmlFor={id} className="label mb-1 block text-fg-muted">
              {f.label}
              {f.required && (
                <span aria-hidden="true" className="ml-1 text-accent">
                  *
                </span>
              )}
            </label>
            {f.type === "textarea" ? (
              <textarea id={id} name={f.name} required={f.required} placeholder={f.placeholder} rows={3} aria-describedby={helpId} className="field resize-y" />
            ) : f.type === "select" ? (
              <select id={id} name={f.name} required={f.required} defaultValue="" aria-describedby={helpId} className="field cursor-pointer">
                <option value="" disabled>
                  {f.placeholder ?? "Choose one"}
                </option>
                {f.options?.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={id}
                name={f.name}
                type={f.type}
                required={f.required}
                placeholder={f.placeholder}
                aria-describedby={helpId}
                autoComplete={f.type === "email" ? "email" : f.type === "tel" ? "tel" : f.name === "name" ? "name" : undefined}
                className="field"
              />
            )}
            {f.help && (
              <p id={helpId} className="mt-1 text-step--1 text-fg-muted">
                {f.help}
              </p>
            )}
          </div>
        );
      })}

      <label className="flex items-start gap-3 text-step--1 text-fg-muted sm:col-span-2">
        <input type="checkbox" name="consent" required className="mt-0.5 h-5 w-5 shrink-0 accent-gold" />
        <span>{copy.consent}</span>
      </label>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "sending"} className={`${btnPrimary} justify-center disabled:opacity-60`}>
          {status === "sending" ? "Sending…" : copy.submit} <span aria-hidden="true">→</span>
        </button>
        <p className="text-step--1 text-fg-muted">
          {copy.fallback}{" "}
          <a href={`mailto:${to}`} className="font-mono underline underline-offset-4 hover:text-accent">
            {to}
          </a>
          <span aria-hidden="true"> · </span>
          <Link href="/legal/privacy" className="underline underline-offset-4 hover:text-accent">
            Privacy policy
          </Link>
        </p>
      </div>

      {status === "error" && (
        <p role="alert" className="border-l-2 border-fg pl-4 text-fg sm:col-span-2">
          {copy.error}
        </p>
      )}
      {status === "mailto" && (
        <p role="status" className="border-l-2 border-accent pl-4 text-fg sm:col-span-2">
          Your email app should have opened with your answers filled in. Press send there. If nothing opened, write to{" "}
          <a href={`mailto:${to}`} className="underline underline-offset-4">
            {to}
          </a>
          .
        </p>
      )}
    </form>
  );
}
