import { useState } from 'react'
import { useTaskContext } from '../contexts/TaskContext'

export default function AddTaskForm() {
  const [title, setTitle] = useState('')
  const { addTask } = useTaskContext()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    addTask(trimmed)
    setTitle('')
  }

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="input"
        placeholder="Add a task..."
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button type="submit" className="btn btn-small" disabled={!title.trim()}>
        +
      </button>
    </form>
  )
}
