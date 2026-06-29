import {
  ArrowUpRight,
  BookOpen,
  Check,
  Clock3,
  FileOutput,
} from "lucide-react";

export function TaskCard({
  task,
  phase,
  sourceCount,
  completed,
  onToggle,
  onOpen,
}) {
  return (
    <article className={`task-card ${completed ? "is-completed" : ""}`}>
      <div className="task-card-top">
        <button
          type="button"
          className="task-checkbox"
          aria-label={completed ? `將 ${task.title} 標記為未完成` : `完成 ${task.title}`}
          aria-pressed={completed}
          title={completed ? "標記為未完成" : "標記完成"}
          onClick={() => onToggle(task.id)}
        >
          {completed && <Check size={16} strokeWidth={3} />}
        </button>
        <span className={`phase-badge phase-${task.phase}`}>
          {phase.shortLabel}
        </span>
        <span className="task-sequence">
          {String(task.order).padStart(2, "0")}
        </span>
      </div>

      <button type="button" className="task-card-body" onClick={onOpen}>
        <h3>{task.title}</h3>
        <p>{task.summary}</p>
        <span className="deliverable">
          <FileOutput size={15} />
          {task.deliverable}
        </span>
      </button>

      <div className="task-card-footer">
        <div className="task-meta">
          <span>
            <Clock3 size={14} />
            {task.estimate}
          </span>
          <span>
            <BookOpen size={14} />
            {sourceCount} 份內容
          </span>
        </div>
        <button
          type="button"
          className="icon-button open-task-button"
          aria-label={`開啟 ${task.title}`}
          title="開啟任務"
          onClick={onOpen}
        >
          <ArrowUpRight size={18} />
        </button>
      </div>
    </article>
  );
}
