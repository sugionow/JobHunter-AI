"use client";

import { useEffect, useState } from "react";

import { AuthPanel } from "@/components/auth/auth-panel";
import { useLanguage } from "@/components/providers/language-provider";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { getInitialTheme, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

export default function AuthPage() {
  const { lang, t } = useLanguage();
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  const isIndonesian = lang === "id";
  const footerSections = [
    {
      title: isIndonesian ? "Produk" : "Product",
      links: [
        { href: "/", label: isIndonesian ? "Beranda" : "Home" },
        { href: "/dashboard", label: isIndonesian ? "Dashboard" : "Dashboard" },
      ],
    },
    {
      title: isIndonesian ? "Resources" : "Resources",
      links: [
        { href: "/auth", label: isIndonesian ? "Autentikasi" : "Authentication" },
        { href: "/dashboard", label: isIndonesian ? "Workspace" : "Workspace" },
      ],
    },
    {
      title: isIndonesian ? "Company" : "Company",
      links: [
        { href: "/", label: t.common.appName },
        { href: "/auth", label: isIndonesian ? "Masuk" : "Sign in" },
      ],
    },
  ];

  useEffect(() => {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-auth-reveal]")
    );

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -48px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main
      className="landing-shell auth-shell min-h-screen px-4 py-4 sm:px-6 lg:px-8"
      data-theme={theme}
    >
      <div className="landing-noise" />
      <div className="landing-grid" />
      <div className="landing-orb landing-orb-left" />
      <div className="landing-orb landing-orb-right" />

      <div className="mx-auto flex max-w-[1240px] flex-col gap-6">
        <div data-auth-reveal>
          <SiteHeader
            appName={t.common.appName}
            theme={theme}
            onToggleTheme={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
            links={[
              { href: "/", label: isIndonesian ? "Features" : "Features" },
              { href: "/dashboard", label: isIndonesian ? "Workspace" : "Workspace" },
            ]}
            secondaryCta={{ href: "/auth", label: isIndonesian ? "Log in" : "Log in" }}
            primaryCta={{ href: "/dashboard", label: isIndonesian ? "Get Started" : "Get Started" }}
          />
        </div>

        <div className="auth-layout-grid">
          <section className="auth-hero-panel" data-auth-reveal>
            <span className="landing-announce-pill">{t.authPage.badge}</span>

            <div className="auth-hero-copy">
              <p className="landing-section-kicker">{t.authPage.eyebrow}</p>
              <h1 className="auth-title">{t.authPage.title}</h1>
              <p className="auth-description">{t.authPage.description}</p>
            </div>

            <div className="auth-stat-row">
              <div className="auth-stat-card">
                <p className="landing-metric-label">{isIndonesian ? "Mode" : "Mode"}</p>
                <p className="auth-stat-value">Semi-auto</p>
              </div>
              <div className="auth-stat-card">
                <p className="landing-metric-label">{isIndonesian ? "Akses" : "Access"}</p>
                <p className="auth-stat-value">Supabase Auth</p>
              </div>
              <div className="auth-stat-card">
                <p className="landing-metric-label">{isIndonesian ? "Output" : "Output"}</p>
                <p className="auth-stat-value">
                  {isIndonesian ? "Masuk ke workspace" : "Into the workspace"}
                </p>
              </div>
            </div>

            <div className="auth-feature-grid">
              {t.authPage.features.map((item, index) => (
                <article
                  key={item}
                  className="auth-feature-card"
                  data-auth-reveal
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <span className="auth-feature-index">0{index + 1}</span>
                  <p>{item}</p>
                </article>
              ))}
            </div>

            <div className="auth-preview-card" data-auth-reveal>
              <div className="auth-preview-header">
                <p className="auth-preview-title">
                  {isIndonesian ? "Setelah login" : "After sign in"}
                </p>
                <span className="landing-soft-card-pill">
                  {isIndonesian ? "Workspace flow" : "Workspace flow"}
                </span>
              </div>

              <div className="auth-preview-list">
                {[
                  isIndonesian ? "Setup profile kandidat" : "Set up candidate profile",
                  isIndonesian ? "Simpan search profile" : "Save search profile",
                  isIndonesian ? "Review jobs feed" : "Review jobs feed",
                  isIndonesian ? "Siapkan CV dan cover letter" : "Prepare CV and cover letter",
                ].map((item) => (
                  <div key={item} className="auth-preview-item">
                    <span />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div data-auth-reveal>
            <AuthPanel />
          </div>
        </div>

        <SiteFooter
          appName={t.common.appName}
          description={t.authPage.eyebrow}
          sections={footerSections}
          subscribeLabel={isIndonesian ? "Email newsletter" : "Newsletter email"}
          subscribePlaceholder={isIndonesian ? "email@anda.com" : "your@email.com"}
          subscribeAction={isIndonesian ? "Subscribe" : "Subscribe"}
        />
      </div>
    </main>
  );
}
