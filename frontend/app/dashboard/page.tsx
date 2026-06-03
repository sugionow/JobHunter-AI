import { ApplicationsPanel } from "@/components/dashboard/applications-panel";
import { ApplyPrepPanel } from "@/components/dashboard/apply-prep-panel";
import { CoverLetterPanel } from "@/components/dashboard/cover-letter-panel";
import { CvUploadPanel } from "@/components/dashboard/cv-upload-panel";
import { JobsFeedPanel } from "@/components/dashboard/jobs-feed-panel";
import { ProfileSetupPanel } from "@/components/dashboard/profile-setup-panel";
import { SearchProfilePanel } from "@/components/dashboard/search-profile-panel";
import { SessionOverview } from "@/components/dashboard/session-overview";

export default function DashboardPage() {
  return (
    <main className="grain min-h-screen px-5 py-6 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <section className="card rounded-[2rem] px-6 py-8 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <span className="pill inline-flex rounded-full px-4 py-2 text-sm font-medium">
                Dashboard Placeholder
              </span>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
                One place to track scraped jobs, filters, and application prep.
              </h1>
              <p className="text-base leading-8 text-muted sm:text-lg">
                This page is the next destination after auth. The real data cards
                will be wired to Supabase once we add session handling and CRUD
                flows for search profiles, CVs, and applications.
              </p>
            </div>

            <a
              className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-[#f5efe4]"
              href="/auth"
            >
              Go to auth page
            </a>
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
