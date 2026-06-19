"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { useOptionalSupabase } from "@/hooks/use-optional-supabase";
import { getSupabaseUser } from "@/lib/supabase/auth";
import { PanelHeader } from "@/components/dashboard/panel-header";
import { PanelNote, type FeedbackState } from "@/components/dashboard/panel-note";
import { useLanguage } from "@/components/providers/language-provider";

export function SessionOverview() {
  const router = useRouter();
  const supabase = useOptionalSupabase();
  const { t } = useLanguage();
  const [email, setEmail] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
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
        setFeedback({ message: t.sessionOverview.loadEnv, tone: "error" });
        return;
      }

      const { user, error } = await getSupabaseUser(supabase);

      if (ignore) {
        return;
      }

      if (error) {
        setFeedback({ message: error.message, tone: "error" });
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
        setFeedback({
          message:
            jobsError?.message || profilesError?.message || applicationsError?.message || "",
          tone: "error",
        });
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
  }, [supabase, t]);

  function handleSignOut() {
    setFeedback(null);

    if (!supabase) {
      setFeedback({ message: t.sessionOverview.missingEnv, tone: "error" });
      return;
    }

    startTransition(async () => {
      const { error } = await supabase.auth.signOut();

      if (error) {
        setFeedback({ message: error.message, tone: "error" });
        return;
      }

      router.push("/auth");
      router.refresh();
    });
  }

  return (
    <section className="panel-shell h-full p-6 sm:p-8">
      <PanelHeader
        eyebrow={t.sessionOverview.eyebrow}
        title={t.sessionOverview.title}
        badge={t.sessionOverview.badge}
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {t.sessionOverview.metrics.map((item, index) => (
          <article
            key={item.label}
            className="muted-card"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              {item.label}
            </p>
            <p className="mt-4 text-4xl font-semibold text-foreground">
              {[metrics.jobs, metrics.profiles, metrics.applications][index]}
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">{item.hint}</p>
          </article>
        ))}
      </div>

      <PanelNote tone={feedback?.tone ?? "info"}>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
          {t.sessionOverview.authState}
        </p>
        <p className="mt-3 text-lg font-semibold text-foreground">
          {email ? `${t.sessionOverview.signedInAs} ${email}` : t.sessionOverview.noSession}
        </p>
        <p className="mt-2 text-sm leading-7 text-muted">
          {feedback?.message ?? t.sessionOverview.defaultFeedback}
        </p>
        {!email ? (
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            {t.sessionOverview.setupReference}
          </p>
        ) : null}
        <button
          className="btn-secondary mt-5"
          type="button"
          onClick={handleSignOut}
          disabled={isPending || !email}
        >
          {isPending ? t.sessionOverview.signingOut : t.sessionOverview.signOut}
        </button>
      </PanelNote>
    </section>
  );
}
