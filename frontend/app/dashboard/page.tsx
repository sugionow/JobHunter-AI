"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { ApplicationsPanel } from "@/components/dashboard/applications-panel";
import { ApplyPrepPanel } from "@/components/dashboard/apply-prep-panel";
import { CoverLetterPanel } from "@/components/dashboard/cover-letter-panel";
import { CvUploadPanel } from "@/components/dashboard/cv-upload-panel";
import { JobsFeedPanel } from "@/components/dashboard/jobs-feed-panel";
import { ProfileSetupPanel } from "@/components/dashboard/profile-setup-panel";
import { useLanguage } from "@/components/providers/language-provider";
import { SearchProfilePanel } from "@/components/dashboard/search-profile-panel";
import { SessionOverview } from "@/components/dashboard/session-overview";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { useOptionalSupabase } from "@/hooks/use-optional-supabase";
import { getSupabaseUser } from "@/lib/supabase/auth";
import { getInitialTheme, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

export default function DashboardPage() {
  const router = useRouter();
  const supabase = useOptionalSupabase();
  const { t } = useLanguage();
  const footerSections = [
    {
      title: "Product",
      links: [
        { href: "/", label: "Features" },
        { href: "/dashboard", label: "Workspace" },
        { href: "/auth", label: t.dashboard.authSettings },
      ],
    },
    {
      title: "Resources",
      links: [
        { href: "/dashboard", label: t.dashboard.adminWorkspace },
        { href: "/", label: t.common.appName },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/", label: t.common.appName },
        { href: "/auth", label: "Log in" },
      ],
    },
  ];
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [isAuthorized, setIsAuthorized] = useState(() => !supabase);

  useEffect(() => {
    let ignore = false;

    async function verifySession() {
      if (!supabase) {
        setIsAuthorized(true);
        return;
      }

      const { user, error } = await getSupabaseUser(supabase);

      if (ignore) {
        return;
      }

      if (error || !user) {
        setIsAuthorized(false);
        router.replace("/auth");
        return;
      }

      setIsAuthorized(true);
    }

    void verifySession();

    return () => {
      ignore = true;
    };
  }, [router, supabase]);

  useEffect(() => {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  if (!isAuthorized) {
    return (
      <main
        className="landing-shell nexus-dashboard-shell min-h-screen px-4 py-4 sm:px-6 lg:px-8"
        data-theme={theme}
      >
        <div className="landing-noise" />
        <div className="landing-grid" />
        <div className="landing-orb landing-orb-left" />
        <div className="landing-orb landing-orb-right" />

        <div className="mx-auto flex min-h-[70vh] max-w-[960px] items-center justify-center">
          <section className="panel-shell max-w-[560px] p-6 text-center sm:p-8">
            <p className="landing-section-kicker">{t.dashboard.authRequired}</p>
            <h1 className="landing-section-title-premium mt-2">{t.dashboard.redirectingAuth}</h1>
            <p className="landing-section-copy-premium mt-4">{t.common.loading}</p>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main
      className="landing-shell nexus-dashboard-shell min-h-screen px-4 py-4 sm:px-6 lg:px-8"
      data-theme={theme}
    >
      <div className="landing-noise" />
      <div className="landing-grid" />
      <div className="landing-orb landing-orb-left" />
      <div className="landing-orb landing-orb-right" />

      <div className="mx-auto flex max-w-[1600px] flex-col gap-6">
        <SiteHeader
          appName={t.common.appName}
          theme={theme}
          onToggleTheme={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
          links={[
            { href: "/", label: "Features" },
            { href: "/dashboard", label: "Integrations" },
            { href: "/dashboard", label: "Pricing" },
            { href: "/dashboard", label: "FAQ" },
          ]}
          secondaryCta={{ href: "/auth", label: "Log in" }}
          primaryCta={{ href: "/dashboard", label: "Get Started" }}
        />

        <section className="landing-section-premium nexus-dashboard-hero">
          <div>
            <p className="landing-section-kicker">{t.dashboard.breadcrumb}</p>
            <h1 className="landing-section-title-premium nexus-dashboard-title">
              {t.dashboard.title}
            </h1>
            <p className="landing-section-copy-premium nexus-dashboard-copy">
              {t.dashboard.rolloutFocus}
            </p>
          </div>

          <div className="nexus-dashboard-hero-actions">
            <div className="nexus-dashboard-search">{t.dashboard.searchPlaceholder}</div>
            <button className="landing-primary-cta-premium" type="button">
              {t.dashboard.runWorkflow}
            </button>
          </div>
        </section>

        <div className="admin-shell nexus-admin-shell">
          <aside className="sidebar-panel nexus-sidebar-panel rounded-[1.4rem] p-4 lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] lg:overflow-y-auto">
            <div className="nexus-sidebar-brand">
              <div className="flex items-center gap-3">
                <div className="landing-logo-box nexus-sidebar-logo">JH</div>
                <div>
                  <p className="text-sm font-semibold landing-text-primary">{t.common.appName}</p>
                  <p className="text-xs landing-text-muted">{t.dashboard.adminWorkspace}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-6">
              {t.dashboard.navSections.map((section) => (
                <div key={section.label}>
                  <p className="nexus-sidebar-label">{section.label}</p>
                  <div className="mt-2 space-y-1">
                    {section.items.map((item) => (
                      <div
                        key={item.title}
                        className={`template-nav-item ${
                          "active" in item && item.active ? "template-nav-item-active" : ""
                        }`}
                      >
                        <span className="template-icon-dot">{item.glyph}</span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">{item.title}</p>
                          <p className="truncate text-xs text-muted">{item.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="nexus-sidebar-rollout mt-6">
              <p className="nexus-sidebar-label">{t.dashboard.currentRollout}</p>
              <p className="mt-2 text-sm font-medium landing-text-primary">
                {t.dashboard.rolloutFocus}
              </p>
              <ul className="mt-3 space-y-2 text-sm landing-text-muted">
                {t.dashboard.rolloutItems.map((item) => (
                  <li key={item} className="nexus-rollout-item">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="flex min-w-0 flex-col gap-6">
            <section className="panel-shell p-5 sm:p-6">
              <div className="topbar-shell">
                <div>
                  <p className="text-sm landing-text-muted">{t.dashboard.breadcrumb}</p>
                  <h2 className="mt-1 text-2xl font-semibold landing-text-primary sm:text-3xl">
                    {t.dashboard.title}
                  </h2>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="nexus-dashboard-mini-search">{t.dashboard.searchPlaceholder}</div>
                  <a href="/auth" className="btn-secondary min-w-[140px]">
                    {t.dashboard.authSettings}
                  </a>
                  <button className="btn-primary min-w-[140px]" type="button">
                    {t.dashboard.runWorkflow}
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {t.dashboard.summaryStats.map((item) => (
                  <div key={item.label} className="summary-card">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      {item.label}
                    </p>
                    <p className="mt-3 text-xl font-semibold landing-text-primary">{item.value}</p>
                    <p className="mt-1 text-sm landing-text-muted">{item.hint}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="grid gap-4 xl:grid-cols-4">
              <div className="xl:col-span-2">
                <SessionOverview />
              </div>
              <div className="xl:col-span-2">
                <ProfileSetupPanel />
              </div>
            </section>

            <section className="grid gap-4 xl:grid-cols-4">
              <div className="xl:col-span-2">
                <SearchProfilePanel />
              </div>
              <div className="xl:col-span-2">
                <CvUploadPanel />
              </div>
            </section>

            <section>
              <JobsFeedPanel />
            </section>

            <section>
              <ApplicationsPanel />
            </section>

            <section className="grid gap-4 xl:grid-cols-4">
              <div className="xl:col-span-2">
                <CoverLetterPanel />
              </div>
              <div className="xl:col-span-2">
                <ApplyPrepPanel />
              </div>
            </section>
          </div>
        </div>

        <SiteFooter
          appName={t.common.appName}
          description={t.dashboard.rolloutFocus}
          sections={footerSections}
          subscribeLabel="Newsletter email"
          subscribePlaceholder="your@email.com"
          subscribeAction="Subscribe"
        />
      </div>
    </main>
  );
}
