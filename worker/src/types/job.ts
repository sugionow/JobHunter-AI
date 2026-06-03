export type ScrapedJob = {
  sourcePlatform: string;
  sourceJobId: string;
  title: string;
  company: string;
  location: string | null;
  salaryText: string | null;
  description: string | null;
  employmentType: string | null;
  applyUrl: string;
  remoteFlag: boolean;
  sponsorshipFlag: boolean;
  metadata: Record<string, unknown>;
  scrapedAt: string;
};

