import { createContext, useContext, useReducer, useCallback } from 'react'
import type { Task, TaskState } from '../types'

const initialState: TaskState = {
  tasks: [],
  activeTaskId: null,
}

type TaskAction =
  | { type: 'ADD_TASK'; title: string }
  | { type: 'TOGGLE_TASK'; id: string }
  | { type: 'DELETE_TASK'; id: string }
  | { type: 'SET_ACTIVE_TASK'; id: string | null }
  | { type: 'INCREMENT_SESSION'; id: string }
  | { type: 'LOAD_TASKS'; tasks: Task[] }

function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'ADD_TASK': {
      const task: Task = {
        id: crypto.randomUUID(),
        title: action.title,
        completed: false,
        createdAt: Date.now(),
        completedSessions: 0,
        estimatedSessions: 4,
      }
      return { ...state, tasks: [...state.tasks, task] }
    }
    case 'TOGGLE_TASK': {
      const tasks = state.tasks.map(t =>
        t.id === action.id ? { ...t, completed: !t.completed } : t
      )
      return { ...state, tasks }
    }
    case 'DELETE_TASK': {
      const tasks = state.tasks.filter(t => t.id !== action.id)
      const activeTaskId = state.activeTaskId === action.id ? null : state.activeTaskId
      return { ...state, tasks, activeTaskId }
    }
    case 'SET_ACTIVE_TASK':
      return { ...state, activeTaskId: action.id }
    case 'INCREMENT_SESSION': {
      const tasks = state.tasks.map(t =>
        t.id === action.id ? { ...t, completedSessions: t.completedSessions + 1 } : t
      )
      return { ...state, tasks }
    }
    case 'LOAD_TASKS':
      return { ...state, tasks: action.tasks }
    default:
      return state
  }
}

interface TaskContextValue {
  state: TaskState
  addTask: (title: string) => void
  toggleTask: (id: string) => void
  deleteTask: (id: string) => void
  setActiveTask: (id: string | null) => void
  incrementSession: (id: string) => void
  loadTasks: (tasks: Task[]) => void
}

const TaskContext = createContext<TaskContextValue | null>(null)

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(taskReducer, initialState)

  const addTask = useCallback((title: string) => dispatch({ type: 'ADD_TASK', title }), [])
  const toggleTask = useCallback((id: string) => dispatch({ type: 'TOGGLE_TASK', id }), [])
  const deleteTask = useCallback((id: string) => dispatch({ type: 'DELETE_TASK', id }), [])
  const setActiveTask = useCallback((id: string | null) => dispatch({ type: 'SET_ACTIVE_TASK', id }), [])
  const incrementSession = useCallback((id: string) => dispatch({ type: 'INCREMENT_SESSION', id }), [])
  const loadTasks = useCallback((tasks: Task[]) => dispatch({ type: 'LOAD_TASKS', tasks }), [])

  return (
    <TaskContext.Provider value={{ state, addTask, toggleTask, deleteTask, setActiveTask, incrementSession, loadTasks }}>
      {children}
    </TaskContext.Provider>
  )
}

export function useTaskContext() {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTaskContext must be used within TaskProvider')
  return ctx
}
