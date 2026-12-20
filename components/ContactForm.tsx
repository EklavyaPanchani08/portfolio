"use client";

import { useState } from "react";
import { contact, site } from "@/lib/data";
import { Arrow } from "./icons";

type State = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setState("sent");
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="cform glass cform-done" role="status">
        <span className="cform-tick" aria-hidden>
          ✓
        </span>
        <h3>Thanks, your message is in.</h3>
        <p>I&apos;ll reply within one working day. A copy of the details went to my inbox.</p>
        <button type="button" className="btn btn-outline glass" onClick={() => setState("idle")}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className="cform glass" onSubmit={onSubmit} noValidate={false}>
      <div className="cform-head">
        <h3>Start a project</h3>
        <p>A few details and I&apos;ll get back to you.</p>
      </div>
      <div className="cform-row">
        <label className="field">
          <span>Name</span>
          <input name="name" required maxLength={80} autoComplete="name" placeholder="Your name" />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="you@company.com" />
        </label>
      </div>
      <div className="cform-row">
        <label className="field">
          <span>Project type</span>
          <select name="type" defaultValue={contact.types[0]}>
            {contact.types.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Budget</span>
          <select name="budget" defaultValue={contact.budgets[4]}>
            {contact.budgets.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="field">
        <span>Project details</span>
        <textarea name="message" required minLength={10} maxLength={4000} rows={4} placeholder="What are you building, and when do you need it?" />
      </label>
      {/* Honeypot: hidden from people, bots fill it. */}
      <label className="hp-field" aria-hidden>
        Company website
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="cform-foot">
        <button className="btn btn-primary" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send message"} <Arrow className="btn-arrow" />
        </button>
        <p className="cform-msg" role="alert" aria-live="polite">
          {state === "error" && (
            <>
              {error} You can also email <a href={`mailto:${site.email}`}>{site.email}</a>.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
