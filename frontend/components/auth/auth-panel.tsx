"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import type { FeedbackState } from "@/components/dashboard/panel-note";
import { useLanguage } from "@/components/providers/language-provider";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

type AuthMode = "sign-in" | "sign-up";

export function AuthPanel() {
  const router = useRouter();
  const { t } = useLanguage();
  const [mode, setMode] = useState<AuthMode>("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [isPending, startTransition] = useTransition();

  const isSignUp = mode === "sign-up";

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    startTransition(async () => {
      try {
        const supabase = createBrowserSupabaseClient();

        if (isSignUp) {
          const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: {
                full_name: fullName,
              },
            },
          });

          if (error) {
            throw error;
          }

          setFeedback({ message: t.authPanel.successSignup, tone: "success" });
          return;
        }

        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          throw error;
        }

        router.push("/dashboard");
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : t.authPanel.genericError;

        setFeedback({ message, tone: "error" });
      }
    });
  }

  return (
    <section className="auth-panel-shell">
      <div className="auth-panel-header">
        <div>
          <p className="landing-section-kicker">
            {isSignUp ? t.authPanel.createAccount : t.authPanel.signIn}
          </p>
          <h2 className="auth-panel-title">
            {isSignUp
              ? t.authPage.title
              : t.authPage.eyebrow}
          </h2>
        </div>
      </div>

      <div className="auth-mode-switch">
        <button
          className={`auth-mode-button ${
            mode === "sign-in"
              ? "auth-mode-button-active"
              : ""
          }`}
          type="button"
          onClick={() => setMode("sign-in")}
        >
          {t.authPanel.signIn}
        </button>
        <button
          className={`auth-mode-button ${
            mode === "sign-up"
              ? "auth-mode-button-active"
              : ""
          }`}
          type="button"
          onClick={() => setMode("sign-up")}
        >
          {t.authPanel.createAccount}
        </button>
      </div>

      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        {isSignUp ? (
          <label className="block">
            <span className="auth-input-label">
              {t.authPanel.fullName}
            </span>
            <input
              className="auth-input-shell"
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder={t.authPanel.fullNamePlaceholder}
              required
            />
          </label>
        ) : null}

        <label className="block">
            <span className="auth-input-label">
            {t.authPanel.email}
          </span>
          <input
            className="auth-input-shell"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={t.authPanel.emailPlaceholder}
            required
          />
        </label>

        <label className="block">
          <span className="auth-input-label">
            {t.authPanel.password}
          </span>
          <input
            className="auth-input-shell"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={t.authPanel.passwordPlaceholder}
            minLength={6}
            required
          />
        </label>

        <button
          className="auth-submit-button"
          type="submit"
          disabled={isPending}
        >
          {isPending
            ? t.authPanel.connecting
            : isSignUp
              ? t.authPanel.createAccount
              : t.authPanel.signIn}
        </button>
      </form>

      <div className={`auth-feedback-card auth-feedback-card-${feedback?.tone ?? "info"}`}>
        <div className="panel-note-head">
          <span className="panel-note-dot" />
          <span className="panel-note-label">
            {feedback?.tone === "success"
              ? "Success"
              : feedback?.tone === "error"
                ? "Error"
                : "Info"}
          </span>
        </div>
        {feedback?.message ?? t.authPanel.defaultFeedback}
      </div>
    </section>
  );
}
