const dashboardSections = [
  {
    label: "Saved jobs",
    value: "0",
    hint: "Waiting for the first scraper sync",
  },
  {
    label: "Search profiles",
    value: "0",
    hint: "Laravel, backend, remote, sponsorship",
  },
  {
    label: "Applications",
    value: "0",
    hint: "Semi auto apply history will show up here",
  },
];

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

        <section className="grid gap-4 md:grid-cols-3">
          {dashboardSections.map((section) => (
            <article key={section.label} className="card rounded-[1.75rem] p-6">
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-muted">
                {section.label}
              </p>
              <p className="mt-5 text-5xl font-semibold">{section.value}</p>
              <p className="mt-4 text-sm leading-7 text-muted">{section.hint}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

