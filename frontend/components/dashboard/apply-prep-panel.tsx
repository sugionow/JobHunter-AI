"use client";

import { useEffect, useState, useTransition } from "react";

import { useOptionalSupabase } from "@/hooks/use-optional-supabase";
import { getSupabaseUser } from "@/lib/supabase/auth";
import { PanelHeader } from "@/components/dashboard/panel-header";
import { PanelNote, type FeedbackState } from "@/components/dashboard/panel-note";
import { useLanguage } from "@/components/providers/language-provider";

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
  const supabase = useOptionalSupabase();
  const { t } = useLanguage();
  const [applications, setApplications] = useState<PrepApplication[]>([]);
  const [cvFiles, setCvFiles] = useState<PrepCv[]>([]);
  const [selectedApplicationId, setSelectedApplicationId] = useState("");
  const [selectedCvId, setSelectedCvId] = useState("");
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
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
        setFeedback({ message: t.applyPrep.missingEnv, tone: "error" });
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

      if (!user) {
        setFeedback({ message: t.applyPrep.signInFirst, tone: "info" });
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
        setFeedback({
          message: applicationError?.message || cvError?.message || "",
          tone: "error",
        });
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
  }, [supabase, t]);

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
      setFeedback({ message: t.applyPrep.chooseAndConfigure, tone: "error" });
      return;
    }

    if (!selectedCvId) {
      setFeedback({ message: t.applyPrep.chooseCv, tone: "error" });
      return;
    }

    if (!checklist.cvReady || !checklist.coverLetterReady || !checklist.profileReviewed) {
      setFeedback({ message: t.applyPrep.finishChecklist, tone: "error" });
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
        setFeedback({ message: error.message, tone: "error" });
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

      setFeedback({ message: t.applyPrep.markedReady, tone: "success" });
    });
  }

  return (
    <section className="panel-shell p-6 sm:p-8">
      <PanelHeader
        eyebrow={t.applyPrep.eyebrow}
        title={t.applyPrep.title}
        badge={t.applyPrep.badge}
      />

      <PanelNote tone={feedback?.tone ?? "info"}>
        {feedback?.message ?? t.applyPrep.defaultFeedback}
      </PanelNote>

      <div className="mt-6 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <label className="block">
            <span className="form-label">{t.applyPrep.selectApplication}</span>
            <select
              className="input-shell"
              value={selectedApplicationId}
              onChange={(event) => handleApplicationChange(event.target.value)}
            >
              <option value="">{t.applyPrep.chooseReviewing}</option>
              {applications.map((application) => (
                <option key={application.id} value={application.id}>
                  {application.job?.title ?? t.common.unknownRole} -{" "}
                  {application.job?.company ?? t.common.unknownCompany}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="form-label">{t.applyPrep.primaryCv}</span>
            <select
              className="input-shell"
              value={selectedCvId}
              onChange={(event) => setSelectedCvId(event.target.value)}
            >
              <option value="">{t.applyPrep.chooseCvOption}</option>
              {cvFiles.map((cv) => (
                <option key={cv.id} value={cv.id}>
                  {cv.file_name}
                  {cv.is_primary ? ` (${t.applyPrep.primarySuffix})` : ""}
                </option>
              ))}
            </select>
          </label>

          <div className="muted-card">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
              {t.applyPrep.selectedRole}
            </p>
            <p className="mt-3 text-lg font-semibold">
              {selectedApplication?.job?.title ?? t.applyPrep.noSelection}
            </p>
            <p className="mt-2 text-sm leading-7 text-muted">
              {selectedApplication?.job?.company ?? t.applyPrep.chooseFromList}
            </p>
            <p className="text-sm leading-7 text-muted">
              {t.applyPrep.currentStatus}: {selectedApplication?.status ?? t.common.notAvailable}
            </p>
          </div>
        </div>

        <div className="muted-card">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
            {t.applyPrep.readinessChecklist}
          </p>

          <div className="mt-5 grid gap-3">
            <label className="check-row">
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
                {t.applyPrep.cvReady}
              </span>
            </label>

            <label className="check-row">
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
                {t.applyPrep.coverLetterReady}
              </span>
            </label>

            <label className="check-row">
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
                {t.applyPrep.profileReviewed}
              </span>
            </label>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              className="btn-primary"
              type="button"
              onClick={handleMarkReady}
              disabled={isPending || !selectedApplication}
            >
              {isPending ? t.applyPrep.updating : t.applyPrep.markReady}
            </button>

            {selectedApplication?.job?.apply_url ? (
              <a
                className="btn-secondary"
                href={selectedApplication.job.apply_url}
                target="_blank"
                rel="noreferrer"
              >
                {t.applyPrep.openApplyPage}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
