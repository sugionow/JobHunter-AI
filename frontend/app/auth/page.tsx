import { AuthPanel } from "@/components/auth/auth-panel";

export default function AuthPage() {
  return (
    <main className="grain min-h-screen px-5 py-6 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="card rounded-[2rem] px-6 py-8 sm:px-8 lg:px-10">
          <span className="pill inline-flex rounded-full px-4 py-2 text-sm font-medium">
            Supabase Auth Setup
          </span>
          <div className="mt-8 max-w-2xl space-y-5">
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-muted">
              Authentication entry point
            </p>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Sign in to manage job searches, CV uploads, and semi auto apply.
            </h1>
            <p className="text-base leading-8 text-muted sm:text-lg">
              This starter page connects the frontend to Supabase Auth using the
              public URL and anon key from your environment variables. Once the
              project is linked, we can extend this into protected routes and
              real profile onboarding.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              "Email/password sign in",
              "Email-based account creation",
              "Redirect to dashboard placeholder after login",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[1.5rem] border border-border bg-white/70 px-4 py-5 text-sm leading-7 text-muted"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <AuthPanel />
      </div>
    </main>
  );
}

