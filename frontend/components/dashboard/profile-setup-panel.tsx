"use client";

import { useEffect, useMemo, useState, useTransition } from "react";

import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

type ProfileRecord = {
  id: string;
  full_name: string | null;
  target_country: string | null;
};

export function ProfileSetupPanel() {
  const supabase = useMemo(
    () => (isSupabaseConfigured() ? createBrowserSupabaseClient() : null),
    []
  );
  const [profile, setProfile] = useState<ProfileRecord | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [targetCountry, setTargetCountry] = useState("Australia");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    let ignore = false;

    async function loadProfile() {
      if (!supabase) {
        setFeedback(
          "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable profile setup."
        );
        return;
      }

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (ignore) {
        return;
      }

      if (userError) {
        setFeedback(userError.message);
        return;
      }

      if (!user) {
        setFeedback("Sign in first to initialize your profile.");
        return;
      }

      setUserId(user.id);

      const baseProfile = {
        id: user.id,
        full_name:
          typeof user.user_metadata?.full_name === "string"
            ? user.user_metadata.full_name
            : null,
        target_country: "Australia",
      };

      const { data, error } = await supabase
        .from("profiles")
        .upsert(baseProfile, {
          onConflict: "id",
          ignoreDuplicates: false,
        })
        .select("id, full_name, target_country")
        .single();

      if (ignore) {
        return;
      }

      if (error) {
        setFeedback(error.message);
        return;
      }

      const nextProfile = data as ProfileRecord;
      setProfile(nextProfile);
      setFullName(nextProfile.full_name ?? "");
      setTargetCountry(nextProfile.target_country ?? "Australia");
    }

    void loadProfile();

    return () => {
      ignore = true;
    };
  }, [supabase]);

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    if (!supabase || !userId) {
      setFeedback("Sign in and configure Supabase first.");
      return;
    }

    startTransition(async () => {
      const payload = {
        id: userId,
        full_name: fullName.trim() || null,
        target_country: targetCountry.trim() || null,
      };

      const { data, error } = await supabase
        .from("profiles")
        .upsert(payload, {
          onConflict: "id",
          ignoreDuplicates: false,
        })
        .select("id, full_name, target_country")
        .single();

      if (error) {
        setFeedback(error.message);
        return;
      }

      setProfile(data as ProfileRecord);
      setFeedback("Profile saved to Supabase.");
    });
  }

  return (
    <section className="card rounded-[1.75rem] p-6 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-muted">
            Profile setup
          </p>
          <h2 className="mt-2 text-3xl font-semibold">
            Save the basics your job search workflow needs
          </h2>
        </div>
        <span className="rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-muted">
          Table: profiles
        </span>
      </div>

      <form className="mt-8 grid gap-4" onSubmit={handleSave}>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-accent">
            Full name
          </span>
          <input
            className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none transition-colors focus:border-accent"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            placeholder="Sugiono"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-accent">
            Target country
          </span>
          <input
            className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none transition-colors focus:border-accent"
            value={targetCountry}
            onChange={(event) => setTargetCountry(event.target.value)}
            placeholder="Australia"
          />
        </label>

        <button
          className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-[#f5efe4] disabled:cursor-not-allowed disabled:opacity-70"
          type="submit"
          disabled={isPending}
        >
          {isPending ? "Saving..." : "Save profile"}
        </button>
      </form>

      <div className="mt-6 rounded-[1.5rem] border border-dashed border-border bg-white/60 p-4 text-sm leading-7 text-muted">
        {feedback ??
          "The first authenticated visit bootstraps a profiles row automatically using the Supabase user id."}
      </div>

      <div className="mt-6 rounded-[1.5rem] border border-border bg-white/75 p-5">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
          Current profile snapshot
        </p>
        <p className="mt-3 text-lg font-semibold">
          {profile?.full_name || "No full name saved yet"}
        </p>
        <p className="mt-2 text-sm leading-7 text-muted">
          Target country: {profile?.target_country || "Not set"}
        </p>
      </div>
    </section>
  );
}
