import { app, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { readStore, writeStore } from './store'
import { showNotification } from './notifications'
import type { PersistedData } from '../renderer/src/types'

let mainWindow: BrowserWindow | null = null

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 960,
    height: 640,
    minWidth: 800,
    minHeight: 560,
    backgroundColor: '#0f0f14',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  if (process.env.ELECTRON_RENDERER_URL) {
    mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL)
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.setAppUserModelId('com.pomodoro.app')

app.whenReady().then(() => {
  createWindow()

  ipcMain.handle('show-notification', (_e, title: string, body: string) => {
    showNotification(title, body)
  })

  ipcMain.handle('store:get', () => {
    return readStore()
  })

  ipcMain.handle('store:set', (_e, data: Partial<PersistedData>) => {
    const current = readStore()
    const merged: PersistedData = {
      ...current,
      ...data,
      settings: data.settings ? { ...current.settings, ...data.settings } : current.settings,
      tasks: data.tasks ?? current.tasks,
      dailyHistory: data.dailyHistory ?? current.dailyHistory,
    }
    writeStore(merged)
  })

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  app.quit()
})
