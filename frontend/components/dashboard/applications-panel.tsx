"use client";

import { useEffect, useState, useTransition } from "react";

import { useOptionalSupabase } from "@/hooks/use-optional-supabase";
import { getSupabaseUser } from "@/lib/supabase/auth";
import { PanelHeader } from "@/components/dashboard/panel-header";
import { PanelNote, type FeedbackState } from "@/components/dashboard/panel-note";
import { useLanguage } from "@/components/providers/language-provider";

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

function formatDate(value: string | null, locale: string, emptyText: string) {
  if (!value) {
    return emptyText;
  }

  try {
    return new Intl.DateTimeFormat(locale, {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export function ApplicationsPanel() {
  const supabase = useOptionalSupabase();
  const { lang, t } = useLanguage();
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    let ignore = false;

    async function loadApplications() {
      if (!supabase) {
        setFeedback({ message: t.applications.missingEnv, tone: "error" });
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
        setFeedback({ message: t.applications.signInFirst, tone: "info" });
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
        setFeedback({ message: error.message, tone: "error" });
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
  }, [supabase, t]);

  function handleStatusChange(id: string, status: ApplicationRecord["status"]) {
    setFeedback(null);

    if (!supabase || !userId) {
      setFeedback({ message: t.applications.signInAndConfigure, tone: "error" });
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
        setFeedback({ message: error.message, tone: "error" });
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
      setFeedback({ message: t.applications.updated, tone: "success" });
    });
  }

  return (
    <section className="panel-shell p-6 sm:p-8">
      <PanelHeader
        eyebrow={t.applications.eyebrow}
        title={t.applications.title}
        badge={t.applications.badge}
      />

      <PanelNote tone={feedback?.tone ?? "info"}>
        {feedback?.message ?? t.applications.defaultFeedback}
      </PanelNote>

      <div className="mt-6">
        {applications.length === 0 ? (
          <div className="rounded-[1.25rem] border border-slate-200 bg-white px-4 py-6 text-sm leading-7 text-muted">
            {t.applications.empty}
          </div>
        ) : (
          <div className="overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white">
            <div className="overflow-x-auto">
              <table className="admin-table min-w-[860px]">
                <thead className="bg-slate-50/90">
                  <tr>
                    <th>{t.applications.role}</th>
                    <th>{t.applications.company}</th>
                    <th>{t.applications.platform}</th>
                    <th>{t.applications.status}</th>
                    <th>{t.applications.applied}</th>
                    <th>{t.applications.actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((application) => (
                    <tr key={application.id}>
                      <td>
                        <div className="min-w-[220px]">
                          <p className="font-semibold text-foreground">
                            {application.job?.title ?? t.common.unknownJob}
                          </p>
                          <p className="mt-1 text-sm text-muted">
                            {application.job?.location ?? t.applications.locationNotSet}
                          </p>
                        </div>
                      </td>
                      <td>
                        <p className="font-medium text-foreground">
                          {application.job?.company ?? t.common.unknownCompany}
                        </p>
                      </td>
                      <td>
                        <span className="pill rounded-full px-3 py-1 text-xs font-semibold text-blue-700">
                          {application.job?.source_platform ?? t.common.notAvailable}
                        </span>
                      </td>
                      <td>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-700">
                          {t.applications.statuses[application.status]}
                        </span>
                      </td>
                      <td>
                        <p className="text-sm text-muted">
                          {formatDate(
                            application.applied_at,
                            lang === "id" ? "id-ID" : "en-US",
                            t.applications.notAppliedYet
                          )}
                        </p>
                      </td>
                      <td>
                        <div className="flex min-w-[220px] flex-col gap-2">
                          <select
                            className="input-shell"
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
                                {t.applications.statuses[status]}
                              </option>
                            ))}
                          </select>

                          {application.job?.apply_url ? (
                            <a
                            className="btn-primary px-4 py-2.5"
                            href={application.job.apply_url}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {t.applications.openApplyUrl}
                            </a>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
