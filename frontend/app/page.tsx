export default function Home() {
  const trackedRoles = [
    "Backend Developer",
    "Laravel Developer",
    "Software Engineer",
    "Full Stack Developer",
  ];

  const pipeline = [
    {
      title: "Profile Intake",
      description:
        "Upload CV, set job keywords, and store search preferences in Supabase.",
    },
    {
      title: "Job Aggregation",
      description:
        "Worker scrapes Seek, JobStreet, and Glints into one searchable dashboard.",
    },
    {
      title: "Semi Auto Apply",
      description:
        "Generate a cover letter draft, prefill common forms, and keep final submit in the user's hands.",
    },
  ];

  const priorities = [
    "Supabase Auth + CV storage",
    "Keyword-based job search profiles",
    "Seek Australia scraper as first platform",
    "Remote, sponsorship, and skill filters",
  ];

  const stats = [
    { value: "3", label: "target platforms" },
    { value: "1", label: "shared dashboard" },
    { value: "Semi", label: "auto apply mode" },
  ];

  return (
    <main className="grain min-h-screen px-5 py-6 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <section className="card hero-shell overflow-hidden rounded-[2rem]">
          <div className="grid gap-10 px-6 py-8 sm:px-8 lg:grid-cols-[1.3fr_0.9fr] lg:px-10 lg:py-10">
            <div className="space-y-8">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="pill rounded-full px-4 py-2 font-medium">
                  JobHunter AI MVP
                </span>
                <span className="rounded-full bg-accent px-4 py-2 font-medium text-white shadow-[0_14px_36px_rgba(24,35,15,0.28)]">
                  Vercel + Supabase + Worker
                </span>
              </div>

              <div className="max-w-3xl space-y-5">
                <p className="text-sm font-medium uppercase tracking-[0.28em] text-muted">
                  Safer automation for modern job seekers
                </p>
                <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                  Search faster, shortlist smarter, and keep the last click in
                  human hands.
                </h1>
                <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">
                  This dashboard is the control center for job scraping, CV
                  management, filtering, and semi auto apply. The goal for v1 is
                  practical momentum, not risky full automation.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(24,35,15,0.26)] transition-transform duration-200 hover:-translate-y-0.5"
                  href="/auth"
                >
                  Start with Auth
                </a>
                <a
                  className="inline-flex items-center justify-center rounded-full border border-border bg-white/60 px-6 py-3 text-sm font-semibold text-accent transition-colors hover:bg-white"
                  href="#priorities"
                >
                  Next Build Targets
                </a>
              </div>

              <div className="grid max-w-2xl gap-3 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[1.4rem] border border-border bg-white/72 px-4 py-4"
                  >
                    <p className="text-2xl font-semibold text-accent">{stat.value}</p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card rounded-[1.75rem] bg-surface-strong p-6 shadow-[0_26px_70px_rgba(24,35,15,0.10)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted">Initial focus</p>
                  <h2 className="mt-2 text-2xl font-semibold">
                    AU + Remote roles
                  </h2>
                </div>
                <div className="rounded-2xl bg-accent-soft px-4 py-3 text-right">
                  <p className="text-xs uppercase tracking-[0.22em] text-muted">
                    Launch mode
                  </p>
                  <p className="text-lg font-semibold">MVP v1</p>
                </div>
              </div>

              <div className="mt-8 grid gap-3">
                {trackedRoles.map((role) => (
                  <div
                    key={role}
                    className="flex items-center justify-between rounded-2xl border border-border bg-white/88 px-4 py-3"
                  >
                    <span className="font-medium">{role}</span>
                    <span className="text-sm text-muted">Tracked</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="pipeline"
          className="grid gap-4 md:grid-cols-3"
        >
          {pipeline.map((item, index) => (
            <article key={item.title} className="card rounded-[1.75rem] p-6 transition-transform duration-200 hover:-translate-y-1">
              <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-sm font-semibold text-white shadow-[0_16px_30px_rgba(24,35,15,0.22)]">
                0{index + 1}
              </div>
              <h2 className="text-2xl font-semibold">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <article id="priorities" className="card rounded-[1.75rem] p-6 sm:p-8">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted">
              Build priorities
            </p>
            <h2 className="mt-3 text-3xl font-semibold">
              What we ship next after the scaffold
            </h2>
            <div className="mt-8 grid gap-3">
              {priorities.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-white/78 px-4 py-4"
                >
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-highlight" />
                  <p className="text-sm leading-7 text-accent">{item}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="card rounded-[1.75rem] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted">
                  System notes
                </p>
                <h2 className="mt-3 text-3xl font-semibold">
                  Architecture decision
                </h2>
              </div>
              <span className="rounded-full bg-[#fff4eb] px-4 py-2 text-sm font-semibold text-[#8b4c27]">
                Semi-auto first
              </span>
            </div>

            <div className="mt-8 space-y-4 text-sm leading-7 text-muted">
              <p>
                Vercel hosts the dashboard, Supabase owns auth and structured
                data, and the scraping or auto-apply work runs on a separate
                Playwright worker.
              </p>
              <p>
                This keeps the UX fast, the infrastructure simpler, and the
                automation strategy safer for early releases.
              </p>
            </div>

            <div className="mt-8 rounded-[1.5rem] border border-dashed border-border bg-white/60 p-5">
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted">
                Next recommended implementation
              </p>
              <p className="mt-3 text-lg font-semibold">
                Connect Supabase auth, then add job search profile and CV upload
                flows.
              </p>
              <a
                className="mt-4 inline-flex items-center rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(24,35,15,0.18)]"
                href="/dashboard"
              >
                Preview dashboard placeholder
              </a>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
