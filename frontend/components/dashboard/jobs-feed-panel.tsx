"use client";

import { useEffect, useMemo, useState, useTransition } from "react";

import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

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

function formatDate(value: string) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export function JobsFeedPanel() {
  const supabase = useMemo(
    () => (isSupabaseConfigured() ? createBrowserSupabaseClient() : null),
    []
  );
  const [jobs, setJobs] = useState<JobRecord[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("Australia");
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
        setFeedback(
          "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to load scraped jobs from Supabase."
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
        setFeedback(error.message);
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
        setFeedback(applicationError.message);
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
  }, [supabase]);

  function handleSaveJob(job: JobRecord) {
    setFeedback(null);

    if (!supabase || !userId) {
      setFeedback("Sign in first to save a job into the tracker.");
      return;
    }

    if (savedApplications[job.id]) {
      setFeedback("This job is already saved in your tracker.");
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
        setFeedback(error.message);
        return;
      }

      const next = data as ApplicationLookup;
      setSavedApplications((current) => ({
        ...current,
        [job.id]: next,
      }));
      setFeedback("Job saved to application tracker.");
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
    <section className="card rounded-[1.75rem] p-6 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-muted">
            Jobs feed
          </p>
          <h2 className="mt-2 text-3xl font-semibold">
            Fresh listings from the scraper pipeline will land here
          </h2>
        </div>
        <span className="rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-muted">
          Table: jobs
        </span>
      </div>

      <div className="mt-6 rounded-[1.5rem] border border-dashed border-border bg-white/60 p-4 text-sm leading-7 text-muted">
        {feedback ??
          "This panel reads the newest jobs from public.jobs and is ready for worker ingestion."}
      </div>

      <div className="mt-6 grid gap-4 rounded-[1.5rem] border border-border bg-white/60 p-4 lg:grid-cols-[1.2fr_1fr_auto_auto]">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-accent">
            Search title or company
          </span>
          <input
            className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none transition-colors focus:border-accent"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Laravel Developer"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-accent">
            Location keyword
          </span>
          <input
            className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none transition-colors focus:border-accent"
            value={locationFilter}
            onChange={(event) => setLocationFilter(event.target.value)}
            placeholder="Australia"
          />
        </label>

        <label className="flex items-center gap-3 rounded-2xl border border-border bg-white/80 px-4 py-4">
          <input
            checked={remoteOnly}
            onChange={(event) => setRemoteOnly(event.target.checked)}
            type="checkbox"
          />
          <span className="text-sm font-medium text-accent">Remote only</span>
        </label>

        <label className="flex items-center gap-3 rounded-2xl border border-border bg-white/80 px-4 py-4">
          <input
            checked={sponsorshipOnly}
            onChange={(event) => setSponsorshipOnly(event.target.checked)}
            type="checkbox"
          />
          <span className="text-sm font-medium text-accent">
            Sponsorship only
          </span>
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted">
        <span className="rounded-full bg-white/70 px-4 py-2 font-medium">
          Showing {filteredJobs.length} of {jobs.length} jobs
        </span>
        <button
          className="rounded-full border border-border bg-white/80 px-4 py-2 font-medium text-accent"
          type="button"
          onClick={() => {
            setSearchTerm("");
            setLocationFilter("Australia");
            setRemoteOnly(false);
            setSponsorshipOnly(false);
          }}
        >
          Reset filters
        </button>
      </div>

      <div className="mt-6 grid gap-3">
        {jobs.length === 0 ? (
          <div className="rounded-[1.5rem] border border-border bg-white/60 px-4 py-6 text-sm leading-7 text-muted">
            No jobs loaded yet. Once the first scraper run writes into
            `public.jobs`, the newest roles will show here.
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="rounded-[1.5rem] border border-border bg-white/60 px-4 py-6 text-sm leading-7 text-muted">
            No jobs match the current filters. Try clearing the location or
            turning off the strict filters.
          </div>
        ) : (
          filteredJobs.map((job) => (
            <article
              key={job.id}
              className="rounded-[1.5rem] border border-border bg-white/75 p-5"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-semibold">{job.title}</h3>
                    <span className="pill rounded-full px-3 py-1 text-xs font-medium">
                      {job.source_platform}
                    </span>
                    {job.remote_flag ? (
                      <span className="pill rounded-full px-3 py-1 text-xs font-medium">
                        Remote
                      </span>
                    ) : null}
                    {job.sponsorship_flag ? (
                      <span className="pill rounded-full px-3 py-1 text-xs font-medium">
                        Sponsorship
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {job.company}
                    {job.location ? ` | ${job.location}` : ""}
                    {job.salary_text ? ` | ${job.salary_text}` : ""}
                  </p>
                  <p className="text-sm leading-7 text-muted">
                    Scraped on {formatDate(job.scraped_at)}
                  </p>
                </div>

                <a
                  className="inline-flex items-center justify-center rounded-full border border-border bg-white/80 px-5 py-3 text-sm font-semibold text-accent"
                  href={job.apply_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open apply URL
                </a>
                <button
                  className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-[#f5efe4] disabled:cursor-not-allowed disabled:opacity-70"
                  type="button"
                  onClick={() => handleSaveJob(job)}
                  disabled={isPending || Boolean(savedApplications[job.id])}
                >
                  {savedApplications[job.id]
                    ? `Tracked: ${savedApplications[job.id].status}`
                    : isPending
                      ? "Saving..."
                      : "Save to tracker"}
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
