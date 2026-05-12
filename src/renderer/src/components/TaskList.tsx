import { useTaskContext } from '../contexts/TaskContext'
import TaskItem from './TaskItem'

export default function TaskList() {
  const { state } = useTaskContext()
  const incomplete = state.tasks.filter(t => !t.completed)
  const completed = state.tasks.filter(t => t.completed)

  if (state.tasks.length === 0) {
    return (
      <div className="task-list-empty">
        <p>No tasks yet. Add one to get started.</p>
      </div>
    )
  }

  return (
    <div className="task-list">
      {incomplete.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
      {completed.length > 0 && (
        <>
          <div className="task-divider">Completed ({completed.length})</div>
          {completed.map(task => (
            <TaskItem key={task.id} task={task} />
          ))}
        </>
      )}
    </div>
  )
}
