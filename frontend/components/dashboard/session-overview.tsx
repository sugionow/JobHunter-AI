"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

export function SessionOverview() {
  const router = useRouter();
  const supabase = useMemo(
    () => (isSupabaseConfigured() ? createBrowserSupabaseClient() : null),
    []
  );
  const [email, setEmail] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [metrics, setMetrics] = useState({
    jobs: "0",
    profiles: "0",
    applications: "0",
  });
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    let ignore = false;

    async function loadUser() {
      if (!supabase) {
        setFeedback(
          "Add frontend/.env.local values to enable session-aware dashboard data."
        );
        return;
      }

      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (ignore) {
        return;
      }

      if (error) {
        setFeedback(error.message);
        return;
      }

      setEmail(user?.email ?? null);

      const [{ count: jobsCount, error: jobsError }, { count: profilesCount, error: profilesError }, { count: applicationsCount, error: applicationsError }] =
        await Promise.all([
          supabase.from("jobs").select("*", { count: "exact", head: true }),
          user
            ? supabase
                .from("job_search_profiles")
                .select("*", { count: "exact", head: true })
                .eq("user_id", user.id)
            : Promise.resolve({ count: 0, error: null }),
          user
            ? supabase
                .from("applications")
                .select("*", { count: "exact", head: true })
                .eq("user_id", user.id)
            : Promise.resolve({ count: 0, error: null }),
        ]);

      if (ignore) {
        return;
      }

      if (jobsError || profilesError || applicationsError) {
        setFeedback(
          jobsError?.message ||
            profilesError?.message ||
            applicationsError?.message ||
            null
        );
        return;
      }

      setMetrics({
        jobs: String(jobsCount ?? 0),
        profiles: String(profilesCount ?? 0),
        applications: String(applicationsCount ?? 0),
      });
    }

    void loadUser();

    return () => {
      ignore = true;
    };
  }, [supabase]);

  function handleSignOut() {
    setFeedback(null);

    if (!supabase) {
      setFeedback(
        "Missing Supabase environment variables. Add them in frontend/.env.local first."
      );
      return;
    }

    startTransition(async () => {
      const { error } = await supabase.auth.signOut();

      if (error) {
        setFeedback(error.message);
        return;
      }

      router.push("/auth");
      router.refresh();
    });
  }

  return (
    <section className="card rounded-[1.75rem] p-6 sm:p-8">
      <p className="text-sm font-medium uppercase tracking-[0.22em] text-muted">
        Session overview
      </p>
      <h2 className="mt-2 text-3xl font-semibold">
        Keep auth simple while the data flows come online
      </h2>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "Saved jobs",
            value: metrics.jobs,
            hint: "Will fill from worker ingestion",
          },
          {
            label: "Profiles",
            value: metrics.profiles,
            hint: "Connects to job_search_profiles",
          },
          {
            label: "Applications",
            value: metrics.applications,
            hint: "Tracking table already modeled",
          },
        ].map((item) => (
          <article
            key={item.label}
            className="rounded-[1.5rem] border border-border bg-white/70 p-5"
          >
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted">
              {item.label}
            </p>
            <p className="mt-4 text-4xl font-semibold">{item.value}</p>
            <p className="mt-3 text-sm leading-7 text-muted">{item.hint}</p>
          </article>
        ))}
      </div>

      <div className="mt-6 rounded-[1.5rem] border border-dashed border-border bg-white/60 p-5">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
          Current auth state
        </p>
        <p className="mt-3 text-lg font-semibold">
          {email ? `Signed in as ${email}` : "No active browser session detected yet"}
        </p>
        <p className="mt-2 text-sm leading-7 text-muted">
          {feedback ??
            "Use the auth page first, then return here to start creating search profiles."}
        </p>
        <button
          className="mt-5 inline-flex items-center justify-center rounded-full border border-border bg-white/80 px-5 py-3 text-sm font-semibold text-accent disabled:cursor-not-allowed disabled:opacity-70"
          type="button"
          onClick={handleSignOut}
          disabled={isPending || !email}
        >
          {isPending ? "Signing out..." : "Sign out"}
        </button>
      </div>
    </section>
  );
}
