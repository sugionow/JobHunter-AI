"use client";

import { useEffect, useState } from "react";

import { useLanguage } from "@/components/providers/language-provider";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { getInitialTheme, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

export default function Home() {
  const { lang, t } = useLanguage();
  const landing = t.landing;
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  const isIndonesian = lang === "id";

  const navLinks = [
    { href: "#features", label: landing.navFeatures },
    { href: "#integrations", label: isIndonesian ? "Integrasi" : "Integrations" },
    { href: "#pricing", label: isIndonesian ? "Harga" : "Pricing" },
    { href: "#faq", label: "FAQ" },
  ];
  const footerSections = [
    {
      title: isIndonesian ? "Produk" : "Product",
      links: [
        { href: "#features", label: landing.navFeatures },
        { href: "#integrations", label: isIndonesian ? "Integrasi" : "Integrations" },
        { href: "#pricing", label: isIndonesian ? "Harga" : "Pricing" },
        { href: "/dashboard", label: landing.openWorkspace },
      ],
    },
    {
      title: isIndonesian ? "Resources" : "Resources",
      links: [
        { href: "/auth", label: landing.connectAuth },
        { href: "#faq", label: "FAQ" },
        { href: "#workspace", label: landing.navWorkspace },
      ],
    },
    {
      title: isIndonesian ? "Company" : "Company",
      links: [
        { href: "/", label: t.common.appName },
        { href: "/dashboard", label: landing.openDashboard },
        { href: "/auth", label: landing.startAuth },
      ],
    },
  ];

  const painPoints = isIndonesian
    ? [
        {
          title: "Terlalu banyak tab, terlalu sedikit struktur",
          description:
            "Cari lowongan, buka apply page, simpan link, dan cek status sering berubah jadi proses yang melelahkan dan mudah tercecer.",
        },
        {
          title: "Persiapan lamaran terasa manual terus",
          description:
            "CV, draft surat lamaran, dan catatan tailoring biasanya hidup di tempat yang berbeda sebelum benar-benar siap dipakai.",
        },
        {
          title: "Auto apply penuh belum tentu ideal",
          description:
            "Kita percepat bagian repetitifnya, tapi keputusan submit akhir tetap sengaja disisakan ke user.",
        },
      ]
    : [
        {
          title: "Too many tabs, not enough structure",
          description:
            "Searching, opening apply pages, saving links, and checking status often turns into an exhausting workflow fast.",
        },
        {
          title: "Application prep stays painfully manual",
          description:
            "CVs, cover letter drafts, and tailoring notes usually live in different places before they become usable.",
        },
        {
          title: "Full auto-apply is not always ideal",
          description:
            "We speed up the repetitive prep while intentionally keeping the final submit with the user.",
        },
      ];

  const stackCards = isIndonesian
    ? [
        {
          title: "Search profile",
          copy: "Atur keyword, lokasi, remote, dan sponsor visa supaya hasil yang masuk terasa lebih presisi.",
        },
        {
          title: "Jobs feed",
          copy: "Review hasil scraper dalam workspace yang enak discan lalu simpan role yang paling layak.",
        },
        {
          title: "Application tracker",
          copy: "Pindahkan status dari saved ke reviewing sampai ready to apply tanpa kehilangan konteks.",
        },
        {
          title: "Apply prep",
          copy: "Pilih CV, rapikan draft, cek readiness, lalu buka apply page saat semuanya siap.",
        },
      ]
    : [
        {
          title: "Search profile",
          copy: "Set keywords, locations, remote preference, and sponsorship filters for much tighter targeting.",
        },
        {
          title: "Jobs feed",
          copy: "Review scraper results in a workspace built for scanning and save the strongest roles fast.",
        },
        {
          title: "Application tracker",
          copy: "Move each role from saved to reviewing to ready to apply without losing context.",
        },
        {
          title: "Apply prep",
          copy: "Pick the right CV, polish the draft, check readiness, then open the apply page when everything is set.",
        },
      ];

  const compareCards = isIndonesian
    ? [
        {
          eyebrow: "Discovery",
          title: "Cari lebih fokus",
          copy:
            "Simpan role, lokasi, dan stack yang memang relevan dengan market yang kamu incar.",
        },
        {
          eyebrow: "Tracking",
          title: "Jaga pipeline tetap rapi",
          copy:
            "Semua role yang disimpan tetap terlihat, bisa dipindahkan statusnya, dan gampang dibuka ulang.",
        },
        {
          eyebrow: "Preparation",
          title: "Masuk ke apply page dengan siap",
          copy:
            "Sebelum submit final, kamu sudah punya CV pilihan, draft usable, dan checklist sederhana.",
        },
      ]
    : [
        {
          eyebrow: "Discovery",
          title: "Search with more focus",
          copy:
            "Save the roles, locations, and stack keywords that actually matter for the market you target.",
        },
        {
          eyebrow: "Tracking",
          title: "Keep the pipeline clean",
          copy:
            "Every saved role stays visible, movable across stages, and easy to reopen when you need the apply link again.",
        },
        {
          eyebrow: "Preparation",
          title: "Enter the apply page prepared",
          copy:
            "Before the final submit, you already have a selected CV, a usable draft, and a simple readiness checklist.",
        },
      ];

  const faqItems = isIndonesian
    ? [
        {
          question: "Apakah ini auto apply penuh?",
          answer:
            "Bukan. Fokus produk ini adalah semi-auto apply. Persiapan dipercepat, tapi submit akhir tetap manual.",
        },
        {
          question: "Apakah saya bisa simpan banyak lowongan?",
          answer:
            "Bisa. Role dari hasil scraper bisa disimpan ke tracker lalu dipindahkan statusnya sesuai progres kamu.",
        },
        {
          question: "Apa yang dikelola di dalam dashboard?",
          answer:
            "Search profile, jobs feed, tracker lamaran, CV library, draft surat lamaran, dan apply prep ada di satu workspace.",
        },
      ]
    : [
        {
          question: "Is this a full auto-apply tool?",
          answer:
            "No. The product is designed for semi-auto apply. Prep work gets faster, but the final submit stays manual.",
        },
        {
          question: "Can I save multiple roles?",
          answer:
            "Yes. Roles from the scraper feed can be saved into the tracker and moved across stages as your process evolves.",
        },
        {
          question: "What lives inside the dashboard?",
          answer:
            "Search profiles, jobs feed, application tracking, CV library, cover letter drafts, and apply prep all live in one workspace.",
        },
      ];

  const integrationCards = isIndonesian
    ? [
        { name: "Supabase", copy: "Auth, storage, dan data pipeline tetap di satu fondasi." },
        { name: "Seek Scraper", copy: "Worker ingest lowongan supaya feed selalu siap direview." },
        { name: "CV Library", copy: "Pilih resume yang tepat sebelum masuk ke tahap final." },
        { name: "Cover Letter Drafts", copy: "Siapkan baseline draft lalu tailoring per role." },
        { name: "Application Tracker", copy: "Pantau status dari saved sampai applied." },
        { name: "Manual Apply Handoff", copy: "Submit akhir sengaja tetap di tangan user." },
      ]
    : [
        { name: "Supabase", copy: "Auth, storage, and pipeline data live on one foundation." },
        { name: "Seek Scraper", copy: "Worker ingestion keeps the jobs feed ready for review." },
        { name: "CV Library", copy: "Choose the right resume before the final step." },
        { name: "Cover Letter Drafts", copy: "Build a baseline draft, then tailor per role." },
        { name: "Application Tracker", copy: "Monitor every status from saved to applied." },
        { name: "Manual Apply Handoff", copy: "The final submit intentionally stays with the user." },
      ];

  const pricingCards = isIndonesian
    ? [
        {
          name: "Starter",
          price: "Gratis",
          copy: "Cocok buat ngetes alur cari kerja yang lebih rapi.",
          features: ["Dashboard dasar", "Tracker lamaran", "Draft prep manual"],
          cta: "Mulai",
        },
        {
          name: "Workspace",
          price: "MVP",
          copy: "Fokus pada workflow nyata: scrape, track, dan prepare sebelum apply.",
          features: ["Search profile", "Jobs feed", "CV library", "Apply prep"],
          cta: "Buka workspace",
          featured: true,
        },
        {
          name: "Automation",
          price: "Next",
          copy: "Tahap berikutnya untuk automation yang lebih dalam tanpa melepas kontrol.",
          features: ["Worker pipeline", "Smarter drafts", "Lebih banyak source jobs"],
          cta: "Lihat roadmap",
        },
      ]
    : [
        {
          name: "Starter",
          price: "Free",
          copy: "A clean starting point for a more structured job search flow.",
          features: ["Core dashboard", "Application tracker", "Manual draft prep"],
          cta: "Start now",
        },
        {
          name: "Workspace",
          price: "MVP",
          copy: "Built around the real workflow: scrape, track, and prepare before you apply.",
          features: ["Search profile", "Jobs feed", "CV library", "Apply prep"],
          cta: "Open workspace",
          featured: true,
        },
        {
          name: "Automation",
          price: "Next",
          copy: "The next layer for deeper automation without losing control of the final step.",
          features: ["Worker pipeline", "Smarter drafts", "More job sources"],
          cta: "View roadmap",
        },
      ];

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 16);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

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
    <main className="landing-shell min-h-screen px-4 py-4 sm:px-6 lg:px-8" data-theme={theme}>
      <div className="landing-noise" />
      <div className="landing-grid" />
      <div className="landing-orb landing-orb-left" />
      <div className="landing-orb landing-orb-right" />

      <div className="mx-auto flex max-w-[1240px] flex-col gap-6">
        <div className={isScrolled ? "landing-header-wrap landing-header-wrap-scrolled" : "landing-header-wrap"}>
          <SiteHeader
            appName={t.common.appName}
            theme={theme}
            onToggleTheme={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
            links={navLinks}
            secondaryCta={{ href: "/auth", label: isIndonesian ? "Login" : "Log in" }}
            primaryCta={{ href: "/dashboard", label: isIndonesian ? "Mulai" : "Get Started" }}
          />
        </div>

        <div className="landing-content-stack-premium">
          <section id="top" className="landing-hero-premium" data-reveal>
            <div className="landing-hero-copy-premium">
              <div className="landing-announce-pill">
                <span className="landing-announce-dot" />
                {landing.heroBadge}
              </div>

              <p className="landing-inline-note">
                {isIndonesian
                  ? "Sekarang dengan workflow scraping, tracking, dan apply prep yang lebih rapi"
                  : "Now with a cleaner scraping, tracking, and apply-prep workflow"}
              </p>

              <h1 className="landing-hero-title">{landing.heroTitle}</h1>
              <p className="landing-hero-description">{landing.heroDescription}</p>

              <div className="landing-hero-actions">
                <a href="/auth" className="landing-primary-cta-premium">
                  {landing.startAuth}
                </a>
                <a href="/dashboard" className="landing-secondary-cta-premium">
                  {landing.previewWorkspace}
                </a>
              </div>

              <div className="landing-brand-row">
                {["Seek", "Supabase", "Dashboard", "Tracker", "CV Prep", "Manual Submit"].map(
                  (item) => (
                    <span key={item}>{item}</span>
                  )
                )}
              </div>

              <div className="landing-proof-grid">
                {landing.proofStats.map((stat) => (
                  <div key={stat.label} className="landing-proof-card">
                    <p className="landing-proof-value">{stat.value}</p>
                    <p className="landing-proof-label">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="landing-showcase-shell">
              <div className="landing-showcase-panel">
                <div className="landing-showcase-toolbar">
                  <div className="landing-showcase-toolbar-left">
                    <span className="landing-window-dot landing-window-dot-red" />
                    <span className="landing-window-dot landing-window-dot-yellow" />
                    <span className="landing-window-dot landing-window-dot-green" />
                    <span className="landing-command-pill">jobhunter-ai / nexus workspace</span>
                  </div>
                  <div className="landing-command-search">
                    {isIndonesian
                      ? "Cari role, company, atau stage"
                      : "Search role, company, or stage"}
                  </div>
                </div>

                <div className="landing-showcase-head">
                  <div>
                    <p className="landing-section-kicker">{landing.productPreview}</p>
                    <h2 className="landing-showcase-title">{landing.dashboardOverview}</h2>
                  </div>
                  <span className="landing-status-chip">
                    {isIndonesian ? "AI-ready workflow" : "AI-ready workflow"}
                  </span>
                </div>

                <div className="landing-dashboard-topline">
                  <div className="landing-metric-grid">
                    <div className="landing-metric-tile">
                      <p className="landing-metric-label">{landing.jobsLoaded}</p>
                      <p className="landing-metric-value">24</p>
                      <div className="landing-metric-bars">
                        <span style={{ height: "42%" }} />
                        <span style={{ height: "65%" }} />
                        <span style={{ height: "78%" }} />
                        <span style={{ height: "58%" }} />
                      </div>
                    </div>
                    <div className="landing-metric-tile">
                      <p className="landing-metric-label">{landing.applications}</p>
                      <p className="landing-metric-value">09</p>
                      <div className="landing-metric-trend landing-metric-trend-positive">
                        +3 {isIndonesian ? "minggu ini" : "this week"}
                      </div>
                    </div>
                    <div className="landing-metric-tile">
                      <p className="landing-metric-label">{landing.readyToApply}</p>
                      <p className="landing-metric-value">03</p>
                      <div className="landing-metric-trend">{landing.applyPrepReady}</div>
                    </div>
                  </div>
                </div>

                <div className="landing-dashboard-shell">
                  <aside className="landing-dashboard-sidebar">
                    <p className="landing-dashboard-sidebar-label">
                      {isIndonesian ? "Main" : "Main"}
                    </p>
                    <div className="landing-dashboard-navlist">
                      {[
                        isIndonesian ? "Overview" : "Overview",
                        isIndonesian ? "Jobs feed" : "Jobs feed",
                        isIndonesian ? "Applications" : "Applications",
                        isIndonesian ? "Apply prep" : "Apply prep",
                      ].map((item, index) => (
                        <div
                          key={item}
                          className={`landing-dashboard-navitem ${
                            index === 0 ? "landing-dashboard-navitem-active" : ""
                          }`}
                        >
                          <span className="landing-dashboard-navicon">{index + 1}</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </aside>

                  <div className="landing-dashboard-main">
                    <div className="landing-dashboard-body">
                      <div className="landing-table-shell">
                        <div className="landing-table-header">
                          <p>{landing.jobsAndPipeline}</p>
                          <span>{isIndonesian ? "Realtime sync" : "Realtime sync"}</span>
                        </div>

                        <div className="landing-table-rows">
                          {landing.previewRows.map((row) => (
                            <div key={row.role} className="landing-table-row">
                              <div>
                                <p className="landing-table-role">{row.role}</p>
                                <p className="landing-table-company">{row.company}</p>
                              </div>
                              <p className="landing-table-stage">{row.stage}</p>
                              <span className="landing-table-badge">{row.badge}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <aside className="landing-activity-rail">
                        <p className="landing-activity-title">
                          {isIndonesian ? "Live agent notes" : "Live agent notes"}
                        </p>
                        <div className="landing-activity-item">
                          <span className="landing-activity-dot" />
                          <div>
                            <p className="landing-activity-heading">{landing.coverLetterDraft}</p>
                            <p className="landing-activity-copy">{landing.coverLetterDraftCopy}</p>
                          </div>
                        </div>
                        <div className="landing-activity-item">
                          <span className="landing-activity-dot landing-activity-dot-alt" />
                          <div>
                            <p className="landing-activity-heading">{landing.cvSelection}</p>
                            <p className="landing-activity-copy">{landing.cvSelectionCopy}</p>
                          </div>
                        </div>
                        <div className="landing-checklist-card">
                          <p className="landing-activity-heading">
                            {isIndonesian ? "Ready checklist" : "Ready checklist"}
                          </p>
                          <div className="landing-checklist-row">
                            <span />
                            {isIndonesian ? "CV sudah dipilih" : "CV selected"}
                          </div>
                          <div className="landing-checklist-row">
                            <span />
                            {isIndonesian ? "Draft sudah dirapikan" : "Draft tailored"}
                          </div>
                          <div className="landing-checklist-row">
                            <span />
                            {isIndonesian ? "Final submit tetap manual" : "Final submit stays manual"}
                          </div>
                        </div>
                      </aside>
                    </div>
                  </div>
                </div>
              </div>

              <div className="landing-floating-card landing-floating-card-top">
                <p className="landing-floating-label">Pipeline</p>
                <p className="landing-floating-value">4/4</p>
                <p className="landing-floating-copy">
                  {isIndonesian ? "langkah inti siap dipakai" : "core steps ready to run"}
                </p>
              </div>

              <div className="landing-floating-card landing-floating-card-bottom">
                <p className="landing-floating-label">{landing.productFeature}</p>
                <p className="landing-floating-value">
                  {isIndonesian ? "Manual final click" : "Manual final click"}
                </p>
                <p className="landing-floating-copy">
                  {isIndonesian
                    ? "Lebih aman buat handoff apply"
                    : "Safer for the final apply handoff"}
                </p>
              </div>
            </div>
          </section>

          <section className="landing-trust-strip" data-reveal>
            <span>{landing.productFeature}</span>
            <span>{landing.navWorkflow}</span>
            <span>{landing.navWorkspace}</span>
            <span>{isIndonesian ? "Semi-auto apply" : "Semi-auto apply"}</span>
            <span>{isIndonesian ? "Human-controlled final submit" : "Human-controlled final submit"}</span>
          </section>

          <section id="features" className="landing-section-premium" data-reveal>
            <div className="landing-section-head-premium">
              <p className="landing-section-kicker">
                {isIndonesian ? "The problem" : "The problem"}
              </p>
              <h2 className="landing-section-title-premium">
                {isIndonesian
                  ? "Workflow cari kerja yang berantakan bikin peluang bagus mudah lolos begitu saja."
                  : "A messy job-search workflow makes good opportunities slip away too easily."}
              </h2>
            </div>

            <div className="landing-card-grid landing-card-grid-three">
              {painPoints.map((item, index) => (
                <article key={item.title} className="landing-dark-card" data-reveal>
                  <span className="landing-card-index">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="landing-section-premium" data-reveal>
            <div className="landing-section-head-premium">
              <p className="landing-section-kicker">{landing.navFeatures}</p>
              <h2 className="landing-section-title-premium">
                {isIndonesian
                  ? "Semua yang dibutuhkan untuk berpindah dari lowongan mentah ke lamaran yang lebih siap."
                  : "Everything you need to move from raw listings to applications that feel ready."}
              </h2>
            </div>

            <div className="landing-card-grid landing-card-grid-four">
              {landing.featureCards.map((feature) => (
                <article key={feature.title} className="landing-soft-card" data-reveal>
                  <span className="landing-soft-card-pill">{landing.productFeature}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              ))}
              {stackCards.map((item) => (
                <article key={item.title} className="landing-soft-card" data-reveal>
                  <span className="landing-soft-card-pill">
                    {isIndonesian ? "Workspace" : "Workspace"}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="landing-section-premium" data-reveal>
            <div className="landing-section-head-premium">
              <p className="landing-section-kicker">{landing.workflowEyebrow}</p>
              <h2 className="landing-section-title-premium">{landing.workflowTitle}</h2>
              <p className="landing-section-copy-premium">{landing.workflowDescription}</p>
            </div>

            <div className="landing-step-grid">
              {landing.workflow.map((item) => (
                <article key={item.step} className="landing-step-card" data-reveal>
                  <span className="landing-step-badge">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="integrations" className="landing-section-premium" data-reveal>
            <div className="landing-section-head-premium">
              <p className="landing-section-kicker">
                {isIndonesian ? "Integrations" : "Integrations"}
              </p>
              <h2 className="landing-section-title-premium">
                {isIndonesian
                  ? "Komponen penting product workflow ini sudah dirangkai untuk bekerja bareng."
                  : "The key pieces of this product workflow are already framed to work together."}
              </h2>
              <p className="landing-section-copy-premium">
                {isIndonesian
                  ? "Bukan sekadar daftar tool, tapi titik-titik kerja yang membantu kamu tetap cepat tanpa kehilangan kendali."
                  : "Not just a tools list, but a set of working surfaces that help you stay fast without losing control."}
              </p>
            </div>

            <div className="landing-integrations-grid">
              {integrationCards.map((item) => (
                <article key={item.name} className="landing-integration-card" data-reveal>
                  <div className="landing-integration-icon">{item.name.slice(0, 2).toUpperCase()}</div>
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="pricing" className="landing-section-premium" data-reveal>
            <div className="landing-section-head-premium">
              <p className="landing-section-kicker">{isIndonesian ? "Pricing" : "Pricing"}</p>
              <h2 className="landing-section-title-premium">
                {isIndonesian
                  ? "Struktur penawaran sederhana untuk menjelaskan posisi produk hari ini."
                  : "A simple pricing-style structure to explain where the product stands today."}
              </h2>
            </div>

            <div className="landing-pricing-grid">
              {pricingCards.map((plan) => (
                <article
                  key={plan.name}
                  className={`landing-pricing-card ${plan.featured ? "landing-pricing-card-featured" : ""}`}
                  data-reveal
                >
                  <div className="landing-pricing-head">
                    <div>
                      <p className="landing-pricing-name">{plan.name}</p>
                      <p className="landing-pricing-price">{plan.price}</p>
                    </div>
                    {plan.featured ? (
                      <span className="landing-pricing-badge">
                        {isIndonesian ? "Paling relevan" : "Most relevant"}
                      </span>
                    ) : null}
                  </div>
                  <p className="landing-pricing-copy">{plan.copy}</p>
                  <div className="landing-pricing-list">
                    {plan.features.map((feature) => (
                      <div key={feature} className="landing-pricing-item">
                        <span />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <a href="/dashboard" className="landing-pricing-cta">
                    {plan.cta}
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section className="landing-section-premium" data-reveal>
            <div className="landing-section-head-premium">
              <p className="landing-section-kicker">{landing.workspaceOverview}</p>
              <h2 className="landing-section-title-premium">{landing.workspaceTitle}</h2>
            </div>

            <div className="landing-compare-grid">
              {compareCards.map((card) => (
                <article key={card.title} className="landing-compare-card" data-reveal>
                  <span className="landing-soft-card-pill">{card.eyebrow}</span>
                  <h3>{card.title}</h3>
                  <p>{card.copy}</p>
                </article>
              ))}
            </div>

            <div className="landing-workspace-grid">
              {landing.workspacePanels.map((panel) => (
                <article key={panel.title} className="landing-workspace-panel" data-reveal>
                  <p className="landing-workspace-panel-title">{panel.title}</p>
                  <p className="landing-workspace-panel-copy">{panel.copy}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="faq" className="landing-section-premium" data-reveal>
            <div className="landing-section-head-premium">
              <p className="landing-section-kicker">{isIndonesian ? "FAQ" : "FAQ"}</p>
              <h2 className="landing-section-title-premium">
                {isIndonesian
                  ? "Jawaban singkat sebelum kamu masuk ke workspace."
                  : "Short answers before you jump into the workspace."}
              </h2>
            </div>

            <div className="landing-faq-list">
              {faqItems.map((item) => (
                <details key={item.question} className="landing-faq-item" data-reveal>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="landing-final-cta" data-reveal>
            <div>
              <p className="landing-section-kicker">{landing.whyApproach}</p>
              <h2 className="landing-final-cta-title">{landing.whyTitle}</h2>
              <p className="landing-final-cta-copy">{landing.whyCopyOne}</p>
              <p className="landing-final-cta-copy">{landing.whyCopyTwo}</p>
            </div>

            <div className="landing-final-cta-actions">
              <a href="/dashboard" className="landing-final-primary">
                {landing.openWorkspace}
              </a>
              <a href="/auth" className="landing-final-secondary">
                {landing.connectAuth}
              </a>
            </div>
          </section>

          <SiteFooter
            appName={t.common.appName}
            description={landing.tagline}
            sections={footerSections}
            subscribeLabel={isIndonesian ? "Email newsletter" : "Newsletter email"}
            subscribePlaceholder={isIndonesian ? "email@anda.com" : "your@email.com"}
            subscribeAction={isIndonesian ? "Subscribe" : "Subscribe"}
          />
        </div>
      </div>
    </main>
  );
}
