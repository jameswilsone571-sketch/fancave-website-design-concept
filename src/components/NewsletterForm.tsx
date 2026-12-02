"use client";

import { useState } from "react";

import { ArrowIcon, CheckIcon } from "@/components/Icons";

export default function NewsletterForm({ dark = true }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { ok: boolean; message?: string };
      if (data.ok) {
        setState("done");
        setMessage(data.message ?? "You're on the list.");
        setEmail("");
      } else {
        setState("error");
        setMessage(data.message ?? "Something went wrong. Please try again.");
      }
    } catch {
      setState("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  if (state === "done") {
    return (
      <div className="flex items-start gap-3 border border-cream/20 bg-cream/5 px-5 py-4 text-cream">
        <CheckIcon className="mt-0.5 h-5 w-5 text-burnt" />
        <p className="text-sm leading-relaxed">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          aria-label="Email address"
          className={`field ${dark ? "field-dark" : ""} sm:flex-1`}
        />
        <button type="submit" disabled={state === "loading"} className="btn btn-primary">
          {state === "loading" ? "Subscribing..." : "Subscribe"}
          <ArrowIcon className="h-4 w-4" />
        </button>
      </div>
      {state === "error" && <p className="mt-3 text-xs text-burnt">{message}</p>}
      <p className="mt-3 text-xs text-cream/45">
        No spam. Just new memorabilia, classic collectibles and the occasional story worth
        sharing. Unsubscribe anytime.
      </p>
    </form>
  );
}
