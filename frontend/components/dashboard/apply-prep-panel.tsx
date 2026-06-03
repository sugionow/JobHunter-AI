"use client";

import { useEffect, useMemo, useState, useTransition } from "react";

import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

type PrepCv = {
  id: string;
  file_name: string;
  is_primary: boolean;
};

type PrepApplication = {
  id: string;
  status: "saved" | "reviewing" | "ready_to_apply" | "applied" | "skipped";
  cover_letter_text: string | null;
  cv_id: string | null;
  job:
    | {
        title: string;
        company: string;
        apply_url: string;
      }
    | null;
};

type RawPrepApplication = {
  id: string;
  status: PrepApplication["status"];
  cover_letter_text: string | null;
  cv_id: string | null;
  job:
    | Array<{
        title: string;
        company: string;
        apply_url: string;
      }>
    | null;
};

export function ApplyPrepPanel() {
  const supabase = useMemo(
    () => (isSupabaseConfigured() ? createBrowserSupabaseClient() : null),
    []
  );
  const [applications, setApplications] = useState<PrepApplication[]>([]);
  const [cvFiles, setCvFiles] = useState<PrepCv[]>([]);
  const [selectedApplicationId, setSelectedApplicationId] = useState("");
  const [selectedCvId, setSelectedCvId] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [checklist, setChecklist] = useState({
    cvReady: true,
    coverLetterReady: true,
    profileReviewed: true,
  });
  const [isPending, startTransition] = useTransition();

  const selectedApplication =
    applications.find((application) => application.id === selectedApplicationId) ?? null;

  useEffect(() => {
    let ignore = false;

    async function loadPrepData() {
      if (!supabase) {
        setFeedback(
          "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable apply prep."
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
        setFeedback("Sign in first to prepare applications for manual submit.");
        return;
      }

      setUserId(user.id);

      const [{ data: applicationData, error: applicationError }, { data: cvData, error: cvError }] =
        await Promise.all([
          supabase
            .from("applications")
            .select(
              "id, status, cover_letter_text, cv_id, job:jobs(title, company, apply_url)"
            )
            .eq("user_id", user.id)
            .in("status", ["reviewing", "ready_to_apply"])
            .order("created_at", { ascending: false })
            .limit(10),
          supabase
            .from("cvs")
            .select("id, file_name, is_primary")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false }),
        ]);

      if (ignore) {
        return;
      }

      if (applicationError || cvError) {
        setFeedback(applicationError?.message || cvError?.message || null);
        return;
      }

      const normalizedApplications = ((applicationData ?? []) as RawPrepApplication[]).map(
        (application) => ({
          ...application,
          job: application.job?.[0] ?? null,
        })
      );

      const normalizedCvs = (cvData ?? []) as PrepCv[];

      setApplications(normalizedApplications);
      setCvFiles(normalizedCvs);

      if (normalizedApplications.length > 0) {
        const firstApplication = normalizedApplications[0];
        setSelectedApplicationId(firstApplication.id);
        setSelectedCvId(
          firstApplication.cv_id ??
            normalizedCvs.find((cv) => cv.is_primary)?.id ??
            normalizedCvs[0]?.id ??
            ""
        );
      } else if (normalizedCvs.length > 0) {
        setSelectedCvId(
          normalizedCvs.find((cv) => cv.is_primary)?.id ?? normalizedCvs[0].id
        );
      }
    }

    void loadPrepData();

    return () => {
      ignore = true;
    };
  }, [supabase]);

  function handleApplicationChange(nextId: string) {
    setSelectedApplicationId(nextId);
    const nextApplication =
      applications.find((application) => application.id === nextId) ?? null;

    if (nextApplication?.cv_id) {
      setSelectedCvId(nextApplication.cv_id);
      return;
    }

    setSelectedCvId(
      cvFiles.find((cv) => cv.is_primary)?.id ?? cvFiles[0]?.id ?? ""
    );
  }

  function handleMarkReady() {
    setFeedback(null);

    if (!supabase || !userId || !selectedApplication) {
      setFeedback("Choose an application and configure Supabase first.");
      return;
    }

    if (!selectedCvId) {
      setFeedback("Select a CV before marking this application ready.");
      return;
    }

    if (!checklist.cvReady || !checklist.coverLetterReady || !checklist.profileReviewed) {
      setFeedback("Finish the prep checklist before marking this ready.");
      return;
    }

    startTransition(async () => {
      const { error } = await supabase
        .from("applications")
        .update({
          status: "ready_to_apply",
          cv_id: selectedCvId,
        })
        .eq("id", selectedApplication.id)
        .eq("user_id", userId);

      if (error) {
        setFeedback(error.message);
        return;
      }

      setApplications((current) =>
        current.map((application) =>
          application.id === selectedApplication.id
            ? {
                ...application,
                status: "ready_to_apply",
                cv_id: selectedCvId,
              }
            : application
        )
      );

      setFeedback("Application marked ready for the final manual apply step.");
    });
  }

  return (
    <section className="card rounded-[1.75rem] p-6 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-muted">
            Apply prep
          </p>
          <h2 className="mt-2 text-3xl font-semibold">
            Finalize CV choice and review checks before the last submit click
          </h2>
        </div>
        <span className="rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-muted">
          Semi-auto handoff
        </span>
      </div>

      <div className="mt-6 rounded-[1.5rem] border border-dashed border-border bg-white/60 p-4 text-sm leading-7 text-muted">
        {feedback ??
          "This panel prepares a tracked application for the manual final-submit stage."}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-accent">
              Select application
            </span>
            <select
              className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm outline-none"
              value={selectedApplicationId}
              onChange={(event) => handleApplicationChange(event.target.value)}
            >
              <option value="">Choose a reviewing application</option>
              {applications.map((application) => (
                <option key={application.id} value={application.id}>
                  {application.job?.title ?? "Unknown role"} -{" "}
                  {application.job?.company ?? "Unknown company"}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-accent">
              Primary CV for this apply
            </span>
            <select
              className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm outline-none"
              value={selectedCvId}
              onChange={(event) => setSelectedCvId(event.target.value)}
            >
              <option value="">Choose a CV</option>
              {cvFiles.map((cv) => (
                <option key={cv.id} value={cv.id}>
                  {cv.file_name}
                  {cv.is_primary ? " (Primary)" : ""}
                </option>
              ))}
            </select>
          </label>

          <div className="rounded-[1.5rem] border border-border bg-white/70 p-5">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
              Selected role
            </p>
            <p className="mt-3 text-lg font-semibold">
              {selectedApplication?.job?.title ?? "No application selected"}
            </p>
            <p className="mt-2 text-sm leading-7 text-muted">
              {selectedApplication?.job?.company ?? "Choose an application from the list"}
            </p>
            <p className="text-sm leading-7 text-muted">
              Current status: {selectedApplication?.status ?? "N/A"}
            </p>
          </div>
        </div>

        <div className="rounded-[1.5rem] border border-border bg-white/70 p-5">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
            Readiness checklist
          </p>

          <div className="mt-5 grid gap-3">
            <label className="flex items-center gap-3 rounded-2xl border border-border bg-white/80 px-4 py-4">
              <input
                checked={checklist.cvReady}
                onChange={(event) =>
                  setChecklist((current) => ({
                    ...current,
                    cvReady: event.target.checked,
                  }))
                }
                type="checkbox"
              />
              <span className="text-sm font-medium text-accent">
                CV has been reviewed for this role
              </span>
            </label>

            <label className="flex items-center gap-3 rounded-2xl border border-border bg-white/80 px-4 py-4">
              <input
                checked={checklist.coverLetterReady}
                onChange={(event) =>
                  setChecklist((current) => ({
                    ...current,
                    coverLetterReady: event.target.checked,
                  }))
                }
                type="checkbox"
              />
              <span className="text-sm font-medium text-accent">
                Cover letter draft has been tailored
              </span>
            </label>

            <label className="flex items-center gap-3 rounded-2xl border border-border bg-white/80 px-4 py-4">
              <input
                checked={checklist.profileReviewed}
                onChange={(event) =>
                  setChecklist((current) => ({
                    ...current,
                    profileReviewed: event.target.checked,
                  }))
                }
                type="checkbox"
              />
              <span className="text-sm font-medium text-accent">
                Profile and relocation details look correct
              </span>
            </label>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-[#f5efe4] disabled:cursor-not-allowed disabled:opacity-70"
              type="button"
              onClick={handleMarkReady}
              disabled={isPending || !selectedApplication}
            >
              {isPending ? "Updating..." : "Mark ready to apply"}
            </button>

            {selectedApplication?.job?.apply_url ? (
              <a
                className="inline-flex items-center justify-center rounded-full border border-border bg-white/80 px-5 py-3 text-sm font-semibold text-accent"
                href={selectedApplication.job.apply_url}
                target="_blank"
                rel="noreferrer"
              >
                Open apply page
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
