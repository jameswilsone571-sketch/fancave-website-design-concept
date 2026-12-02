"use client";

import { useState } from "react";

import { ArrowIcon, CheckIcon } from "@/components/Icons";

const TOPICS = [
  "General enquiry",
  "Memorabilia availability",
  "Custom framing quote",
  "Sourcing a specific piece",
  "Order enquiry",
  "Something else",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    topic: TOPICS[0],
    message: "",
  });
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const update = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { ok: boolean; message?: string };
      if (data.ok) setState("done");
      else {
        setState("error");
        setError(data.message ?? "Please check your details and try again.");
      }
    } catch {
      setState("error");
      setError("Something went wrong. Please try again or call 0437 572 527.");
    }
  }

  if (state === "done") {
    return (
      <div className="border hairline bg-cream/60 p-9">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-burnt/15 text-burnt">
          <CheckIcon className="h-6 w-6" />
        </span>
        <h2 className="display mt-6 text-3xl text-charcoal">Message received</h2>
        <p className="mt-4 text-sm leading-relaxed text-charcoal/70">
          Thanks {form.name.split(" ")[0] || "—"} — your message is through to James. He will
          get back to you as soon as he can.
        </p>
        <button
          onClick={() => {
            setState("idle");
            setForm({ name: "", email: "", phone: "", topic: TOPICS[0], message: "" });
          }}
          className="mt-7 text-xs uppercase tracking-[0.2em] text-charcoal/60 transition hover:text-burnt"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="border hairline bg-cream/40 p-7 sm:p-9">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow mb-2 block text-charcoal/55">Name</span>
          <input required value={form.name} onChange={update("name")} className="field" placeholder="Your name" />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block text-charcoal/55">Email</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={update("email")}
            className="field"
            placeholder="you@example.com"
          />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block text-charcoal/55">Phone</span>
          <input
            type="tel"
            value={form.phone}
            onChange={update("phone")}
            className="field"
            placeholder="04XX XXX XXX"
          />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block text-charcoal/55">Topic</span>
          <select value={form.topic} onChange={update("topic")} className="field">
            {TOPICS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="eyebrow mb-2 block text-charcoal/55">Message</span>
          <textarea
            required
            rows={6}
            value={form.message}
            onChange={update("message")}
            className="field resize-none"
            placeholder="Tell us what you are after — a piece, a framing job, a memory you are chasing."
          />
        </label>
      </div>

      {state === "error" && <p className="mt-4 text-sm text-burnt">{error}</p>}

      <button type="submit" disabled={state === "loading"} className="btn btn-dark mt-6">
        {state === "loading" ? "Sending..." : "Send message"} <ArrowIcon className="h-4 w-4" />
      </button>
    </form>
  );
}
