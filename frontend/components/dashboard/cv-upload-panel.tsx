"use client";

import { useEffect, useState, useTransition } from "react";

import { useOptionalSupabase } from "@/hooks/use-optional-supabase";
import { getSupabaseUser } from "@/lib/supabase/auth";
import { PanelHeader } from "@/components/dashboard/panel-header";
import { PanelNote, type FeedbackState } from "@/components/dashboard/panel-note";
import { useLanguage } from "@/components/providers/language-provider";

type CvRecord = {
  id: string;
  file_name: string;
  file_path: string;
  file_size_bytes: number | null;
  is_primary: boolean;
  created_at?: string;
};

const acceptedExtensions = [".pdf", ".doc", ".docx"];

function formatBytes(value: number | null, fallback: string) {
  if (!value) {
    return fallback;
  }

  if (value < 1024 * 1024) {
    return `${Math.round(value / 1024)} KB`;
  }

  return `${(value / (1024 * 1024)).toFixed(1)} MB`;
}

function isAllowedFile(name: string) {
  const lower = name.toLowerCase();
  return acceptedExtensions.some((extension) => lower.endsWith(extension));
}

export function CvUploadPanel() {
  const supabase = useOptionalSupabase();
  const { t } = useLanguage();
  const [userId, setUserId] = useState<string | null>(null);
  const [cvFiles, setCvFiles] = useState<CvRecord[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    let ignore = false;

    async function loadCvState() {
      if (!supabase) {
        setFeedback({ message: t.cvUpload.missingEnv, tone: "error" });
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
        setFeedback({ message: t.cvUpload.signInFirst, tone: "info" });
        return;
      }

      setUserId(user.id);

      const { data, error } = await supabase
        .from("cvs")
        .select("id, file_name, file_path, file_size_bytes, is_primary, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (ignore) {
        return;
      }

      if (error) {
        setFeedback({ message: error.message, tone: "error" });
        return;
      }

      setCvFiles((data ?? []) as CvRecord[]);
    }

    void loadCvState();

    return () => {
      ignore = true;
    };
  }, [supabase, t]);

  function handleUpload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    if (!supabase) {
      setFeedback({ message: t.cvUpload.missingEnvSubmit, tone: "error" });
      return;
    }

    if (!userId) {
      setFeedback({ message: t.cvUpload.signInBeforeUpload, tone: "error" });
      return;
    }

    if (!selectedFile) {
      setFeedback({ message: t.cvUpload.chooseFile, tone: "error" });
      return;
    }

    if (!isAllowedFile(selectedFile.name)) {
      setFeedback({ message: t.cvUpload.unsupportedFile, tone: "error" });
      return;
    }

    startTransition(async () => {
      const sanitizedName = selectedFile.name.replace(/[^a-zA-Z0-9._-]/g, "-");
      const filePath = `${userId}/${Date.now()}-${sanitizedName}`;

      const { error: uploadError } = await supabase.storage
        .from("cv-uploads")
        .upload(filePath, selectedFile, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) {
        setFeedback({ message: uploadError.message, tone: "error" });
        return;
      }

      const nextPrimary = cvFiles.length === 0;

      const { data, error } = await supabase
        .from("cvs")
        .insert({
          user_id: userId,
          file_name: selectedFile.name,
          file_path: filePath,
          file_size_bytes: selectedFile.size,
          is_primary: nextPrimary,
        })
        .select("id, file_name, file_path, file_size_bytes, is_primary, created_at")
        .single();

      if (error) {
        setFeedback({ message: error.message, tone: "error" });
        return;
      }

      setCvFiles((current) => [data as CvRecord, ...current]);
      setSelectedFile(null);
      setFeedback({ message: t.cvUpload.uploaded, tone: "success" });
    });
  }

  function handleMakePrimary(cvId: string) {
    setFeedback(null);

    if (!supabase || !userId) {
      setFeedback({ message: t.applications.signInAndConfigure, tone: "error" });
      return;
    }

    startTransition(async () => {
      const currentPrimary = cvFiles.find((item) => item.is_primary);

      if (currentPrimary && currentPrimary.id !== cvId) {
        const { error: resetError } = await supabase
          .from("cvs")
          .update({ is_primary: false })
          .eq("id", currentPrimary.id)
          .eq("user_id", userId);

        if (resetError) {
          setFeedback({ message: resetError.message, tone: "error" });
          return;
        }
      }

      const { error } = await supabase
        .from("cvs")
        .update({ is_primary: true })
        .eq("id", cvId)
        .eq("user_id", userId);

      if (error) {
        setFeedback({ message: error.message, tone: "error" });
        return;
      }

      setCvFiles((current) =>
        current.map((item) => ({
          ...item,
          is_primary: item.id === cvId,
        }))
      );
      setFeedback({ message: t.cvUpload.updated, tone: "success" });
    });
  }

  return (
    <section className="panel-shell p-6 sm:p-8">
      <PanelHeader
        eyebrow={t.cvUpload.eyebrow}
        title={t.cvUpload.title}
        badge={t.cvUpload.badge}
      />

      <form className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto]" onSubmit={handleUpload}>
        <label className="block">
          <span className="form-label">{t.cvUpload.resumeFile}</span>
          <input
            className="input-shell file:mr-4 file:rounded-md file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(event) => setSelectedFile(event.target.files?.[0] ?? null)}
          />
        </label>

        <button
          className="btn-primary self-end"
          type="submit"
          disabled={isPending}
        >
          {isPending ? t.cvUpload.uploading : t.cvUpload.uploadCv}
        </button>
      </form>

      <PanelNote tone={feedback?.tone ?? "info"}>
        {feedback?.message ?? t.cvUpload.defaultFeedback}
      </PanelNote>

      <div className="mt-6 grid gap-3">
        {cvFiles.length === 0 ? (
          <div className="empty-state">
            {t.cvUpload.empty}
          </div>
        ) : (
          cvFiles.map((cv) => (
            <article
              key={cv.id}
              className="muted-card flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold">{cv.file_name}</h3>
                  {cv.is_primary ? (
                    <span className="status-soft">
                      {t.cvUpload.primary}
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-sm leading-7 text-muted">
                  {formatBytes(cv.file_size_bytes, t.cvUpload.unknownSize)}
                </p>
              </div>

              <button
                className="btn-secondary"
                type="button"
                onClick={() => handleMakePrimary(cv.id)}
                disabled={isPending || cv.is_primary}
              >
                {cv.is_primary ? t.cvUpload.primaryCv : t.cvUpload.makePrimary}
              </button>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
