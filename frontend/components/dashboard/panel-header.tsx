type PanelHeaderProps = {
  eyebrow: string;
  title: string;
  badge?: string;
};

export function PanelHeader({ eyebrow, title, badge }: PanelHeaderProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] landing-text-muted">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-xl font-semibold leading-tight landing-text-primary sm:text-2xl">
          {title}
        </h2>
      </div>
      {badge ? (
        <span className="rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] landing-soft-card-pill">
          {badge}
        </span>
      ) : null}
    </div>
  );
}
