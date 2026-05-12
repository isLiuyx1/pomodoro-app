import { app } from 'electron'
import * as fs from 'fs'
import * as path from 'path'
import type { PersistedData, TimerSettings, Task } from '../renderer/src/types'

const defaultSettings: TimerSettings = {
  workDuration: 25,
  breakDuration: 5,
  longBreakDuration: 15,
  sessionsBeforeLongBreak: 4,
}

const defaultData: PersistedData = {
  tasks: [],
  settings: defaultSettings,
  dailyHistory: [],
}

function getStorePath(): string {
  const userDataPath = app.getPath('userData')
  return path.join(userDataPath, 'pomodoro-data.json')
}

export function readStore(): PersistedData {
  try {
    const filePath = getStorePath()
    if (!fs.existsSync(filePath)) {
      return { ...defaultData, settings: { ...defaultSettings } }
    }
    const raw = fs.readFileSync(filePath, 'utf-8')
    const data = JSON.parse(raw) as PersistedData
    return {
      ...defaultData,
      ...data,
      settings: { ...defaultSettings, ...data.settings },
      tasks: data.tasks ?? [],
      dailyHistory: data.dailyHistory ?? [],
    }
  } catch {
    return { ...defaultData, settings: { ...defaultSettings } }
  }
}

export function writeStore(data: PersistedData): void {
  const filePath = getStorePath()
  const dir = path.dirname(filePath)
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8')
}
