"use client";

import { useEffect, useState, useTransition } from "react";

import { useOptionalSupabase } from "@/hooks/use-optional-supabase";
import { getSupabaseUser } from "@/lib/supabase/auth";
import { PanelHeader } from "@/components/dashboard/panel-header";
import { PanelNote, type FeedbackState } from "@/components/dashboard/panel-note";
import { useLanguage } from "@/components/providers/language-provider";

type ProfileRecord = {
  id: string;
  full_name: string | null;
  target_country: string | null;
};

export function ProfileSetupPanel() {
  const supabase = useOptionalSupabase();
  const { t } = useLanguage();
  const [profile, setProfile] = useState<ProfileRecord | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [targetCountry, setTargetCountry] = useState("Australia");
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    let ignore = false;

    async function loadProfile() {
      if (!supabase) {
        setFeedback({ message: t.profileSetup.missingEnv, tone: "error" });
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
        setFeedback({ message: t.profileSetup.signInFirst, tone: "info" });
        return;
      }

      setUserId(user.id);

      const baseProfile = {
        id: user.id,
        full_name:
          typeof user.user_metadata?.full_name === "string"
            ? user.user_metadata.full_name
            : null,
        target_country: "Australia",
      };

      const { data, error } = await supabase
        .from("profiles")
        .upsert(baseProfile, {
          onConflict: "id",
          ignoreDuplicates: false,
        })
        .select("id, full_name, target_country")
        .single();

      if (ignore) {
        return;
      }

      if (error) {
        setFeedback({ message: error.message, tone: "error" });
        return;
      }

      const nextProfile = data as ProfileRecord;
      setProfile(nextProfile);
      setFullName(nextProfile.full_name ?? "");
      setTargetCountry(nextProfile.target_country ?? "Australia");
    }

    void loadProfile();

    return () => {
      ignore = true;
    };
  }, [supabase, t]);

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    if (!supabase || !userId) {
      setFeedback({ message: t.profileSetup.signInAndConfigure, tone: "error" });
      return;
    }

    startTransition(async () => {
      const payload = {
        id: userId,
        full_name: fullName.trim() || null,
        target_country: targetCountry.trim() || null,
      };

      const { data, error } = await supabase
        .from("profiles")
        .upsert(payload, {
          onConflict: "id",
          ignoreDuplicates: false,
        })
        .select("id, full_name, target_country")
        .single();

      if (error) {
        setFeedback({ message: error.message, tone: "error" });
        return;
      }

      setProfile(data as ProfileRecord);
      setFeedback({ message: t.profileSetup.saved, tone: "success" });
    });
  }

  return (
    <section className="panel-shell p-6 sm:p-8">
      <PanelHeader
        eyebrow={t.profileSetup.eyebrow}
        title={t.profileSetup.title}
        badge={t.profileSetup.badge}
      />

      <form className="mt-8 grid gap-4" onSubmit={handleSave}>
        <label className="block">
          <span className="form-label">{t.profileSetup.fullName}</span>
          <input
            className="input-shell"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            placeholder={t.profileSetup.fullNamePlaceholder}
          />
        </label>

        <label className="block">
          <span className="form-label">{t.profileSetup.targetCountry}</span>
          <input
            className="input-shell"
            value={targetCountry}
            onChange={(event) => setTargetCountry(event.target.value)}
            placeholder={t.profileSetup.targetCountryPlaceholder}
          />
        </label>

        <button
          className="btn-primary"
          type="submit"
          disabled={isPending}
        >
          {isPending ? t.profileSetup.saving : t.profileSetup.saveProfile}
        </button>
      </form>

      <PanelNote tone={feedback?.tone ?? "info"}>
        {feedback?.message ?? t.profileSetup.defaultFeedback}
      </PanelNote>

      <div className="muted-card mt-6">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
          {t.profileSetup.snapshot}
        </p>
        <p className="mt-3 text-lg font-semibold">
          {profile?.full_name || t.profileSetup.noName}
        </p>
        <p className="mt-2 text-sm leading-7 text-muted">
          {t.profileSetup.targetCountryValue}: {profile?.target_country || t.profileSetup.notSet}
        </p>
      </div>
    </section>
  );
}
