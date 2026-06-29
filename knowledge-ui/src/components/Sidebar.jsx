import {
  BookOpenCheck,
  CheckCircle2,
  CircleDashed,
  LayoutDashboard,
  X,
} from "lucide-react";

export function Sidebar({
  phases,
  tasks,
  completed,
  activePhase,
  onPhaseChange,
  mobileOpen,
  onClose,
}) {
  const total = tasks.length;
  const done = completed.size;

  return (
    <>
      <div
        className={`sidebar-scrim ${mobileOpen ? "is-visible" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${mobileOpen ? "is-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-mark" aria-hidden="true">
            <BookOpenCheck size={22} strokeWidth={2} />
          </div>
          <div>
            <strong>Agent Knowledge</strong>
            <span>開發任務板</span>
          </div>
          <button
            className="icon-button sidebar-close"
            type="button"
            aria-label="關閉導覽"
            title="關閉導覽"
            onClick={onClose}
          >
            <X size={19} />
          </button>
        </div>

        <nav className="phase-nav" aria-label="任務階段">
          <button
            type="button"
            className={`phase-nav-item ${activePhase === "all" ? "is-active" : ""}`}
            onClick={() => onPhaseChange("all")}
          >
            <LayoutDashboard size={18} />
            <span>全部任務</span>
            <b>{total}</b>
          </button>
          {phases.map((phase) => {
            const phaseTasks = tasks.filter((task) => task.phase === phase.id);
            const phaseDone = phaseTasks.filter((task) =>
              completed.has(task.id),
            ).length;
            return (
              <button
                type="button"
                key={phase.id}
                className={`phase-nav-item ${activePhase === phase.id ? "is-active" : ""}`}
                onClick={() => onPhaseChange(phase.id)}
              >
                {phaseDone === phaseTasks.length && phaseTasks.length > 0 ? (
                  <CheckCircle2 size={18} />
                ) : (
                  <CircleDashed size={18} />
                )}
                <span>{phase.label}</span>
                <b>
                  {phaseDone}/{phaseTasks.length}
                </b>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-progress">
          <div className="sidebar-progress-copy">
            <span>總進度</span>
            <strong>
              {done}/{total}
            </strong>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="總任務完成進度"
            aria-valuemin="0"
            aria-valuemax={total}
            aria-valuenow={done}
          >
            <span style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
          </div>
          <small>{total ? Math.round((done / total) * 100) : 0}% complete</small>
        </div>
      </aside>
    </>
  );
}
