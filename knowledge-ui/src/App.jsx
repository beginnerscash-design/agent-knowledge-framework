import {
  AlertTriangle,
  CheckCircle2,
  Menu,
  RotateCcw,
  Search,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import knowledgeDocuments from "./generated/knowledge.json";
import { phases, tasks } from "./data/tasks";
import { Sidebar } from "./components/Sidebar";
import { TaskCard } from "./components/TaskCard";
import { TaskDetail } from "./components/TaskDetail";

const STORAGE_KEY = "agent-knowledge-task-progress-v1";

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

function readHash() {
  const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  return {
    taskId: params.get("task"),
    documentId: params.get("doc"),
  };
}

export default function App() {
  const initialHash = readHash();
  const [completed, setCompleted] = useState(readProgress);
  const [activePhase, setActivePhase] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [activeTaskId, setActiveTaskId] = useState(initialHash.taskId);
  const [activeDocumentId, setActiveDocumentId] = useState(
    initialHash.documentId,
  );
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  const documentById = useMemo(
    () =>
      new Map(
        knowledgeDocuments.map((document) => [document.id, document]),
      ),
    [],
  );
  const phaseById = useMemo(
    () => new Map(phases.map((phase) => [phase.id, phase])),
    [],
  );
  const activeTask = tasks.find((task) => task.id === activeTaskId) ?? null;
  const activeDocuments = activeTask
    ? activeTask.sourceIds
        .map((id) => documentById.get(id))
        .filter(Boolean)
    : [];

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]));
  }, [completed]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = readHash();
      setActiveTaskId(hash.taskId);
      setActiveDocumentId(hash.documentId);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveTaskId(null);
        setActiveDocumentId(null);
        history.replaceState(null, "", window.location.pathname);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleTask = useCallback((taskId) => {
    setCompleted((current) => {
      const next = new Set(current);
      if (next.has(taskId)) {
        next.delete(taskId);
      } else {
        next.add(taskId);
      }
      return next;
    });
  }, []);

  const openTask = useCallback(
    (task) => {
      const firstDocumentId = task.sourceIds.find((id) => documentById.has(id));
      setActiveTaskId(task.id);
      setActiveDocumentId(firstDocumentId ?? null);
      const params = new URLSearchParams({ task: task.id });
      if (firstDocumentId) {
        params.set("doc", firstDocumentId);
      }
      window.location.hash = params.toString();
    },
    [documentById],
  );

  const closeTask = useCallback(() => {
    setActiveTaskId(null);
    setActiveDocumentId(null);
    history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}`,
    );
  }, []);

  const selectDocument = useCallback(
    (documentId) => {
      setActiveDocumentId(documentId);
      if (activeTaskId) {
        const params = new URLSearchParams({
          task: activeTaskId,
          doc: documentId,
        });
        history.replaceState(null, "", `#${params.toString()}`);
      }
    },
    [activeTaskId],
  );

  const filteredTasks = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("zh-Hant");
    return tasks.filter((task) => {
      if (activePhase !== "all" && task.phase !== activePhase) {
        return false;
      }
      if (statusFilter === "open" && completed.has(task.id)) {
        return false;
      }
      if (statusFilter === "done" && !completed.has(task.id)) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      const sourceText = task.sourceIds
        .map((id) => documentById.get(id))
        .filter(Boolean)
        .map(
          (document) =>
            `${document.title} ${document.source} ${document.topics.join(" ")}`,
        )
        .join(" ");
      return [
        task.title,
        task.summary,
        task.deliverable,
        sourceText,
      ]
        .join(" ")
        .toLocaleLowerCase("zh-Hant")
        .includes(normalizedQuery);
    });
  }, [
    activePhase,
    completed,
    documentById,
    query,
    statusFilter,
  ]);

  const visiblePhases = phases.filter((phase) =>
    filteredTasks.some((task) => task.phase === phase.id),
  );
  const completedCount = completed.size;
  const completionPercent = Math.round(
    (completedCount / Math.max(tasks.length, 1)) * 100,
  );

  const handlePhaseChange = (phaseId) => {
    setActivePhase(phaseId);
    setMobileNavOpen(false);
  };

  const resetProgress = () => {
    setCompleted(new Set());
    setResetDialogOpen(false);
  };

  return (
    <div className="app-shell">
      <Sidebar
        phases={phases}
        tasks={tasks}
        completed={completed}
        activePhase={activePhase}
        onPhaseChange={handlePhaseChange}
        mobileOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />

      <main className="main-content">
        <header className="topbar">
          <button
            type="button"
            className="icon-button mobile-menu"
            aria-label="開啟導覽"
            title="開啟導覽"
            onClick={() => setMobileNavOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="page-heading">
            <span>Agent Development Knowledge</span>
            <h1>Agent 開發任務板</h1>
          </div>
          <div className="header-progress">
            <CheckCircle2 size={18} />
            <div>
              <strong>{completionPercent}%</strong>
              <span>
                {completedCount}/{tasks.length} 完成
              </span>
            </div>
          </div>
        </header>

        <section className="toolbar" aria-label="任務篩選">
          <label className="search-field">
            <Search size={18} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜尋任務或來源"
              aria-label="搜尋任務或來源"
            />
          </label>
          <div className="status-segment" role="group" aria-label="完成狀態">
            {[
              ["all", "全部"],
              ["open", "未完成"],
              ["done", "已完成"],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={statusFilter === value ? "is-active" : ""}
                aria-pressed={statusFilter === value}
                onClick={() => setStatusFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="icon-button reset-button"
            aria-label="重設完成進度"
            title="重設完成進度"
            onClick={() => setResetDialogOpen(true)}
            disabled={completedCount === 0}
          >
            <RotateCcw size={18} />
          </button>
        </section>

        <div className="results-summary">
          <strong>
            {activePhase === "all"
              ? "全部階段"
              : phaseById.get(activePhase)?.label}
          </strong>
          <span>
            {filteredTasks.length} 張任務卡 · {knowledgeDocuments.length} 份知識內容
          </span>
        </div>

        <div className="task-board">
          {visiblePhases.map((phase) => {
            const phaseTasks = filteredTasks.filter(
              (task) => task.phase === phase.id,
            );
            return (
              <section className="phase-section" key={phase.id}>
                <header className="phase-section-header">
                  <div>
                    <span>{phase.shortLabel}</span>
                    <h2>{phase.label}</h2>
                  </div>
                  <p>{phase.description}</p>
                </header>
                <div className="task-grid">
                  {phaseTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      phase={phase}
                      completed={completed.has(task.id)}
                      sourceCount={
                        task.sourceIds.filter((id) => documentById.has(id))
                          .length
                      }
                      onToggle={toggleTask}
                      onOpen={() => openTask(task)}
                    />
                  ))}
                </div>
              </section>
            );
          })}

          {filteredTasks.length === 0 && (
            <div className="empty-state">
              <Search size={24} />
              <strong>沒有符合條件的任務</strong>
              <span>調整搜尋或完成狀態篩選。</span>
            </div>
          )}
        </div>
      </main>

      {activeTask && (
        <TaskDetail
          task={activeTask}
          phase={phaseById.get(activeTask.phase)}
          documents={activeDocuments}
          activeDocumentId={activeDocumentId}
          completed={completed.has(activeTask.id)}
          onSelectDocument={selectDocument}
          onToggle={toggleTask}
          onClose={closeTask}
        />
      )}

      {resetDialogOpen && (
        <div className="confirm-layer">
          <button
            type="button"
            className="confirm-scrim"
            aria-label="取消重設進度"
            onClick={() => setResetDialogOpen(false)}
          />
          <section
            className="confirm-dialog"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="reset-dialog-title"
            aria-describedby="reset-dialog-description"
          >
            <div className="confirm-icon" aria-hidden="true">
              <AlertTriangle size={22} />
            </div>
            <div>
              <h2 id="reset-dialog-title">清除完成進度？</h2>
              <p id="reset-dialog-description">
                所有任務會回到未完成，知識內容不受影響。
              </p>
            </div>
            <div className="confirm-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setResetDialogOpen(false)}
              >
                取消
              </button>
              <button
                type="button"
                className="danger-button"
                onClick={resetProgress}
              >
                清除進度
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
