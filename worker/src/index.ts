import "dotenv/config";

import { loadWorkerEnv } from "./lib/env.js";
import { ingestJobs } from "./services/job-ingest.js";
import { getMockJobs } from "./services/mock-jobs.js";
import { createSeekScraper } from "./scrapers/seek/seek-scraper.js";

async function main() {
  const env = loadWorkerEnv();

  const jobs =
    env.platform === "mock"
      ? getMockJobs()
      : await createSeekScraper(env).scrape();

  console.log(`[worker] scraped ${jobs.length} jobs from ${env.platform}`);

  if (env.dryRun) {
    console.log("[worker] dry run enabled, skipping Supabase ingestion");
    console.log(JSON.stringify(jobs.slice(0, 3), null, 2));
    return;
  }

  const result = await ingestJobs({
    jobs,
    supabaseUrl: env.supabaseUrl,
    supabaseServiceRoleKey: env.supabaseServiceRoleKey,
  });

  console.log(
    `[worker] ingestion complete: inserted_or_updated=${result.upsertedCount}`
  );
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.stack ?? error.message : String(error);
  console.error("[worker] fatal error");
  console.error(message);
  process.exitCode = 1;
});
