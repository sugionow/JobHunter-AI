"use client";

import { useEffect, useState, useTransition } from "react";

import { useOptionalSupabase } from "@/hooks/use-optional-supabase";
import { getSupabaseUser } from "@/lib/supabase/auth";
import { PanelHeader } from "@/components/dashboard/panel-header";
import { PanelNote, type FeedbackState } from "@/components/dashboard/panel-note";
import { useLanguage } from "@/components/providers/language-provider";

type DraftProfile = {
  full_name: string | null;
  target_country: string | null;
};

type DraftApplication = {
  id: string;
  status: "saved" | "reviewing" | "ready_to_apply" | "applied" | "skipped";
  cover_letter_text: string | null;
  notes: string | null;
  job:
    | {
        title: string;
        company: string;
        location: string | null;
      }
    | null;
};

type RawDraftApplication = {
  id: string;
  status: DraftApplication["status"];
  cover_letter_text: string | null;
  notes: string | null;
  job:
    | Array<{
        title: string;
        company: string;
        location: string | null;
      }>
    | null;
};

function fillTemplate(
  template: string,
  values: Record<string, string>
) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}

function buildDraft(
  profile: DraftProfile | null,
  application: DraftApplication | null,
  t: ReturnType<typeof useLanguage>["t"]
) {
  if (!application?.job) {
    return "";
  }

  const fullName = profile?.full_name || t.coverLetter.draftFallbackName;
  const targetCountry = profile?.target_country || t.coverLetter.draftFallbackCountry;
  const role = application.job.title;
  const company = application.job.company;
  const values = { company, role, targetCountry };

  return [
    fillTemplate(t.coverLetter.draft.greeting, values),
    "",
    fillTemplate(t.coverLetter.draft.intro, values),
    "",
    t.coverLetter.draft.body,
    "",
    fillTemplate(t.coverLetter.draft.closing, values),
    "",
    t.coverLetter.draft.thanks,
    "",
    t.coverLetter.draft.regards,
    fullName,
  ].join("\n");
}

