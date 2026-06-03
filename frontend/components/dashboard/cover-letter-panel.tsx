"use client";

import { useEffect, useMemo, useState, useTransition } from "react";

import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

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

function buildDraft(profile: DraftProfile | null, application: DraftApplication | null) {
  if (!application?.job) {
    return "";
  }

  const fullName = profile?.full_name || "Hiring Team";
  const targetCountry = profile?.target_country || "your market";
  const role = application.job.title;
  const company = application.job.company;

  return [
    `Dear ${company} Hiring Team,`,
    "",
    `I am excited to apply for the ${role} opportunity at ${company}. My current job search is focused on ${targetCountry}, and I am especially interested in teams building reliable digital products with strong engineering ownership.`,
    "",
    `I bring hands-on experience across backend development, product delivery, and cross-functional collaboration. I am particularly motivated by roles where I can contribute to implementation quality, improve systems over time, and support fast-moving teams with practical problem solving.`,
    "",
    `What attracts me to this opportunity is the chance to contribute to ${company} while continuing to grow through real product challenges. I would welcome the opportunity to discuss how my background and working style could support your team.`,
    "",
    `Thank you for your time and consideration.`,
    "",
    `Best regards,`,
    fullName,
  ].join("\n");
}

export function CoverLetterPanel() {
  const supabase = useMemo(
    () => (isSupabaseConfigured() ? createBrowserSupabaseClient() : null),
    []
  );
  const [applications, setApplications] = useState<DraftApplication[]>([]);
  const [profile, setProfile] = useState<DraftProfile | null>(null);
  const [selectedApplicationId, setSelectedApplicationId] = useState("");
  const [draftText, setDraftText] = useState("");
  const [notes, setNotes] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const selectedApplication =
    applications.find((application) => application.id === selectedApplicationId) ?? null;

  useEffect(() => {
    let ignore = false;

    async function loadDraftData() {
      if (!supabase) {
        setFeedback(
          "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable cover letter drafts."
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
        setFeedback("Sign in first to prepare cover letter drafts.");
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
        setFeedback(profileError?.message || applicationError?.message || null);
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
        setDraftText(first.cover_letter_text ?? buildDraft(profileData as DraftProfile | null, first));
        setNotes(first.notes ?? "");
      }
    }

    void loadDraftData();

    return () => {
      ignore = true;
    };
  }, [supabase]);

  function handleGenerate() {
    const nextDraft = buildDraft(profile, selectedApplication);
    setDraftText(nextDraft);
    setFeedback("Draft regenerated from the selected job and profile.");
  }

  function handleApplicationChange(nextId: string) {
    setSelectedApplicationId(nextId);
    const nextApplication =
      applications.find((application) => application.id === nextId) ?? null;
    setDraftText(
      nextApplication?.cover_letter_text ?? buildDraft(profile, nextApplication)
    );
    setNotes(nextApplication?.notes ?? "");
  }

  function handleSave() {
    setFeedback(null);

    if (!supabase || !userId || !selectedApplication) {
      setFeedback("Choose an application and configure Supabase first.");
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
        setFeedback(error.message);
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

      setFeedback("Cover letter draft saved to the application tracker.");
    });
  }

  return (
    <section className="card rounded-[1.75rem] p-6 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-muted">
            Cover letter draft
          </p>
          <h2 className="mt-2 text-3xl font-semibold">
            Prepare a reusable draft before the semi auto apply handoff
          </h2>
        </div>
        <span className="rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-muted">
          Field: applications.cover_letter_text
        </span>
      </div>

      <div className="mt-6 rounded-[1.5rem] border border-dashed border-border bg-white/60 p-4 text-sm leading-7 text-muted">
        {feedback ??
          "This starter generates a practical template from the selected job and your saved profile."}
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
              <option value="">Choose a tracked application</option>
              {applications.map((application) => (
                <option key={application.id} value={application.id}>
                  {application.job?.title ?? "Unknown role"} -{" "}
                  {application.job?.company ?? "Unknown company"}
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
              {selectedApplication?.job?.location
                ? ` | ${selectedApplication.job.location}`
                : ""}
            </p>
          </div>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-accent">
              Notes for tailoring
            </span>
            <textarea
              className="min-h-36 w-full rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none transition-colors focus:border-accent"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Mention projects, stack fit, relocation intent, or why this company stands out."
            />
          </label>

          <div className="flex flex-wrap gap-3">
            <button
              className="inline-flex items-center justify-center rounded-full border border-border bg-white/80 px-5 py-3 text-sm font-semibold text-accent"
              type="button"
              onClick={handleGenerate}
              disabled={!selectedApplication}
            >
              Regenerate template
            </button>
            <button
              className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-[#f5efe4] disabled:cursor-not-allowed disabled:opacity-70"
              type="button"
              onClick={handleSave}
              disabled={isPending || !selectedApplication}
            >
              {isPending ? "Saving..." : "Save draft"}
            </button>
          </div>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-accent">
            Draft text
          </span>
          <textarea
            className="min-h-[30rem] w-full rounded-[1.5rem] border border-border bg-white/80 px-4 py-4 font-mono text-sm leading-7 outline-none transition-colors focus:border-accent"
            value={draftText}
            onChange={(event) => setDraftText(event.target.value)}
            placeholder="Your generated cover letter draft will appear here."
          />
        </label>
      </div>
    </section>
  );
}
