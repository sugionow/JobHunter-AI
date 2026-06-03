"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { createBrowserSupabaseClient } from "@/lib/supabase/client";

type AuthMode = "sign-in" | "sign-up";

export function AuthPanel() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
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

          setFeedback(
            "Account created. Check your inbox if email confirmation is enabled in Supabase."
          );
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
            : "Something went wrong while connecting to Supabase.";

        setFeedback(message);
      }
    });
  }

  return (
    <section className="card rounded-[2rem] p-6 sm:p-8">
      <div className="flex gap-2 rounded-full border border-border bg-white/70 p-1">
        <button
          className={`flex-1 rounded-full px-4 py-3 text-sm font-semibold transition-colors ${
            mode === "sign-in"
              ? "bg-accent text-[#f5efe4]"
              : "text-muted hover:bg-white"
          }`}
          type="button"
          onClick={() => setMode("sign-in")}
        >
          Sign in
        </button>
        <button
          className={`flex-1 rounded-full px-4 py-3 text-sm font-semibold transition-colors ${
            mode === "sign-up"
              ? "bg-accent text-[#f5efe4]"
              : "text-muted hover:bg-white"
          }`}
          type="button"
          onClick={() => setMode("sign-up")}
        >
          Create account
        </button>
      </div>

      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        {isSignUp ? (
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-accent">
              Full name
            </span>
            <input
              className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none transition-colors focus:border-accent"
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Sugiono"
              required
            />
          </label>
        ) : null}

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-accent">
            Email
          </span>
          <input
            className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none transition-colors focus:border-accent"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-accent">
            Password
          </span>
          <input
            className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none transition-colors focus:border-accent"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Minimum 6 characters"
            minLength={6}
            required
          />
        </label>

        <button
          className="inline-flex w-full items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-[#f5efe4] disabled:cursor-not-allowed disabled:opacity-70"
          type="submit"
          disabled={isPending}
        >
          {isPending
            ? "Connecting..."
            : isSignUp
              ? "Create account"
              : "Sign in"}
        </button>
      </form>

      <div className="mt-6 rounded-[1.5rem] border border-dashed border-border bg-white/60 p-4 text-sm leading-7 text-muted">
        {feedback ??
          "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in frontend/.env.local before testing auth."}
      </div>
    </section>
  );
}
