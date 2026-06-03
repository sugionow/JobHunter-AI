"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { useOptionalSupabase } from "@/hooks/use-optional-supabase";
import { getSupabaseUser } from "@/lib/supabase/auth";
import { PanelHeader } from "@/components/dashboard/panel-header";
import { PanelNote } from "@/components/dashboard/panel-note";

export function SessionOverview() {
  const router = useRouter();
  const supabase = useOptionalSupabase();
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
          "Add values in frontend/.env.local, then follow docs/SUPABASE_SETUP.md to enable real dashboard data."
        );
        return;
      }

      const { user, error } = await getSupabaseUser(supabase);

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
        "Missing Supabase environment variables. Fill frontend/.env.local first, then restart the dev server."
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
      <PanelHeader
        eyebrow="Session overview"
        title="Keep auth simple while the data flows come online"
      />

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
            className="rounded-[1.5rem] border border-border bg-white/76 p-5 shadow-[0_14px_34px_rgba(24,35,15,0.05)]"
          >
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted">
              {item.label}
            </p>
            <p className="mt-4 text-4xl font-semibold">{item.value}</p>
            <p className="mt-3 text-sm leading-7 text-muted">{item.hint}</p>
          </article>
        ))}
      </div>

      <PanelNote>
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
        {!email ? (
          <p className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-muted">
            Setup reference: docs/SUPABASE_SETUP.md
          </p>
        ) : null}
        <button
          className="mt-5 inline-flex items-center justify-center rounded-full border border-border bg-white/86 px-5 py-3 text-sm font-semibold text-accent shadow-[0_10px_24px_rgba(24,35,15,0.06)] disabled:cursor-not-allowed disabled:opacity-70"
          type="button"
          onClick={handleSignOut}
          disabled={isPending || !email}
        >
          {isPending ? "Signing out..." : "Sign out"}
        </button>
      </PanelNote>
    </section>
  );
}
