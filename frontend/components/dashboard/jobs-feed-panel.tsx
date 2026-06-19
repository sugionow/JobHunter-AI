"use client";

import { useEffect, useMemo, useState, useTransition } from "react";

import { useOptionalSupabase } from "@/hooks/use-optional-supabase";
import { getSupabaseUser } from "@/lib/supabase/auth";
import { PanelHeader } from "@/components/dashboard/panel-header";
import { PanelNote, type FeedbackState } from "@/components/dashboard/panel-note";
import { useLanguage } from "@/components/providers/language-provider";

type JobRecord = {
  id: string;
  title: string;
  company: string;
  location: string | null;
  salary_text: string | null;
  source_platform: string;
  apply_url: string;
  remote_flag: boolean;
  sponsorship_flag: boolean;
  scraped_at: string;
};

type ApplicationLookup = {
  id: string;
  job_id: string;
  status: string;
};

function formatDate(value: string, locale: string) {
  try {
    return new Intl.DateTimeFormat(locale, {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export function JobsFeedPanel() {
  const supabase = useOptionalSupabase();
  const { lang, t } = useLanguage();
  const [jobs, setJobs] = useState<JobRecord[]>([]);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [sponsorshipOnly, setSponsorshipOnly] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [savedApplications, setSavedApplications] = useState<
    Record<string, ApplicationLookup>
  >({});
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    let ignore = false;

    async function loadJobs() {
      if (!supabase) {
        setFeedback({ message: t.jobsFeed.missingEnv, tone: "error" });
        return;
      }

      const { user, error: userError } = await getSupabaseUser(supabase);

      if (ignore) {
        return;
      }

      if (userError) {
        setFeedback({ message: userError.message, tone: "error" });
        return;
      }

      setUserId(user?.id ?? null);

      const { data, error } = await supabase
        .from("jobs")
        .select(
          "id, title, company, location, salary_text, source_platform, apply_url, remote_flag, sponsorship_flag, scraped_at"
        )
        .order("scraped_at", { ascending: false })
        .limit(24);

      if (ignore) {
        return;
      }

      if (error) {
        setFeedback({ message: error.message, tone: "error" });
        return;
      }

      setJobs((data ?? []) as JobRecord[]);

      if (!user) {
        return;
      }

      const { data: applicationData, error: applicationError } = await supabase
        .from("applications")
        .select("id, job_id, status")
        .eq("user_id", user.id);

      if (ignore) {
        return;
      }

      if (applicationError) {
        setFeedback({ message: applicationError.message, tone: "error" });
        return;
      }

      const lookup = Object.fromEntries(
        ((applicationData ?? []) as ApplicationLookup[]).map((application) => [
          application.job_id,
          application,
        ])
      );

      setSavedApplications(lookup);
    }

    void loadJobs();

    return () => {
      ignore = true;
    };
  }, [supabase, t]);

  function handleSaveJob(job: JobRecord) {
    setFeedback(null);

    if (!supabase || !userId) {
      setFeedback({ message: t.jobsFeed.signInFirst, tone: "error" });
      return;
    }

    if (savedApplications[job.id]) {
      setFeedback({ message: t.jobsFeed.alreadySaved, tone: "info" });
      return;
    }

    startTransition(async () => {
      const { data, error } = await supabase
        .from("applications")
        .insert({
          user_id: userId,
          job_id: job.id,
          status: "saved",
        })
        .select("id, job_id, status")
        .single();

      if (error) {
        setFeedback({ message: error.message, tone: "error" });
        return;
      }

      const next = data as ApplicationLookup;
      setSavedApplications((current) => ({
        ...current,
        [job.id]: next,
      }));
      setFeedback({ message: t.jobsFeed.saved, tone: "success" });
    });
  }

  const filteredJobs = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    const normalizedLocation = locationFilter.trim().toLowerCase();

    return jobs.filter((job) => {
      const haystack =
        `${job.title} ${job.company} ${job.location ?? ""} ${job.salary_text ?? ""}`.toLowerCase();

      if (normalizedSearch && !haystack.includes(normalizedSearch)) {
        return false;
      }

      if (
        normalizedLocation &&
        !(job.location ?? "").toLowerCase().includes(normalizedLocation)
      ) {
        return false;
      }

      if (remoteOnly && !job.remote_flag) {
        return false;
      }

      if (sponsorshipOnly && !job.sponsorship_flag) {
        return false;
      }

      return true;
    });
  }, [jobs, locationFilter, remoteOnly, searchTerm, sponsorshipOnly]);

  return (
    <section className="panel-shell p-6 sm:p-8">
      <PanelHeader
        eyebrow={t.jobsFeed.eyebrow}
        title={t.jobsFeed.title}
        badge={t.jobsFeed.badge}
      />

      <PanelNote tone={feedback?.tone ?? "info"}>
        {feedback?.message ?? t.jobsFeed.defaultFeedback}
      </PanelNote>

      <div className="mt-6 grid gap-4 rounded-[1rem] border border-slate-200 bg-slate-50/85 p-4 lg:grid-cols-[1.2fr_1fr_auto_auto]">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-foreground">
            {t.jobsFeed.searchLabel}
          </span>
          <input
            className="input-shell"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder={t.jobsFeed.searchPlaceholder}
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-foreground">
            {t.jobsFeed.locationLabel}
          </span>
          <input
            className="input-shell"
            value={locationFilter}
            onChange={(event) => setLocationFilter(event.target.value)}
            placeholder={t.jobsFeed.locationPlaceholder}
          />
        </label>

        <label className="check-row">
          <input
            checked={remoteOnly}
            onChange={(event) => setRemoteOnly(event.target.checked)}
            type="checkbox"
          />
          <span className="text-sm font-medium text-foreground">{t.jobsFeed.remoteOnly}</span>
        </label>

        <label className="check-row">
          <input
            checked={sponsorshipOnly}
            onChange={(event) => setSponsorshipOnly(event.target.checked)}
            type="checkbox"
          />
          <span className="text-sm font-medium text-foreground">
            {t.jobsFeed.sponsorshipOnly}
          </span>
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted">
        <span className="rounded-full border border-slate-200 bg-white px-4 py-2 font-medium text-foreground">
          {t.jobsFeed.showing} {filteredJobs.length} {t.jobsFeed.of} {jobs.length}{" "}
          {t.jobsFeed.jobs}
        </span>
        <button
          className="btn-secondary rounded-full px-4 py-2"
          type="button"
          onClick={() => {
            setSearchTerm("");
            setLocationFilter("");
            setRemoteOnly(false);
            setSponsorshipOnly(false);
          }}
        >
          {t.jobsFeed.reset}
        </button>
      </div>

      <div className="mt-6">
        {jobs.length === 0 ? (
          <div className="rounded-[1.25rem] border border-slate-200 bg-white px-4 py-6 text-sm leading-7 text-muted">
            {t.jobsFeed.empty}
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="rounded-[1.25rem] border border-slate-200 bg-white px-4 py-6 text-sm leading-7 text-muted">
            {t.jobsFeed.emptyFiltered}
          </div>
        ) : (
          <div className="overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white">
            <div className="overflow-x-auto">
              <table className="admin-table min-w-[920px]">
                <thead className="bg-slate-50/90">
                  <tr>
                    <th>{t.jobsFeed.role}</th>
                    <th>{t.jobsFeed.company}</th>
                    <th>{t.jobsFeed.location}</th>
                    <th>{t.jobsFeed.compensation}</th>
                    <th>{t.jobsFeed.flags}</th>
                    <th>{t.jobsFeed.scraped}</th>
                    <th>{t.jobsFeed.actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredJobs.map((job) => (
                    <tr key={job.id}>
                      <td>
                        <div className="min-w-[220px]">
                          <p className="font-semibold text-foreground">{job.title}</p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            <span className="pill rounded-full px-3 py-1 text-xs font-semibold text-blue-700">
                              {job.source_platform}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <p className="font-medium text-foreground">{job.company}</p>
                      </td>
                      <td>
                        <p className="text-sm text-muted">
                          {job.location ?? t.jobsFeed.notSpecified}
                        </p>
                      </td>
                      <td>
                        <p className="text-sm text-muted">
                          {job.salary_text ?? t.jobsFeed.notListed}
                        </p>
                      </td>
                      <td>
                        <div className="flex flex-wrap gap-2">
                          {job.remote_flag ? (
                            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                              {t.jobsFeed.remote}
                            </span>
                          ) : null}
                          {job.sponsorship_flag ? (
                            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                              {t.jobsFeed.sponsorship}
                            </span>
                          ) : null}
                          {!job.remote_flag && !job.sponsorship_flag ? (
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                              {t.jobsFeed.standard}
                            </span>
                          ) : null}
                        </div>
                      </td>
                      <td>
                        <p className="text-sm text-muted">
                          {formatDate(job.scraped_at, lang === "id" ? "id-ID" : "en-US")}
                        </p>
                      </td>
                      <td>
                        <div className="flex min-w-[180px] flex-col gap-2">
                          <a
                            className="btn-secondary px-4 py-2.5"
                            href={job.apply_url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {t.jobsFeed.openApplyUrl}
                          </a>
                          <button
                            className="btn-primary px-4 py-2.5"
                            type="button"
                            onClick={() => handleSaveJob(job)}
                            disabled={isPending || Boolean(savedApplications[job.id])}
                          >
                            {savedApplications[job.id]
                              ? `${t.jobsFeed.tracked}: ${
                                  t.applications.statuses[
                                    savedApplications[job.id].status as keyof typeof t.applications.statuses
                                  ] ?? savedApplications[job.id].status
                                }`
                              : isPending
                                ? t.jobsFeed.saving
                                : t.jobsFeed.saveToTracker}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
