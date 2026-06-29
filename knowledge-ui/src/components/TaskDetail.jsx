import {
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  ExternalLink,
  FileText,
  Link2,
  Target,
  X,
} from "lucide-react";
import { useEffect } from "react";
import { MarkdownView } from "./MarkdownView";

export function TaskDetail({
  task,
  phase,
  documents,
  activeDocumentId,
  completed,
  onSelectDocument,
  onToggle,
  onClose,
}) {
  const activeDocument =
    documents.find((document) => document.id === activeDocumentId) ??
    documents[0];

  useEffect(() => {
    if (!activeDocumentId && documents[0]) {
      onSelectDocument(documents[0].id);
    }
  }, [activeDocumentId, documents, onSelectDocument]);

  if (!task) {
    return null;
  }

  const externalUrl =
    activeDocument?.sourceUrl?.startsWith("http") &&
    !activeDocument.sourceUrl.includes("https://local/")
      ? activeDocument.sourceUrl
      : null;

  return (
    <div className="detail-layer" role="presentation">
      <button
        type="button"
        className="detail-scrim"
        aria-label="關閉任務內容"
        onClick={onClose}
      />
      <section
        className="task-detail"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-detail-title"
      >
        <header className="detail-header">
          <div>
            <span className={`phase-badge phase-${task.phase}`}>
              {phase.label}
            </span>
            <h2 id="task-detail-title">{task.title}</h2>
          </div>
          <button
            className="icon-button"
            type="button"
            aria-label="關閉任務內容"
            title="關閉"
            onClick={onClose}
          >
            <X size={21} />
          </button>
        </header>

        <div className="detail-summary">
          <p>{task.summary}</p>
          <div className="detail-meta">
            <span>
              <Target size={16} />
              {task.deliverable}
            </span>
            <span>
              <Clock3 size={16} />
              {task.estimate}
            </span>
            <span>
              <BookOpen size={16} />
              {documents.length} 份內容
            </span>
          </div>
          <button
            type="button"
            className={`complete-task-button ${completed ? "is-complete" : ""}`}
            aria-pressed={completed}
            onClick={() => onToggle(task.id)}
          >
            {completed ? <CheckCircle2 size={18} /> : <Circle size={18} />}
            {completed ? "已完成" : "標記完成"}
          </button>
        </div>

        <div className="acceptance-section">
          <h3>完成條件</h3>
          <ul>
            {task.acceptance.map((item) => (
              <li key={item}>
                <Check size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="document-section">
          <div className="document-section-heading">
            <div>
              <h3>對應知識內容</h3>
              <span>{activeDocument?.relativePath}</span>
            </div>
            {externalUrl && (
              <a
                className="source-link"
                href={externalUrl}
                target="_blank"
                rel="noreferrer"
              >
                原始來源
                <ExternalLink size={15} />
              </a>
            )}
          </div>

          <div className="document-tabs" role="tablist" aria-label="知識內容">
            {documents.map((document) => (
              <button
                type="button"
                role="tab"
                key={document.id}
                aria-selected={document.id === activeDocument?.id}
                className={
                  document.id === activeDocument?.id ? "is-active" : ""
                }
                onClick={() => onSelectDocument(document.id)}
              >
                <FileText size={15} />
                <span>{document.title}</span>
              </button>
            ))}
          </div>

          {activeDocument ? (
            <div className="document-view">
              <div className="document-origin">
                <Link2 size={15} />
                <code>{activeDocument.relativePath}</code>
                <span>{activeDocument.source}</span>
              </div>
              <MarkdownView content={activeDocument.content} />
            </div>
          ) : (
            <div className="empty-document">此任務尚未連結知識內容。</div>
          )}
        </div>
      </section>
    </div>
  );
}
