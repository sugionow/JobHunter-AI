import type { ScrapedJob } from "../types/job.js";

export function getMockJobs(): ScrapedJob[] {
  const now = new Date().toISOString();

  return [
    {
      sourcePlatform: "mock",
      sourceJobId: "mock-backend-001",
      title: "Backend Developer",
      company: "Koala Cloud Labs",
      location: "Sydney NSW",
      salaryText: "AUD 120,000 - 140,000",
      description:
        "Build APIs, optimize queues, and support internal automation tooling.",
      employmentType: "Full-time",
      applyUrl: "https://example.com/jobs/mock-backend-developer",
      remoteFlag: false,
      sponsorshipFlag: true,
      metadata: {
        seed: true,
        tags: ["Node.js", "PostgreSQL", "API"],
      },
      scrapedAt: now,
    },
    {
      sourcePlatform: "mock",
      sourceJobId: "mock-laravel-002",
      title: "Laravel Developer",
      company: "Tasman Product Studio",
      location: "Remote AU",
      salaryText: "AUD 100,000 - 125,000",
      description:
        "Maintain Laravel services, collaborate with product teams, and improve platform reliability.",
      employmentType: "Full-time",
      applyUrl: "https://example.com/jobs/mock-laravel-developer",
      remoteFlag: true,
      sponsorshipFlag: true,
      metadata: {
        seed: true,
        tags: ["Laravel", "PHP", "MySQL"],
      },
      scrapedAt: now,
    },
    {
      sourcePlatform: "mock",
      sourceJobId: "mock-software-003",
      title: "Software Engineer",
      company: "Southern Cross Systems",
      location: "Melbourne VIC",
      salaryText: "AUD 115,000 - 135,000",
      description:
        "Ship internal tooling and customer-facing services with an agile engineering team.",
      employmentType: "Full-time",
      applyUrl: "https://example.com/jobs/mock-software-engineer",
      remoteFlag: false,
      sponsorshipFlag: false,
      metadata: {
        seed: true,
        tags: ["React", "TypeScript", "Platform"],
      },
      scrapedAt: now,
    },
    {
      sourcePlatform: "mock",
      sourceJobId: "mock-fullstack-004",
      title: "Full Stack Developer",
      company: "Blue Harbour Digital",
      location: "Remote",
      salaryText: "AUD 105,000 - 130,000",
      description:
        "Work across frontend and backend systems powering a growing hiring marketplace.",
      employmentType: "Contract",
      applyUrl: "https://example.com/jobs/mock-fullstack-developer",
      remoteFlag: true,
      sponsorshipFlag: false,
      metadata: {
        seed: true,
        tags: ["Next.js", "Supabase", "Tailwind"],
      },
      scrapedAt: now,
    },
  ];
}
