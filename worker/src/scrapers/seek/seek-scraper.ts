import { chromium } from "playwright";

import type { WorkerEnv } from "../../lib/env.js";
import type { JobScraper } from "../contracts.js";
import type { ScrapedJob } from "../../types/job.js";

type RawSeekJob = {
  sourceJobId: string;
  title: string;
  company: string;
  location: string | null;
  salaryText: string | null;
  employmentType: string | null;
  applyUrl: string;
  listingAge: string | null;
  teaser: string | null;
};

function normalizeUrl(url: string) {
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }

  return `https://www.seek.com.au${url}`;
}

function inferRemoteFlag(location: string | null, title: string) {
  const haystack = `${location ?? ""} ${title}`.toLowerCase();
  return haystack.includes("remote") || haystack.includes("work from home");
}

function inferSponsorshipFlag(text: string | null) {
  const haystack = (text ?? "").toLowerCase();
  return haystack.includes("visa") || haystack.includes("sponsorship");
}

async function scrapeKeyword(
  env: WorkerEnv,
  keyword: string
): Promise<ScrapedJob[]> {
  const browser = await chromium.launch({
    headless: true,
  });

  try {
    const page = await browser.newPage();
    const searchParams = new URLSearchParams({
      keywords: keyword,
      where: env.seekLocation,
    });

    await page.goto(`https://www.seek.com.au/jobs?${searchParams.toString()}`, {
      waitUntil: "domcontentloaded",
      timeout: 30_000,
    });

    const jobs = await page.evaluate((maxResults) => {
      const cards = Array.from(document.querySelectorAll("article"));

      return cards.slice(0, maxResults).map((card, index) => {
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
        const employmentTypeText =
          card.querySelector('[data-automation="jobSubClassification"]')
            ?.textContent?.trim() || null;
        const listingAgeText =
          card.querySelector('[data-automation="jobListingDate"]')?.textContent?.trim() ||
          null;
        const teaserText =
          card.querySelector('[data-automation="jobShortDescription"]')
            ?.textContent?.trim() || null;

        return {
          sourceJobId:
            link?.href.match(/\/job\/(\d+)/)?.[1] ?? `${Date.now()}-${index}`,
          title: titleText,
          company: companyText,
          location: locationText,
          salaryText,
          employmentType: employmentTypeText,
          applyUrl: link?.href ?? "https://www.seek.com.au",
          listingAge: listingAgeText,
          teaser: teaserText,
        };
      });
    }, env.seekMaxResults);

    const now = new Date().toISOString();

    return (jobs as RawSeekJob[]).map((job) => ({
      sourcePlatform: "seek",
      sourceJobId: job.sourceJobId,
      title: job.title,
      company: job.company,
      location: job.location,
      salaryText: job.salaryText,
      description: job.teaser,
      employmentType: job.employmentType,
      applyUrl: normalizeUrl(job.applyUrl),
      remoteFlag: inferRemoteFlag(job.location, job.title),
      sponsorshipFlag: inferSponsorshipFlag(job.teaser),
      metadata: {
        searchKeyword: keyword,
        searchLocation: env.seekLocation,
        listingAge: job.listingAge,
      },
      scrapedAt: now,
    }));
  } finally {
    await browser.close();
  }
}

export function createSeekScraper(env: WorkerEnv): JobScraper {
  return {
    async scrape() {
      const keywords = env.seekKeywords.length > 0 ? env.seekKeywords : ["backend developer"];
      const collectedJobs: ScrapedJob[] = [];
      const seenJobIds = new Set<string>();

      for (const keyword of keywords) {
        const keywordJobs = await scrapeKeyword(env, keyword);

        for (const job of keywordJobs) {
          if (seenJobIds.has(job.sourceJobId)) {
            continue;
          }

          seenJobIds.add(job.sourceJobId);
          collectedJobs.push(job);
        }
      }

      return collectedJobs.slice(0, env.seekMaxResults);
    },
  };
}
