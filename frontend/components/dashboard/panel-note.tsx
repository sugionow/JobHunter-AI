type PanelNoteProps = {
  children: React.ReactNode;
};

export function PanelNote({ children }: PanelNoteProps) {
  return (
    <div className="mt-6 rounded-[1.5rem] border border-dashed border-border bg-white/62 p-4 text-sm leading-7 text-muted">
      {children}
    </div>
  );
}
