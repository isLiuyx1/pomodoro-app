import { useTaskContext } from '../contexts/TaskContext'

export default function ActiveTaskBadge() {
  const { state, setActiveTask } = useTaskContext()
  const activeTask = state.tasks.find(t => t.id === state.activeTaskId)

  if (!activeTask) return null

  return (
    <div className="active-task-badge">
      <span className="badge-label">Focusing on</span>
      <span className="badge-title">{activeTask.title}</span>
      <span className="badge-sessions">
        {activeTask.completedSessions}/{activeTask.estimatedSessions} sessions
      </span>
      <button className="btn-small" onClick={() => setActiveTask(null)}>
        Clear
      </button>
    </div>
  )
}
