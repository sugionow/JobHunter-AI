export type FeedbackTone = "info" | "success" | "error";

export type FeedbackState = {
  message: string;
  tone: FeedbackTone;
};

type PanelNoteProps = {
  children: React.ReactNode;
  tone?: FeedbackTone;
};

export function PanelNote({ children, tone = "info" }: PanelNoteProps) {
  return (
    <div className={`panel-note panel-note-${tone}`}>
      <div className="panel-note-head">
        <span className="panel-note-dot" />
        <span className="panel-note-label">
          {tone === "success" ? "Success" : tone === "error" ? "Error" : "Info"}
        </span>
      </div>
      {children}
    </div>
  );
}
