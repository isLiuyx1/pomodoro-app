import { contextBridge, ipcRenderer } from 'electron'
import type { ElectronAPI, PersistedData } from '../renderer/src/types'

contextBridge.exposeInMainWorld('electronAPI', {
  showNotification: (title: string, body: string): Promise<void> =>
    ipcRenderer.invoke('show-notification', title, body),

  getStore: (): Promise<PersistedData> =>
    ipcRenderer.invoke('store:get'),

  setStore: (data: Partial<PersistedData>): Promise<void> =>
    ipcRenderer.invoke('store:set', data),
} satisfies ElectronAPI)
