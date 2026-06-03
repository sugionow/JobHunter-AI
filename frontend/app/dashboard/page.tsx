import { ApplicationsPanel } from "@/components/dashboard/applications-panel";
import { ApplyPrepPanel } from "@/components/dashboard/apply-prep-panel";
import { CoverLetterPanel } from "@/components/dashboard/cover-letter-panel";
import { CvUploadPanel } from "@/components/dashboard/cv-upload-panel";
import { JobsFeedPanel } from "@/components/dashboard/jobs-feed-panel";
import { ProfileSetupPanel } from "@/components/dashboard/profile-setup-panel";
import { SearchProfilePanel } from "@/components/dashboard/search-profile-panel";
import { SessionOverview } from "@/components/dashboard/session-overview";

export default function DashboardPage() {
  const dashboardHighlights = [
    { value: "Jobs", label: "tracked pipeline" },
    { value: "Drafts", label: "cover letter ready" },
    { value: "Prep", label: "manual submit safe" },
  ];

  return (
    <main className="grain min-h-screen px-5 py-6 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <section className="card hero-shell rounded-[2rem] px-6 py-8 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div className="max-w-3xl space-y-5">
              <span className="pill inline-flex rounded-full px-4 py-2 text-sm font-medium">
                JobHunter Command Center
              </span>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
                One place to move from scraped roles to ready-to-apply reviews.
              </h1>
              <p className="text-base leading-8 text-muted sm:text-lg">
                This dashboard ties together discovery, filtering, tracking, CV
                management, and semi auto apply preparation. It is designed to
                keep your last submission step manual while everything before it
                gets faster.
              </p>

              <div className="grid max-w-2xl gap-3 sm:grid-cols-3">
                {dashboardHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.4rem] border border-border bg-white/78 px-4 py-4 shadow-[0_18px_36px_rgba(24,35,15,0.06)]"
                  >
                    <p className="text-2xl font-semibold text-accent">{item.value}</p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-muted">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-border bg-white/74 p-6 shadow-[0_24px_60px_rgba(24,35,15,0.08)]">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
                Workflow order
              </p>
              <div className="mt-5 grid gap-3">
                {[
                  "Save search profile and CV",
                  "Review filtered jobs and track candidates",
                  "Draft cover letter and mark ready to apply",
                ].map((step, index) => (
                  <div
                    key={step}
                    className="flex items-start gap-3 rounded-2xl border border-border bg-white/84 px-4 py-4"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-semibold text-white">
                      0{index + 1}
                    </span>
                    <p className="pt-1 text-sm leading-7 text-accent">{step}</p>
                  </div>
                ))}
              </div>

              <a
                className="mt-6 inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(24,35,15,0.22)]"
                href="/auth"
              >
                Manage auth session
              </a>
            </div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <SessionOverview />
          <ProfileSetupPanel />
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <SearchProfilePanel />
          <CvUploadPanel />
        </section>

        <section>
          <JobsFeedPanel />
        </section>

        <section>
          <ApplicationsPanel />
        </section>

        <section>
          <CoverLetterPanel />
        </section>

        <section>
          <ApplyPrepPanel />
        </section>
      </div>
    </main>
  );
}