export function CoverLetterPanel() {
  const supabase = useOptionalSupabase();
  const { t } = useLanguage();
  const [applications, setApplications] = useState<DraftApplication[]>([]);
  const [profile, setProfile] = useState<DraftProfile | null>(null);
  const [selectedApplicationId, setSelectedApplicationId] = useState("");
  const [draftText, setDraftText] = useState("");
  const [notes, setNotes] = useState("");
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const selectedApplication =
    applications.find((application) => application.id === selectedApplicationId) ?? null;

  useEffect(() => {
    let ignore = false;

    async function loadDraftData() {
      if (!supabase) {
        setFeedback({ message: t.coverLetter.missingEnv, tone: "error" });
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
        setFeedback({ message: t.coverLetter.signInFirst, tone: "info" });
        return;
      }

      setUserId(user.id);

      const [{ data: profileData, error: profileError }, { data: applicationData, error: applicationError }] =
        await Promise.all([
          supabase
            .from("profiles")
            .select("full_name, target_country")
            .eq("id", user.id)
            .maybeSingle(),
          supabase
            .from("applications")
            .select(
              "id, status, cover_letter_text, notes, job:jobs(title, company, location)"
            )
            .eq("user_id", user.id)
            .in("status", ["saved", "reviewing", "ready_to_apply"])
            .order("created_at", { ascending: false })
            .limit(10),
        ]);

      if (ignore) {
        return;
      }

      if (profileError || applicationError) {
        setFeedback({
          message: profileError?.message || applicationError?.message || "",
          tone: "error",
        });
        return;
      }

      setProfile((profileData as DraftProfile | null) ?? null);

      const normalized = ((applicationData ?? []) as RawDraftApplication[]).map(
        (application) => ({
          ...application,
          job: application.job?.[0] ?? null,
        })
      );

      setApplications(normalized);

      if (normalized.length > 0) {
        const first = normalized[0];
        setSelectedApplicationId(first.id);
        setDraftText(
          first.cover_letter_text ?? buildDraft(profileData as DraftProfile | null, first, t)
        );
        setNotes(first.notes ?? "");
      }
    }

    void loadDraftData();

    return () => {
      ignore = true;
    };
  }, [supabase, t]);

  function handleGenerate() {
    const nextDraft = buildDraft(profile, selectedApplication, t);
    setDraftText(nextDraft);
    setFeedback({ message: t.coverLetter.regenerated, tone: "success" });
  }

  function handleApplicationChange(nextId: string) {
    setSelectedApplicationId(nextId);
    const nextApplication =
      applications.find((application) => application.id === nextId) ?? null;
    setDraftText(nextApplication?.cover_letter_text ?? buildDraft(profile, nextApplication, t));
    setNotes(nextApplication?.notes ?? "");
  }

  function handleSave() {
    setFeedback(null);

    if (!supabase || !userId || !selectedApplication) {
      setFeedback({ message: t.coverLetter.signInAndConfigure, tone: "error" });
      return;
    }

    startTransition(async () => {
      const { error } = await supabase
        .from("applications")
        .update({
          cover_letter_text: draftText,
          notes,
          status:
            selectedApplication.status === "saved"
              ? "reviewing"
              : selectedApplication.status,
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
                cover_letter_text: draftText,
                notes,
                status:
                  application.status === "saved" ? "reviewing" : application.status,
              }
            : application
        )
      );

      setFeedback({ message: t.coverLetter.saved, tone: "success" });
    });
  }

  return (
    <section className="panel-shell p-6 sm:p-8">
      <PanelHeader
        eyebrow={t.coverLetter.eyebrow}
        title={t.coverLetter.title}
        badge={t.coverLetter.badge}
      />

      <PanelNote tone={feedback?.tone ?? "info"}>
        {feedback?.message ?? t.coverLetter.defaultFeedback}
      </PanelNote>

      <div className="mt-6 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <label className="block">
            <span className="form-label">{t.coverLetter.selectApplication}</span>
            <select
              className="input-shell"
              value={selectedApplicationId}
              onChange={(event) => handleApplicationChange(event.target.value)}
            >
              <option value="">{t.coverLetter.chooseTracked}</option>
              {applications.map((application) => (
                <option key={application.id} value={application.id}>
                  {application.job?.title ?? t.common.unknownRole} -{" "}
                  {application.job?.company ?? t.common.unknownCompany}
                </option>
              ))}
            </select>
          </label>

          <div className="muted-card">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
              {t.coverLetter.selectedRole}
            </p>
            <p className="mt-3 text-lg font-semibold">
              {selectedApplication?.job?.title ?? t.coverLetter.noSelection}
            </p>
            <p className="mt-2 text-sm leading-7 text-muted">
              {selectedApplication?.job?.company ?? t.coverLetter.chooseFromList}
              {selectedApplication?.job?.location
                ? ` | ${selectedApplication.job.location}`
                : ""}
            </p>
          </div>

          <label className="block">
            <span className="form-label">{t.coverLetter.notesLabel}</span>
            <textarea
              className="textarea-shell min-h-36"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder={t.coverLetter.notesPlaceholder}
            />
          </label>

          <div className="flex flex-wrap gap-3">
            <button
              className="btn-secondary"
              type="button"
              onClick={handleGenerate}
              disabled={!selectedApplication}
            >
              {t.coverLetter.regenerate}
            </button>
            <button
              className="btn-primary"
              type="button"
              onClick={handleSave}
              disabled={isPending || !selectedApplication}
            >
              {isPending ? t.coverLetter.saving : t.coverLetter.saveDraft}
            </button>
          </div>
        </div>

        <label className="block">
          <span className="form-label">{t.coverLetter.draftText}</span>
          <textarea
            className="textarea-shell min-h-[30rem] font-mono leading-7"
            value={draftText}
            onChange={(event) => setDraftText(event.target.value)}
            placeholder={t.coverLetter.draftPlaceholder}
          />
        </label>
      </div>
    </section>
  );
}
