"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

const PROJECT_TYPES = [
  "General Contracting",
  "Home Remodeling",
  "Kitchen Remodel",
  "Bathroom Remodel",
  "Investment Property Renovation",
  "Other",
];

const BUDGETS = ["Under $25k", "$25k–$75k", "$75k–$150k", "$150k–$300k", "$300k+", "Not sure yet"];

type Status = "idle" | "submitting" | "success" | "error";

export default function EstimateForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const started = useRef(false);

  function handleFocusOnce() {
    if (started.current) return;
    started.current = true;
    trackEvent("estimate_form_started");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Submission failed");
      setStatus("success");
      trackEvent("estimate_form_submitted");
      form.reset();
    } catch (err) {
      console.error("Estimate form submission failed:", err);
      setStatus("error");
      setErrorMsg("Something went wrong sending your request. Please call or email us using the contact details on this page.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-gold/50 bg-gold/10 p-7 sm:p-9">
        <h3 className="text-3xl font-bold uppercase tracking-display">Request received.</h3>
        <p className="mt-4 leading-relaxed text-silver">
          Thanks for telling us about your project. We&rsquo;ll review the details and
          contact you about next steps.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} onFocus={handleFocusOnce} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" autoComplete="name" required />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" required />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field label="Project Address / ZIP" name="projectAddress" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField label="Project Type" name="projectType" options={PROJECT_TYPES} required />
        <SelectField label="Approximate Budget" name="approxBudget" options={BUDGETS} />
      </div>
      <Field label="Desired Start Date" name="desiredStart" />
      <div>
        <label htmlFor="description" className="label mb-2 block">
          Project Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          className="field"
          placeholder="What would you like done? Tell us about the property, its condition, and your goals."
        />
      </div>

      {status === "error" && <p role="alert" className="text-sm leading-relaxed text-danger">{errorMsg}</p>}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn btn-gold min-h-[60px] w-full text-lg"
      >
        {status === "submitting" ? "Sending…" : "Request Estimate"}
      </button>
      <p className="text-sm leading-relaxed text-muted">
        We use your details to respond to your request. See our{" "}
        <Link href="/privacy" className="link">Privacy Policy</Link>.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="label mb-2 block">
        {label} {required && <span className="text-gold">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="field"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
  required = false,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="label mb-2 block">
        {label} {required && <span className="text-gold">*</span>}
      </label>
      <select
        id={name}
        name={name}
        required={required}
        defaultValue=""
        className="field"
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
