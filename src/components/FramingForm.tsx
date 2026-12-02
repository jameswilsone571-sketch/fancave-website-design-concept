"use client";

import { useRef, useState } from "react";

import { ArrowIcon, CheckIcon, UploadIcon } from "@/components/Icons";

const MEMORABILIA_TYPES = [
  "AFL / VFL jersey or guernsey",
  "Cricket bat, cap or kit",
  "Photograph or print",
  "Medals, badges or collectibles",
  "Football, ball or equipment",
  "Mixed collection",
  "Other",
];

const FRAMING_OPTIONS = [
  "Standard frame with mat board",
  "Deep shadowbox display",
  "Jersey display frame",
  "Multi-item collection frame",
  "Not sure yet — happy to discuss",
];

const SPORTS = ["AFL / VFL", "Cricket", "Other sport", "Mixed"];

export default function FramingForm({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    sport: SPORTS[0],
    memorabiliaType: MEMORABILIA_TYPES[0],
    framingRequirements: FRAMING_OPTIONS[0],
    details: "",
  });
  const [fileName, setFileName] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const update = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    setError("");
    try {
      const res = await fetch("/api/framing-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, fileName }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        reference?: string;
        message?: string;
      };
      if (data.ok) {
        setReference(data.reference ?? "");
        setState("done");
      } else {
        setState("error");
        setError(data.message ?? "Please check your details and try again.");
      }
    } catch {
      setState("error");
      setError("Something went wrong. Please try again or call James on 0437 572 527.");
    }
  }

  if (state === "done") {
    return (
      <div className="border border-cream/20 bg-charcoal p-8 text-cream">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-burnt/20 text-burnt">
          <CheckIcon className="h-6 w-6" />
        </span>
        <h3 className="mt-5 font-display text-3xl font-semibold">Enquiry received</h3>
        <p className="mt-3 text-sm leading-relaxed text-cream/70">
          Thanks {form.name.split(" ")[0] || "—"}, your framing enquiry is in. James will be in
          touch shortly to talk through the piece, the presentation and the best way to frame
          your memories.
        </p>
        {reference && (
          <p className="mt-5 inline-block border border-cream/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-oak">
            Reference {reference}
          </p>
        )}
        <button
          onClick={() => {
            setState("idle");
            setFileName("");
          }}
          className="mt-6 block text-xs uppercase tracking-[0.2em] text-cream/60 transition hover:text-burnt"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className={`border border-cream/15 bg-charcoal text-cream ${
        compact ? "p-6" : "p-7 sm:p-9"
      }`}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow mb-2 block text-cream/55">Name</span>
          <input
            required
            value={form.name}
            onChange={update("name")}
            placeholder="Your name"
            className="field field-dark"
          />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block text-cream/55">Email</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={update("email")}
            placeholder="you@example.com"
            className="field field-dark"
          />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block text-cream/55">Phone</span>
          <input
            type="tel"
            value={form.phone}
            onChange={update("phone")}
            placeholder="04XX XXX XXX"
            className="field field-dark"
          />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block text-cream/55">Sport</span>
          <select value={form.sport} onChange={update("sport")} className="field field-dark">
            {SPORTS.map((s) => (
              <option key={s} value={s} className="text-charcoal">
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="eyebrow mb-2 block text-cream/55">Type of memorabilia</span>
          <select
            value={form.memorabiliaType}
            onChange={update("memorabiliaType")}
            className="field field-dark"
          >
            {MEMORABILIA_TYPES.map((s) => (
              <option key={s} value={s} className="text-charcoal">
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="eyebrow mb-2 block text-cream/55">Framing requirements</span>
          <select
            value={form.framingRequirements}
            onChange={update("framingRequirements")}
            className="field field-dark"
          >
            {FRAMING_OPTIONS.map((s) => (
              <option key={s} value={s} className="text-charcoal">
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="eyebrow mb-2 block text-cream/55">Additional details</span>
          <textarea
            rows={4}
            value={form.details}
            onChange={update("details")}
            placeholder="Tell us about the piece, its size, where it will hang and anything else worth knowing."
            className="field field-dark resize-none"
          />
        </label>

        <div className="sm:col-span-2">
          <span className="eyebrow mb-2 block text-cream/55">Photo of the piece (optional)</span>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex w-full items-center justify-center gap-3 border border-dashed border-cream/25 px-5 py-6 text-sm text-cream/60 transition hover:border-burnt hover:text-cream"
          >
            <UploadIcon className="h-5 w-5 text-burnt" />
            {fileName || "Click to attach a photo"}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
          />
          <p className="mt-2 text-xs text-cream/40">
            A photo helps James suggest the right presentation. Nothing is uploaded until you
            send the enquiry.
          </p>
        </div>
      </div>

      {state === "error" && <p className="mt-4 text-sm text-burnt">{error}</p>}

      <button
        type="submit"
        disabled={state === "loading"}
        className="btn btn-primary mt-6 w-full sm:w-auto"
      >
        {state === "loading" ? "Sending..." : "Enquire about framing"}
        <ArrowIcon className="h-4 w-4" />
      </button>
      <p className="mt-4 text-xs text-cream/40">
        Or call James directly on{" "}
        <a href="tel:0437572527" className="text-oak underline-offset-2 hover:underline">
          0437 572 527
        </a>
        .
      </p>
    </form>
  );
}
