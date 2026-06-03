"use client";

import { useEffect, useMemo, useState } from "react";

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

  useEffect(() => {
    let ignore = false;

    async function loadJobs() {
      if (!supabase) {
        setFeedback(
          "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to load scraped jobs from Supabase."
        );
        return;
      }

      const { data, error } = await supabase
        .from("jobs")
        .select(
          "id, title, company, location, salary_text, source_platform, apply_url, remote_flag, sponsorship_flag, scraped_at"
        )
        .order("scraped_at", { ascending: false })
        .limit(8);

      if (ignore) {
        return;
      }

      if (error) {
        setFeedback(error.message);
        return;
      }

      setJobs((data ?? []) as JobRecord[]);
    }

    void loadJobs();

    return () => {
      ignore = true;
    };
  }, [supabase]);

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

      <div className="mt-6 grid gap-3">
        {jobs.length === 0 ? (
          <div className="rounded-[1.5rem] border border-border bg-white/60 px-4 py-6 text-sm leading-7 text-muted">
            No jobs loaded yet. Once the first scraper run writes into
            `public.jobs`, the newest roles will show here.
          </div>
        ) : (
          jobs.map((job) => (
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
                    {job.location ? ` · ${job.location}` : ""}
                    {job.salary_text ? ` · ${job.salary_text}` : ""}
                  </p>
                  <p className="text-sm leading-7 text-muted">
                    Scraped on {formatDate(job.scraped_at)}
                  </p>
                </div>

                <a
                  className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-[#f5efe4]"
                  href={job.apply_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open apply URL
                </a>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
