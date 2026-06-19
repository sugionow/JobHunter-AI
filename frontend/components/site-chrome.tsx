"use client";

import Link from "next/link";

import { LanguageToggle } from "@/components/language-toggle";

type Theme = "dark" | "light";

type NavLink = {
  href: string;
  label: string;
};

type SiteHeaderProps = {
  appName: string;
  theme: Theme;
  onToggleTheme: () => void;
  links: NavLink[];
  secondaryCta?: {
    href: string;
    label: string;
  };
  primaryCta?: {
    href: string;
    label: string;
  };
};

export function SiteHeader({
  appName,
  theme,
  onToggleTheme,
  links,
  secondaryCta,
  primaryCta,
}: SiteHeaderProps) {
  return (
    <header className="landing-site-header">
      <div className="landing-site-header-inner">
        <Link className="landing-site-brand" href="/">
          <div className="landing-logo-box">JH</div>
          <div>
            <p className="landing-site-brand-title">{appName}</p>
          </div>
        </Link>

        <nav className="landing-site-nav">
          {links.map((link, index) => (
            <a
              key={`${link.href}-${link.label}-${index}`}
              className="landing-site-nav-link"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="landing-site-actions">
          <button
            aria-label={theme === "dark" ? "Dark mode active" : "Light mode active"}
            className="landing-site-theme-toggle"
            type="button"
            onClick={onToggleTheme}
          >
            <span>{theme === "dark" ? "Dark" : "Light"}</span>
          </button>
          <LanguageToggle />
          {secondaryCta ? (
            <Link href={secondaryCta.href} className="landing-site-secondary-cta">
              {secondaryCta.label}
            </Link>
          ) : null}
          {primaryCta ? (
            <Link href={primaryCta.href} className="landing-site-primary-cta">
              {primaryCta.label}
            </Link>
          ) : null}
        </div>
      </div>
    </header>
  );
}

type FooterSection = {
  title: string;
  links: NavLink[];
};

type SiteFooterProps = {
  appName: string;
  description: string;
  sections: FooterSection[];
  subscribeLabel: string;
  subscribePlaceholder: string;
  subscribeAction: string;
};

export function SiteFooter({
  appName,
  description,
  sections,
  subscribeLabel,
  subscribePlaceholder,
  subscribeAction,
}: SiteFooterProps) {
  return (
    <footer className="landing-site-footer-premium">
      <div className="landing-site-footer-grid">
        <div className="landing-site-footer-brand">
          <Link className="landing-site-brand" href="/">
            <div className="landing-logo-box">JH</div>
            <p className="landing-site-brand-title">{appName}</p>
          </Link>
          <p className="landing-site-footer-description">{description}</p>
          <div className="landing-site-subscribe">
            <input
              aria-label={subscribeLabel}
              className="landing-site-subscribe-input"
              placeholder={subscribePlaceholder}
              type="email"
            />
            <button className="landing-site-subscribe-button" type="button">
              {subscribeAction}
            </button>
          </div>
        </div>

        {sections.map((section, sectionIndex) => (
          <div key={`${section.title}-${sectionIndex}`} className="landing-site-footer-column">
            <p className="landing-site-footer-heading">{section.title}</p>
            <div className="landing-site-footer-list">
              {section.links.map((link, linkIndex) => (
                <a
                  key={`${section.title}-${link.href}-${link.label}-${linkIndex}`}
                  href={link.href}
                  className="landing-site-footer-item"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="landing-site-footer-bottom">
        <p className="landing-site-footer-meta">(c) 2026 {appName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
