"use client";

import { useEffect, useMemo, useState, useTransition } from "react";

import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

type ApplicationRecord = {
  id: string;
  status: "saved" | "reviewing" | "ready_to_apply" | "applied" | "skipped";
  created_at: string;
  applied_at: string | null;
  job: {
    id: string;
    title: string;
    company: string;
    source_platform: string;
    apply_url: string;
    location: string | null;
  } | null;
};

type RawApplicationRecord = {
  id: string;
  status: ApplicationRecord["status"];
  created_at: string;
  applied_at: string | null;
  job:
    | Array<{
        id: string;
        title: string;
        company: string;
        source_platform: string;
        apply_url: string;
        location: string | null;
      }>
    | null;
};

const applicationStatuses: ApplicationRecord["status"][] = [
  "saved",
  "reviewing",
  "ready_to_apply",
  "applied",
  "skipped",
];

function formatDate(value: string | null) {
  if (!value) {
    return "Not applied yet";
  }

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

export function ApplicationsPanel() {
  const supabase = useMemo(
    () => (isSupabaseConfigured() ? createBrowserSupabaseClient() : null),
    []
  );
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    let ignore = false;

    async function loadApplications() {
      if (!supabase) {
        setFeedback(
          "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to load application tracking."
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
        setFeedback("Sign in first to track saved and applied jobs.");
        return;
      }

      setUserId(user.id);

      const { data, error } = await supabase
        .from("applications")
        .select(
          "id, status, created_at, applied_at, job:jobs(id, title, company, source_platform, apply_url, location)"
        )
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(10);

      if (ignore) {
        return;
      }

      if (error) {
        setFeedback(error.message);
        return;
      }

      const normalized = ((data ?? []) as RawApplicationRecord[]).map(
        (application) => ({
          ...application,
          job: application.job?.[0] ?? null,
        })
      );

      setApplications(normalized);
    }

    void loadApplications();

    return () => {
      ignore = true;
    };
  }, [supabase]);

  function handleStatusChange(id: string, status: ApplicationRecord["status"]) {
    setFeedback(null);

    if (!supabase || !userId) {
      setFeedback("Sign in and configure Supabase first.");
      return;
    }

    startTransition(async () => {
      const { error } = await supabase
        .from("applications")
        .update({
          status,
          applied_at: status === "applied" ? new Date().toISOString() : null,
        })
        .eq("id", id)
        .eq("user_id", userId);

      if (error) {
        setFeedback(error.message);
        return;
      }

      setApplications((current) =>
        current.map((item) =>
          item.id === id
            ? {
                ...item,
                status,
                applied_at:
                  status === "applied" ? new Date().toISOString() : null,
              }
            : item
        )
      );
      setFeedback("Application status updated.");
    });
  }

  return (
    <section className="card rounded-[1.75rem] p-6 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-muted">
            Application tracker
          </p>
          <h2 className="mt-2 text-3xl font-semibold">
            Move shortlisted jobs from saved to ready-to-apply
          </h2>
        </div>
        <span className="rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-muted">
          Table: applications
        </span>
      </div>

      <div className="mt-6 rounded-[1.5rem] border border-dashed border-border bg-white/60 p-4 text-sm leading-7 text-muted">
        {feedback ??
          "Use the jobs feed to save a role first, then manage its progress here."}
      </div>

      <div className="mt-6 grid gap-3">
        {applications.length === 0 ? (
          <div className="rounded-[1.5rem] border border-border bg-white/60 px-4 py-6 text-sm leading-7 text-muted">
            No tracked applications yet.
          </div>
        ) : (
          applications.map((application) => (
            <article
              key={application.id}
              className="rounded-[1.5rem] border border-border bg-white/75 p-5"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-semibold">
                      {application.job?.title ?? "Unknown job"}
                    </h3>
                    <span className="pill rounded-full px-3 py-1 text-xs font-medium">
                      {application.status}
                    </span>
                    {application.job?.source_platform ? (
                      <span className="pill rounded-full px-3 py-1 text-xs font-medium">
                        {application.job.source_platform}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {application.job?.company ?? "Unknown company"}
                    {application.job?.location
                      ? ` | ${application.job.location}`
                      : ""}
                  </p>
                  <p className="text-sm leading-7 text-muted">
                    Applied: {formatDate(application.applied_at)}
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <select
                    className="rounded-full border border-border bg-white/80 px-4 py-3 text-sm font-medium text-accent outline-none"
                    value={application.status}
                    onChange={(event) =>
                      handleStatusChange(
                        application.id,
                        event.target.value as ApplicationRecord["status"]
                      )
                    }
                    disabled={isPending}
                  >
                    {applicationStatuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>

                  {application.job?.apply_url ? (
                    <a
                      className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-[#f5efe4]"
                      href={application.job.apply_url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open apply URL
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
