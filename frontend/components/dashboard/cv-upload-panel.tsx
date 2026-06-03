"use client";

import { useEffect, useMemo, useState, useTransition } from "react";

import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

type CvRecord = {
  id: string;
  file_name: string;
  file_path: string;
  file_size_bytes: number | null;
  is_primary: boolean;
  created_at?: string;
};

const acceptedExtensions = [".pdf", ".doc", ".docx"];

function formatBytes(value: number | null) {
  if (!value) {
    return "Unknown size";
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
  const supabase = useMemo(
    () => (isSupabaseConfigured() ? createBrowserSupabaseClient() : null),
    []
  );
  const [userId, setUserId] = useState<string | null>(null);
  const [cvFiles, setCvFiles] = useState<CvRecord[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    let ignore = false;

    async function loadCvState() {
      if (!supabase) {
        setFeedback(
          "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable CV uploads."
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
        setFeedback("Sign in first to upload and manage CV files.");
        return;
      }

      setUserId(user.id);

      const { data, error } = await supabase
        .from("cvs")
        .select("id, file_name, file_path, file_size_bytes, is_primary, created_at")
        .order("created_at", { ascending: false });

      if (ignore) {
        return;
      }

      if (error) {
        setFeedback(error.message);
        return;
      }

      setCvFiles((data ?? []) as CvRecord[]);
    }

    void loadCvState();

    return () => {
      ignore = true;
    };
  }, [supabase]);

  function handleUpload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    if (!supabase) {
      setFeedback(
        "Missing Supabase environment variables. Add them in frontend/.env.local first."
      );
      return;
    }

    if (!userId) {
      setFeedback("Sign in first before uploading a CV.");
      return;
    }

    if (!selectedFile) {
      setFeedback("Choose a CV file before uploading.");
      return;
    }

    if (!isAllowedFile(selectedFile.name)) {
      setFeedback("Only PDF, DOC, and DOCX files are supported for now.");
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
        setFeedback(uploadError.message);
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
        setFeedback(error.message);
        return;
      }

      setCvFiles((current) => [data as CvRecord, ...current]);
      setSelectedFile(null);
      setFeedback("CV uploaded and saved to Supabase.");
    });
  }

  function handleMakePrimary(cvId: string) {
    setFeedback(null);

    if (!supabase || !userId) {
      setFeedback("Sign in and configure Supabase first.");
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
          setFeedback(resetError.message);
          return;
        }
      }

      const { error } = await supabase
        .from("cvs")
        .update({ is_primary: true })
        .eq("id", cvId)
        .eq("user_id", userId);

      if (error) {
        setFeedback(error.message);
        return;
      }

      setCvFiles((current) =>
        current.map((item) => ({
          ...item,
          is_primary: item.id === cvId,
        }))
      );
      setFeedback("Primary CV updated.");
    });
  }

  return (
    <section className="card rounded-[1.75rem] p-6 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-muted">
            CV management
          </p>
          <h2 className="mt-2 text-3xl font-semibold">
            Upload the resume files you want ready for semi auto apply
          </h2>
        </div>
        <span className="rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-muted">
          Bucket: cv-uploads
        </span>
      </div>

      <form className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto]" onSubmit={handleUpload}>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-accent">
            Resume file
          </span>
          <input
            className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm outline-none transition-colors file:mr-4 file:rounded-full file:border-0 file:bg-accent file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#f5efe4] focus:border-accent"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(event) => setSelectedFile(event.target.files?.[0] ?? null)}
          />
        </label>

        <button
          className="inline-flex items-center justify-center self-end rounded-full bg-accent px-6 py-3 text-sm font-semibold text-[#f5efe4] disabled:cursor-not-allowed disabled:opacity-70"
          type="submit"
          disabled={isPending}
        >
          {isPending ? "Uploading..." : "Upload CV"}
        </button>
      </form>

      <div className="mt-6 rounded-[1.5rem] border border-dashed border-border bg-white/60 p-4 text-sm leading-7 text-muted">
        {feedback ??
          "Files are stored under the current user's folder in Supabase Storage and mirrored in public.cvs."}
      </div>

      <div className="mt-6 grid gap-3">
        {cvFiles.length === 0 ? (
          <div className="rounded-[1.5rem] border border-border bg-white/60 px-4 py-5 text-sm leading-7 text-muted">
            No CV uploaded yet.
          </div>
        ) : (
          cvFiles.map((cv) => (
            <article
              key={cv.id}
              className="flex flex-col gap-4 rounded-[1.5rem] border border-border bg-white/75 px-4 py-5 lg:flex-row lg:items-center lg:justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold">{cv.file_name}</h3>
                  {cv.is_primary ? (
                    <span className="pill rounded-full px-3 py-1 text-xs font-medium">
                      Primary
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-sm leading-7 text-muted">
                  {formatBytes(cv.file_size_bytes)}
                </p>
              </div>

              <button
                className="inline-flex items-center justify-center rounded-full border border-border bg-white/80 px-5 py-3 text-sm font-semibold text-accent disabled:cursor-not-allowed disabled:opacity-70"
                type="button"
                onClick={() => handleMakePrimary(cv.id)}
                disabled={isPending || cv.is_primary}
              >
                {cv.is_primary ? "Primary CV" : "Make primary"}
              </button>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
