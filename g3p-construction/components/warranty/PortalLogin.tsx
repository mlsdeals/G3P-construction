"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { MIN_PASSWORD, USERNAME_MAX, messageFor } from "@/lib/warranty";
import SubmitButton from "./SubmitButton";
import { Field, MessageBox, buttonClass } from "./ui";

export type LoginStep = "username" | "activate" | "password";

type CheckResult = { exists: boolean; needsActivation?: boolean; propertyAddress?: string; buyerName?: string };
type Reply<T> = { status: number; data: T | null; error: string | null };

async function postJson<T>(url: string, body: Record<string, string>): Promise<Reply<T>> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) return { status: res.status, data: null, error: data.error ?? messageFor("unavailable") };
    return { status: res.status, data, error: null };
  } catch {
    return { status: 0, data: null, error: messageFor("unavailable") };
  }
}

const checkUsername = (username: string) =>
  postJson<CheckResult>("/api/legacy-warranty/check-username", { username });

/**
 * Username first, then either activation or password. Every step is also a
 * plain form that works without JavaScript: the server redirects back with
 * ?activate= or ?username=, which the page turns into the initial props here.
 */
export default function PortalLogin({
  initialStep,
  initialUsername,
  initialError,
}: {
  initialStep: LoginStep;
  initialUsername: string;
  initialError: string | null;
}) {
  const [step, setStep] = useState(initialStep);
  const [username, setUsername] = useState(initialUsername);
  const [address, setAddress] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [error, setError] = useState(initialError);
  const [pending, setPending] = useState(false);

  const root = useRef<HTMLDivElement>(null);
  // Set once the visitor changes step, so focus never jumps on page load.
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) root.current?.querySelector<HTMLElement>("[data-step-focus]")?.focus();
  }, [step]);

  function applyCheck(result: CheckResult) {
    if (!result.exists) {
      setStep("username");
      setError(messageFor("username_not_found"));
      return;
    }
    setAddress(result.propertyAddress ?? "");
    setBuyerName((typed) => typed || (result.buyerName ?? ""));
    setStep(result.needsActivation ? "activate" : "password");
  }

  // Arriving by redirect, the URL holds only the username. Look up the rest.
  useEffect(() => {
    if (initialStep === "username") return;
    let ignore = false;
    checkUsername(initialUsername).then(({ data }) => {
      if (data && !ignore && !moved.current) applyCheck(data);
    });
    return () => {
      ignore = true;
    };
  }, [initialStep, initialUsername]);

  // Re-enable the buttons if the visitor returns with the browser's Back button.
  useEffect(() => {
    const reset = () => setPending(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  async function submitUsername(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError(null);
    const { data, error: failure } = await checkUsername(username);
    setPending(false);
    if (!data) return setError(failure);
    moved.current = true;
    setBuyerName("");
    applyCheck(data);
  }

  async function submitActivation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const fields: Record<string, string> = {};
    new FormData(event.currentTarget).forEach((value, key) => {
      if (typeof value === "string") fields[key] = value;
    });
    if (fields.password !== fields.confirmPassword) return setError(messageFor("password_mismatch"));

    setPending(true);
    setError(null);
    const reply = await postJson<{ redirect: string }>("/api/legacy-warranty/activate", fields);
    if (reply.data) {
      // Stay pending until the portal loads.
      window.location.assign(reply.data.redirect);
      return;
    }
    setPending(false);
    setError(reply.error);
    if (reply.status === 409) {
      moved.current = true;
      setStep("password");
    }
  }

  function startOver() {
    moved.current = true;
    setStep("username");
    setUsername("");
    setAddress("");
    setBuyerName("");
    setError(null);
  }

  const identity = (
    <p className="break-words rounded-[26px] border border-gold/50 bg-obsidian px-5 py-3.5 text-center font-mono text-[13px] font-bold uppercase leading-relaxed tracking-[0.08em] text-gold-light">
      {address || username}
    </p>
  );
  const switchUsername = (
    <Link
      href="/legacy-warranty#portal-login"
      className="tap w-full justify-center text-silver underline decoration-gold/60 underline-offset-4"
      onClick={(event) => {
        event.preventDefault();
        startOver();
      }}
    >
      Use a different username
    </Link>
  );
  const alert = error && <MessageBox tone="error">{error}</MessageBox>;

  return (
    <div ref={root} className="mt-7">
      {step === "username" && (
        <form action="/api/legacy-warranty/check-username" method="post" onSubmit={submitUsername} className="space-y-5">
          <div>
            <Field
              id="username"
              label="Property Username"
              placeholder="GalindoGroup3338"
              required
              maxLength={USERNAME_MAX}
              autoComplete="username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              aria-describedby="username-help"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              data-step-focus
            />
            <p id="username-help" className="mt-2 text-sm leading-relaxed text-muted">
              Enter the GalindoGroup username from your closing packet.
            </p>
          </div>
          {alert}
          <button type="submit" disabled={pending} className={`${buttonClass} w-full text-lg`}>
            {pending ? "Checking…" : "Continue"}
          </button>
        </form>
      )}

      {step === "activate" && (
        <form action="/api/legacy-warranty/activate" method="post" onSubmit={submitActivation} className="space-y-5">
          {identity}
          <div>
            <h3 tabIndex={-1} data-step-focus className="text-2xl font-bold uppercase leading-tight outline-none">
              Activate Your Portal
            </h3>
            <p className="mt-2 leading-relaxed text-silver">
              Create your password below. Next time, sign in with this username and password.
            </p>
          </div>
          {/* Shown so password managers save the username with the new password. */}
          <Field id="username" label="Property Username" value={username} readOnly autoComplete="username" />
          <Field
            id="buyerName"
            label="Full Name"
            required
            maxLength={200}
            autoComplete="name"
            value={buyerName}
            onChange={(event) => setBuyerName(event.target.value)}
          />
          <Field id="email" label="Email Address" type="email" required maxLength={200} autoComplete="email" />
          <Field id="phone" label="Phone Number" type="tel" required maxLength={40} autoComplete="tel" />
          <Field
            id="password"
            label={`Create Password (min ${MIN_PASSWORD} characters)`}
            type="password"
            required
            minLength={MIN_PASSWORD}
            maxLength={200}
            autoComplete="new-password"
          />
          <Field
            id="confirmPassword"
            label="Confirm Password"
            type="password"
            required
            maxLength={200}
            autoComplete="new-password"
          />
          {alert}
          <button type="submit" disabled={pending} className={`${buttonClass} w-full px-4 text-lg`}>
            {pending ? "Activating…" : "Activate & Enter Portal"}
          </button>
          {switchUsername}
        </form>
      )}

      {step === "password" && (
        <form action="/api/legacy-warranty/login" method="post" className="space-y-5">
          {identity}
          {/* Off screen, for password managers and the form post. */}
          <input name="code" value={username} readOnly autoComplete="username" tabIndex={-1} aria-hidden="true" className="sr-only" />
          <Field
            id="password"
            label="Password"
            type="password"
            required
            maxLength={200}
            autoComplete="current-password"
            data-step-focus
          />
          {alert}
          <SubmitButton pendingLabel="Signing in…" className={`${buttonClass} w-full text-lg`}>Sign In</SubmitButton>
          {switchUsername}
        </form>
      )}
    </div>
  );
}
