import { useEffect, useRef } from 'react'
import { useTimerContext } from '../contexts/TimerContext'
import { useTaskContext } from '../contexts/TaskContext'

export function usePersistence() {
  const { state: timerState, settings, updateSettings } = useTimerContext()
  const { state: taskState, loadTasks } = useTaskContext()
  const loadedRef = useRef(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Hydrate on mount
  useEffect(() => {
    if (loadedRef.current) return
    loadedRef.current = true

    window.electronAPI.getStore().then(data => {
      if (data.settings) {
        updateSettings(data.settings)
      }
      if (data.tasks) {
        loadTasks(data.tasks)
      }
    })
  }, [updateSettings, loadTasks])

  // Persist tasks on change (debounced)
  useEffect(() => {
    if (!loadedRef.current) return
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      window.electronAPI.setStore({ tasks: taskState.tasks })
    }, 500)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [taskState.tasks])

  // Persist settings on change (debounced)
  useEffect(() => {
    if (!loadedRef.current) return
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      window.electronAPI.setStore({ settings })
    }, 500)
  }, [settings])
}
