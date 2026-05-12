export type TimerMode = 'work' | 'break'

export interface TimerState {
  mode: TimerMode
  timeRemaining: number
  isRunning: boolean
  startTimestamp: number | null
  elapsedBeforePause: number
  totalDuration: number
  sessionsCompleted: number
}

export interface TimerSettings {
  workDuration: number
  breakDuration: number
  longBreakDuration: number
  sessionsBeforeLongBreak: number
}

export interface Task {
  id: string
  title: string
  completed: boolean
  createdAt: number
  completedSessions: number
  estimatedSessions: number
}

export interface TaskState {
  tasks: Task[]
  activeTaskId: string | null
}

export interface DailyRecord {
  date: string
  completedSessions: number
}

export interface PersistedData {
  tasks: Task[]
  settings: TimerSettings
  dailyHistory: DailyRecord[]
}

export interface ElectronAPI {
  showNotification: (title: string, body: string) => Promise<void>
  getStore: () => Promise<PersistedData>
  setStore: (data: Partial<PersistedData>) => Promise<void>
}
