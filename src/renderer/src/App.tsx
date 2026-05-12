import { useRef, useEffect } from 'react'
import { TimerProvider, useTimerContext } from './contexts/TimerContext'
import { TaskProvider, useTaskContext } from './contexts/TaskContext'
import { useSound } from './hooks/useSound'
import { usePersistence } from './hooks/usePersistence'
import Layout from './components/Layout'
import type { TimerState } from './types'

const timerStateRef: { current: TimerState | null } = { current: null }

function TimerCompleteHandler() {
  const { state, setOnComplete } = useTimerContext()
  const taskCtx = useTaskContext()
  const { playWorkEnd, playBreakEnd } = useSound()

  usePersistence()

  const taskRef = useRef(taskCtx)
  taskRef.current = taskCtx

  useEffect(() => {
    timerStateRef.current = state
  }, [state])

  useEffect(() => {
    setOnComplete(() => {
      const s = timerStateRef.current
      if (!s) return
      if (s.mode === 'work') {
        playWorkEnd()
        window.electronAPI.showNotification('Pomodoro', 'Work session complete! Take a break.')
        const { state: ts, incrementSession } = taskRef.current
        const activeTask = ts.tasks.find(t => t.id === ts.activeTaskId)
        if (activeTask) incrementSession(activeTask.id)
      } else {
        playBreakEnd()
        window.electronAPI.showNotification('Pomodoro', 'Break over! Time to focus.')
      }
    })
    return () => setOnComplete(null)
  }, [setOnComplete, playWorkEnd, playBreakEnd])

  return null
}

function AppInner() {
  return (
    <>
      <TimerCompleteHandler />
      <Layout />
    </>
  )
}

export default function App() {
  return (
    <TimerProvider>
      <TaskProvider>
        <AppInner />
      </TaskProvider>
    </TimerProvider>
  )
}
