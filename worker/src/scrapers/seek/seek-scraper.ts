import { chromium } from "playwright";

import type { WorkerEnv } from "../../lib/env.js";
import type { JobScraper } from "../contracts.js";
import type { ScrapedJob } from "../../types/job.js";

export function createSeekScraper(env: WorkerEnv): JobScraper {
  return {
    async scrape() {
      const browser = await chromium.launch({
        headless: true,
      });

      try {
        const page = await browser.newPage();
        const keywords = env.seekKeywords[0] ?? "backend developer";
        const searchParams = new URLSearchParams({
          keywords,
          where: env.seekLocation,
        });

        await page.goto(`https://www.seek.com.au/jobs?${searchParams.toString()}`, {
          waitUntil: "domcontentloaded",
          timeout: 30_000,
        });

        const jobs = await page.evaluate(() => {
          const cards = Array.from(document.querySelectorAll("article"));

          return cards.slice(0, 8).map((card, index) => {
            const link = card.querySelector("a[href*='/job/']") as HTMLAnchorElement | null;
            const titleText = link?.textContent?.trim() || `Seek role ${index + 1}`;
            const companyText =
              card.querySelector('[data-automation="jobCompany"]')?.textContent?.trim() ||
              "Unknown company";
            const locationText =
              card.querySelector('[data-automation="jobLocation"]')?.textContent?.trim() ||
              null;
            const salaryText =
              card.querySelector('[data-automation="jobSalary"]')?.textContent?.trim() ||
              null;

            return {
              sourceJobId:
                link?.href.match(/\/job\/(\d+)/)?.[1] ?? `${Date.now()}-${index}`,
              title: titleText,
              company: companyText,
              location: locationText,
              salaryText,
              applyUrl: link?.href ?? "https://www.seek.com.au",
            };
          });
        });

        const now = new Date().toISOString();

        return jobs.map(
          (job): ScrapedJob => ({
            sourcePlatform: "seek",
            sourceJobId: job.sourceJobId,
            title: job.title,
            company: job.company,
            location: job.location,
            salaryText: job.salaryText,
            description: null,
            employmentType: null,
            applyUrl: job.applyUrl,
            remoteFlag: Boolean(job.location?.toLowerCase().includes("remote")),
            sponsorshipFlag: false,
            metadata: {
              searchKeywords: env.seekKeywords,
              searchLocation: env.seekLocation,
            },
            scrapedAt: now,
          })
        );
      } finally {
        await browser.close();
      }
    },
  };
}

