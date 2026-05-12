import ActiveTaskBadge from './ActiveTaskBadge'
import AddTaskForm from './AddTaskForm'
import TaskList from './TaskList'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Tasks</h2>
      <ActiveTaskBadge />
      <AddTaskForm />
      <TaskList />
    </aside>
  )
}
