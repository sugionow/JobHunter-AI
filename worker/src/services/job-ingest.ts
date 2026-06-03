import { assertSupabaseEnv, type WorkerEnv } from "../lib/env.js";
import { createSupabaseAdminClient } from "./supabase.js";
import type { ScrapedJob } from "../types/job.js";

type IngestJobsInput = Pick<
  WorkerEnv,
  "supabaseUrl" | "supabaseServiceRoleKey"
> & {
  jobs: ScrapedJob[];
};

export async function ingestJobs(input: IngestJobsInput) {
  assertSupabaseEnv({
    supabaseUrl: input.supabaseUrl,
    supabaseServiceRoleKey: input.supabaseServiceRoleKey,
    platform: "mock",
    dryRun: false,
    seekKeywords: [],
    seekLocation: "",
    seekMaxResults: 0,
  });

  const supabase = createSupabaseAdminClient(
    input.supabaseUrl,
    input.supabaseServiceRoleKey
  );

  const payload = input.jobs.map((job) => ({
    source_platform: job.sourcePlatform,
    source_job_id: job.sourceJobId,
    title: job.title,
    company: job.company,
    location: job.location,
    salary_text: job.salaryText,
    description: job.description,
    employment_type: job.employmentType,
    apply_url: job.applyUrl,
    remote_flag: job.remoteFlag,
    sponsorship_flag: job.sponsorshipFlag,
    metadata: job.metadata,
    scraped_at: job.scrapedAt,
  }));

  if (payload.length === 0) {
    return { upsertedCount: 0 };
  }

  const { error } = await supabase.from("jobs").upsert(payload, {
    onConflict: "source_platform,source_job_id",
  });

  if (error) {
    throw new Error(`Failed to ingest jobs: ${error.message}`);
  }

  return { upsertedCount: payload.length };
}
