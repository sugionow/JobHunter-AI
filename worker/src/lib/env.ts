export type WorkerPlatform = "seek" | "mock";

export type WorkerEnv = {
  supabaseUrl: string;
  supabaseServiceRoleKey: string;
  platform: WorkerPlatform;
  dryRun: boolean;
  seekKeywords: string[];
  seekLocation: string;
  seekMaxResults: number;
};

function requireEnv(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export function loadWorkerEnv(): WorkerEnv {
  const platform = (process.env.WORKER_PLATFORM ?? "mock") as WorkerPlatform;

  if (platform !== "seek" && platform !== "mock") {
    throw new Error(`Unsupported WORKER_PLATFORM value: ${platform}`);
  }

  return {
    supabaseUrl: process.env.SUPABASE_URL ?? "",
    supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
    platform,
    dryRun: (process.env.WORKER_DRY_RUN ?? "true").toLowerCase() === "true",
    seekKeywords: (process.env.SEEK_KEYWORDS ?? "backend developer")
      .split(",")
      .map((keyword) => keyword.trim())
      .filter(Boolean),
    seekLocation: process.env.SEEK_LOCATION ?? "Australia",
    seekMaxResults: Number(process.env.SEEK_MAX_RESULTS ?? "12"),
  };
}

export function assertSupabaseEnv(env: WorkerEnv) {
  if (env.dryRun) {
    return;
  }

  if (!env.supabaseUrl) {
    requireEnv("SUPABASE_URL");
  }

  if (!env.supabaseServiceRoleKey) {
    requireEnv("SUPABASE_SERVICE_ROLE_KEY");
  }
}
