"use client";

import { useEffect, useRef, useState, useTransition } from "react";

import { useOptionalSupabase } from "@/hooks/use-optional-supabase";
import { getSupabaseUser } from "@/lib/supabase/auth";
import { PanelHeader } from "@/components/dashboard/panel-header";
import { PanelNote, type FeedbackState } from "@/components/dashboard/panel-note";
import { useLanguage } from "@/components/providers/language-provider";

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
  const supabase = useOptionalSupabase();
  const { lang, t } = useLanguage();
  const defaults = t.searchProfile.defaults;
  const [userId, setUserId] = useState<string | null>(null);
  const [profiles, setProfiles] = useState<SearchProfileRecord[]>([]);
  const [title, setTitle] = useState<string>(defaults.title);
  const [keywords, setKeywords] = useState<string>(defaults.keywords);
  const [locations, setLocations] = useState<string>(defaults.locations);
  const [skills, setSkills] = useState<string>(defaults.skills);
  const [remoteOnly, setRemoteOnly] = useState(true);
  const [visaSponsorship, setVisaSponsorship] = useState(true);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [isPending, startTransition] = useTransition();
  const previousDefaultsRef = useRef(defaults);

  useEffect(() => {
    const previousDefaults = previousDefaultsRef.current;

    if (title === previousDefaults.title) {
      setTitle(defaults.title);
    }

    if (keywords === previousDefaults.keywords) {
      setKeywords(defaults.keywords);
    }

    if (locations === previousDefaults.locations) {
      setLocations(defaults.locations);
    }

    if (skills === previousDefaults.skills) {
      setSkills(defaults.skills);
    }

    previousDefaultsRef.current = defaults;
  }, [defaults, keywords, lang, locations, skills, title]);

  useEffect(() => {
    let ignore = false;

    async function loadState() {
      if (!supabase) {
        setFeedback({ message: t.searchProfile.missingEnv, tone: "error" });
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
        setFeedback({ message: t.searchProfile.signInFirst, tone: "info" });
        return;
      }

      setUserId(user.id);

      const { data, error } = await supabase
        .from("job_search_profiles")
        .select(
          "id, title, keywords, preferred_locations, remote_only, visa_sponsorship, skills"
        )
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(5);

      if (ignore) {
        return;
      }

      if (error) {
        setFeedback({ message: error.message, tone: "error" });
        return;
      }

      setProfiles((data ?? []) as SearchProfileRecord[]);
    }

    void loadState();

    return () => {
      ignore = true;
    };
  }, [supabase, t]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    if (!userId) {
      setFeedback({ message: t.searchProfile.signInFirstSubmit, tone: "error" });
      return;
    }

    if (!supabase) {
      setFeedback({ message: t.searchProfile.missingEnvSubmit, tone: "error" });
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
        setFeedback({ message: error.message, tone: "error" });
        return;
      }

      setProfiles((current) => [data as SearchProfileRecord, ...current].slice(0, 5));
      setFeedback({ message: t.searchProfile.saved, tone: "success" });
    });
  }

  return (
    <section className="panel-shell p-6 sm:p-8">
      <PanelHeader
        eyebrow={t.searchProfile.eyebrow}
        title={t.searchProfile.title}
        badge={t.searchProfile.badge}
      />

      <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
        <label className="block">
          <span className="form-label">{t.searchProfile.formTitle}</span>
          <input
            className="input-shell"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </label>

        <label className="block">
          <span className="form-label">{t.searchProfile.keywords}</span>
          <input
            className="input-shell"
            value={keywords}
            onChange={(event) => setKeywords(event.target.value)}
            placeholder={t.searchProfile.keywordsPlaceholder}
            required
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="form-label">{t.searchProfile.preferredLocations}</span>
            <input
              className="input-shell"
              value={locations}
              onChange={(event) => setLocations(event.target.value)}
              placeholder={t.searchProfile.locationsPlaceholder}
              required
            />
          </label>

          <label className="block">
            <span className="form-label">{t.searchProfile.skills}</span>
            <input
              className="input-shell"
              value={skills}
              onChange={(event) => setSkills(event.target.value)}
              placeholder={t.searchProfile.skillsPlaceholder}
              required
            />
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="check-row">
            <input
              checked={remoteOnly}
              onChange={(event) => setRemoteOnly(event.target.checked)}
              type="checkbox"
            />
            <span className="text-sm font-medium text-accent">{t.searchProfile.remoteOnly}</span>
          </label>

          <label className="check-row">
            <input
              checked={visaSponsorship}
              onChange={(event) => setVisaSponsorship(event.target.checked)}
              type="checkbox"
            />
            <span className="text-sm font-medium text-accent">
              {t.searchProfile.visaSponsorship}
            </span>
          </label>
        </div>

        <button
          className="btn-primary"
          type="submit"
          disabled={isPending}
        >
          {isPending ? t.searchProfile.saving : t.searchProfile.saveSearchProfile}
        </button>
      </form>

      <PanelNote tone={feedback?.tone ?? "info"}>
        {feedback?.message ?? t.searchProfile.defaultFeedback}
      </PanelNote>

      <div className="mt-6 grid gap-3">
        {profiles.length === 0 ? (
          <div className="empty-state">
            {t.searchProfile.empty}
          </div>
        ) : (
          profiles.map((profile) => (
            <article
              key={profile.id}
              className="muted-card"
            >
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold">{profile.title}</h3>
                {profile.remote_only ? (
                  <span className="status-soft">{t.jobsFeed.remote}</span>
                ) : null}
                {profile.visa_sponsorship ? (
                  <span className="status-soft">{t.jobsFeed.sponsorship}</span>
                ) : null}
              </div>
              <p className="mt-3 text-sm leading-7 text-muted">
                {t.searchProfile.keywordsLabel}: {profile.keywords.join(", ")}
              </p>
              <p className="text-sm leading-7 text-muted">
                {t.searchProfile.locationsLabel}: {profile.preferred_locations.join(", ")}
              </p>
              <p className="text-sm leading-7 text-muted">
                {t.searchProfile.skills}: {profile.skills.join(", ")}
              </p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
