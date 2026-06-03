"use client";

import { useEffect, useMemo, useState, useTransition } from "react";

import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

type SearchProfileRecord = {
  id: string;
  title: string;
  keywords: string[];
  preferred_locations: string[];
  remote_only: boolean;
  visa_sponsorship: boolean;
  skills: string[];
};

function splitCsv(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function SearchProfilePanel() {
  const supabase = useMemo(
    () => (isSupabaseConfigured() ? createBrowserSupabaseClient() : null),
    []
  );
  const [userId, setUserId] = useState<string | null>(null);
  const [profiles, setProfiles] = useState<SearchProfileRecord[]>([]);
  const [title, setTitle] = useState("Backend Developer");
  const [keywords, setKeywords] = useState("backend developer, laravel developer");
  const [locations, setLocations] = useState("Australia, Remote");
  const [skills, setSkills] = useState("Laravel, PHP, React");
  const [remoteOnly, setRemoteOnly] = useState(true);
  const [visaSponsorship, setVisaSponsorship] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    let ignore = false;

    async function loadState() {
      if (!supabase) {
        setFeedback(
          "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable search profile storage."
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
        setFeedback("Sign in first to save job search profiles.");
        return;
      }

      setUserId(user.id);

      const { data, error } = await supabase
        .from("job_search_profiles")
        .select(
          "id, title, keywords, preferred_locations, remote_only, visa_sponsorship, skills"
        )
        .order("created_at", { ascending: false })
        .limit(5);

      if (ignore) {
        return;
      }

      if (error) {
        setFeedback(error.message);
        return;
      }

      setProfiles((data ?? []) as SearchProfileRecord[]);
    }

    void loadState();

    return () => {
      ignore = true;
    };
  }, [supabase]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    if (!userId) {
      setFeedback("Sign in first before saving search profiles.");
      return;
    }

    if (!supabase) {
      setFeedback(
        "Missing Supabase environment variables. Add them in frontend/.env.local first."
      );
      return;
    }

    startTransition(async () => {
      const payload = {
        user_id: userId,
        title,
        keywords: splitCsv(keywords),
        preferred_locations: splitCsv(locations),
        remote_only: remoteOnly,
        visa_sponsorship: visaSponsorship,
        skills: splitCsv(skills),
      };

      const { data, error } = await supabase
        .from("job_search_profiles")
        .insert(payload)
        .select(
          "id, title, keywords, preferred_locations, remote_only, visa_sponsorship, skills"
        )
        .single();

      if (error) {
        setFeedback(error.message);
        return;
      }

      setProfiles((current) => [data as SearchProfileRecord, ...current].slice(0, 5));
      setFeedback("Search profile saved to Supabase.");
    });
  }

  return (
    <section className="card rounded-[1.75rem] p-6 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-muted">
            Job search profile
          </p>
          <h2 className="mt-2 text-3xl font-semibold">
            Save the keywords your scraper should care about
          </h2>
        </div>
        <span className="rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-muted">
          Last 5 profiles
        </span>
      </div>

      <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-accent">Title</span>
          <input
            className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none transition-colors focus:border-accent"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-accent">
            Keywords
          </span>
          <input
            className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none transition-colors focus:border-accent"
            value={keywords}
            onChange={(event) => setKeywords(event.target.value)}
            placeholder="backend developer, laravel developer"
            required
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-accent">
              Preferred locations
            </span>
            <input
              className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none transition-colors focus:border-accent"
              value={locations}
              onChange={(event) => setLocations(event.target.value)}
              placeholder="Australia, Remote"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-accent">Skills</span>
            <input
              className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none transition-colors focus:border-accent"
              value={skills}
              onChange={(event) => setSkills(event.target.value)}
              placeholder="Laravel, PHP, React"
              required
            />
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex items-center gap-3 rounded-2xl border border-border bg-white/70 px-4 py-4">
            <input
              checked={remoteOnly}
              onChange={(event) => setRemoteOnly(event.target.checked)}
              type="checkbox"
            />
            <span className="text-sm font-medium text-accent">Remote only</span>
          </label>

          <label className="flex items-center gap-3 rounded-2xl border border-border bg-white/70 px-4 py-4">
            <input
              checked={visaSponsorship}
              onChange={(event) => setVisaSponsorship(event.target.checked)}
              type="checkbox"
            />
            <span className="text-sm font-medium text-accent">
              Visa sponsorship
            </span>
          </label>
        </div>

        <button
          className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-[#f5efe4] disabled:cursor-not-allowed disabled:opacity-70"
          type="submit"
          disabled={isPending}
        >
          {isPending ? "Saving..." : "Save search profile"}
        </button>
      </form>

      <div className="mt-6 rounded-[1.5rem] border border-dashed border-border bg-white/60 p-4 text-sm leading-7 text-muted">
        {feedback ??
          "Once connected to a real Supabase project, this form writes directly to public.job_search_profiles."}
      </div>

      <div className="mt-6 grid gap-3">
        {profiles.length === 0 ? (
          <div className="rounded-[1.5rem] border border-border bg-white/60 px-4 py-5 text-sm leading-7 text-muted">
            No saved profiles yet.
          </div>
        ) : (
          profiles.map((profile) => (
            <article
              key={profile.id}
              className="rounded-[1.5rem] border border-border bg-white/75 px-4 py-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold">{profile.title}</h3>
                {profile.remote_only ? (
                  <span className="pill rounded-full px-3 py-1 text-xs font-medium">
                    Remote
                  </span>
                ) : null}
                {profile.visa_sponsorship ? (
                  <span className="pill rounded-full px-3 py-1 text-xs font-medium">
                    Sponsorship
                  </span>
                ) : null}
              </div>
              <p className="mt-3 text-sm leading-7 text-muted">
                Keywords: {profile.keywords.join(", ")}
              </p>
              <p className="text-sm leading-7 text-muted">
                Locations: {profile.preferred_locations.join(", ")}
              </p>
              <p className="text-sm leading-7 text-muted">
                Skills: {profile.skills.join(", ")}
              </p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
