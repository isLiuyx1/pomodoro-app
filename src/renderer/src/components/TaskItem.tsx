import { memo } from 'react'
import { useTaskContext } from '../contexts/TaskContext'
import type { Task } from '../types'

interface Props {
  task: Task
}

const TaskItem = memo(function TaskItem({ task }: Props) {
  const { toggleTask, deleteTask, setActiveTask, state } = useTaskContext()
  const isActive = state.activeTaskId === task.id

  return (
    <div className={`task-item ${task.completed ? 'task-completed' : ''} ${isActive ? 'task-active' : ''}`}>
      <button
        className={`checkbox ${task.completed ? 'checkbox-checked' : ''}`}
        onClick={() => toggleTask(task.id)}
      >
        {task.completed && (
          <svg width="12" height="12" viewBox="0 0 12 12">
            <path d="M2 6l3 3 5-6" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </button>
      <span className="task-title" onClick={() => setActiveTask(isActive ? null : task.id)}>
        {task.title}
      </span>
      <span className="task-sessions">{task.completedSessions}/{task.estimatedSessions}</span>
      <button className="btn-delete" onClick={() => deleteTask(task.id)}>
        <svg width="14" height="14" viewBox="0 0 14 14">
          <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
})

export default TaskItem
