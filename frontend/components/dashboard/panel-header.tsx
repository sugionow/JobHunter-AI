type PanelHeaderProps = {
  eyebrow: string;
  title: string;
  badge?: string;
};

export function PanelHeader({ eyebrow, title, badge }: PanelHeaderProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.22em] text-muted">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-3xl font-semibold">{title}</h2>
      </div>
      {badge ? (
        <span className="rounded-full border border-border bg-white/78 px-4 py-2 text-sm font-medium text-muted shadow-[0_10px_24px_rgba(24,35,15,0.04)]">
          {badge}
        </span>
      ) : null}
    </div>
  );
}
