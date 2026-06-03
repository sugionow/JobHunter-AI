import type { ScrapedJob } from "../types/job.js";

export interface JobScraper {
  scrape(): Promise<ScrapedJob[]>;
}

