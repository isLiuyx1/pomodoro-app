import { createContext, useContext, useReducer, useCallback, useRef, useEffect, useState } from 'react'
import type { TimerState, TimerSettings, TimerMode } from '../types'

const defaultSettings: TimerSettings = {
  workDuration: 25,
  breakDuration: 5,
  longBreakDuration: 15,
  sessionsBeforeLongBreak: 4,
}

const initialState: TimerState = {
  mode: 'work',
  timeRemaining: defaultSettings.workDuration * 60,
  isRunning: false,
  startTimestamp: null,
  elapsedBeforePause: 0,
  totalDuration: defaultSettings.workDuration * 60,
  sessionsCompleted: 0,
}

type TimerAction =
  | { type: 'START' }
  | { type: 'PAUSE' }
  | { type: 'RESET' }
  | { type: 'SKIP'; nextMode: TimerMode; totalDuration: number }
  | { type: 'TICK'; timeRemaining: number }
  | { type: 'COMPLETE'; nextMode: TimerMode; totalDuration: number }
  | { type: 'SET_SETTINGS'; settings: TimerSettings }

function timerReducer(state: TimerState, action: TimerAction): TimerState {
  switch (action.type) {
    case 'START':
      return {
        ...state,
        isRunning: true,
        startTimestamp: Date.now(),
        elapsedBeforePause: state.totalDuration - state.timeRemaining,
      }
    case 'PAUSE':
      return {
        ...state,
        isRunning: false,
        startTimestamp: null,
        elapsedBeforePause: state.totalDuration - state.timeRemaining,
      }
    case 'RESET':
      return {
        ...state,
        isRunning: false,
        startTimestamp: null,
        elapsedBeforePause: 0,
        timeRemaining: state.totalDuration,
      }
    case 'SKIP':
      return {
        ...state,
        isRunning: false,
        startTimestamp: null,
        elapsedBeforePause: 0,
        timeRemaining: action.totalDuration,
        mode: action.nextMode,
        totalDuration: action.totalDuration,
        sessionsCompleted:
          state.mode === 'work' ? state.sessionsCompleted + 1 : state.sessionsCompleted,
      }
    case 'TICK':
      return { ...state, timeRemaining: action.timeRemaining }
    case 'COMPLETE': {
      const newSessions =
        state.mode === 'work' ? state.sessionsCompleted + 1 : state.sessionsCompleted
      return {
        ...state,
        mode: action.nextMode,
        timeRemaining: action.totalDuration,
        totalDuration: action.totalDuration,
        isRunning: false,
        startTimestamp: null,
        elapsedBeforePause: 0,
        sessionsCompleted: newSessions,
      }
    }
    case 'SET_SETTINGS':
      return {
        ...state,
        totalDuration: action.settings.workDuration * 60,
        timeRemaining: action.settings.workDuration * 60,
        elapsedBeforePause: 0,
        isRunning: false,
        startTimestamp: null,
        mode: 'work',
      }
    default:
      return state
  }
}

interface TimerContextValue {
  state: TimerState
  settings: TimerSettings
  start: () => void
  pause: () => void
  reset: () => void
  skip: () => void
  updateSettings: (settings: TimerSettings) => void
  setOnComplete: (fn: (() => void) | null) => void
}

const TimerContext = createContext<TimerContextValue | null>(null)

export function TimerProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(timerReducer, initialState)
  const [settings, setSettings] = useState<TimerSettings>(defaultSettings)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const stateRef = useRef(state)
  stateRef.current = state

  const onCompleteRef = useRef<(() => void) | null>(null)

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const getNextMode = useCallback(
    (mode: TimerMode, sessions: number): { nextMode: TimerMode; duration: number } => {
      if (mode === 'work') {
        const newSessions = sessions + 1
        const isLongBreak = newSessions % settings.sessionsBeforeLongBreak === 0
        return {
          nextMode: 'break',
          duration: (isLongBreak ? settings.longBreakDuration : settings.breakDuration) * 60,
        }
      }
      return { nextMode: 'work', duration: settings.workDuration * 60 }
    },
    [settings]
  )

  useEffect(() => {
    if (state.isRunning && state.startTimestamp !== null) {
      intervalRef.current = setInterval(() => {
        const s = stateRef.current
        const elapsed = Math.floor((Date.now() - s.startTimestamp!) / 1000)
        const remaining = Math.max(0, s.totalDuration - s.elapsedBeforePause - elapsed)
        dispatch({ type: 'TICK', timeRemaining: remaining })

        if (remaining <= 0) {
          clearTimer()
          const { nextMode, duration } = getNextMode(s.mode, s.sessionsCompleted)
          dispatch({ type: 'COMPLETE', nextMode, totalDuration: duration })
          onCompleteRef.current?.()
        }
      }, 200)
    } else {
      clearTimer()
    }
    return clearTimer
  }, [state.isRunning, state.startTimestamp, state.totalDuration, state.elapsedBeforePause, clearTimer, getNextMode])

  const start = useCallback(() => dispatch({ type: 'START' }), [])
  const pause = useCallback(() => dispatch({ type: 'PAUSE' }), [])

  const reset = useCallback(() => {
    clearTimer()
    dispatch({ type: 'RESET' })
  }, [clearTimer])

  const skip = useCallback(() => {
    clearTimer()
    const { nextMode, duration } = getNextMode(stateRef.current.mode, stateRef.current.sessionsCompleted)
    dispatch({ type: 'SKIP', nextMode, totalDuration: duration })
  }, [clearTimer, getNextMode])

  const updateSettings = useCallback((newSettings: TimerSettings) => {
    setSettings(newSettings)
    dispatch({ type: 'SET_SETTINGS', settings: newSettings })
  }, [])

  const setOnComplete = useCallback((fn: (() => void) | null) => {
    onCompleteRef.current = fn
  }, [])

  return (
    <TimerContext.Provider value={{ state, settings, start, pause, reset, skip, updateSettings, setOnComplete }}>
      {children}
    </TimerContext.Provider>
  )
}

export function useTimerContext() {
  const ctx = useContext(TimerContext)
  if (!ctx) throw new Error('useTimerContext must be used within TimerProvider')
  return ctx
}
