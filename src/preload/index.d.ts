import type { ElectronAPI } from '../renderer/src/types'

declare global {
  interface Window {
    electronAPI: ElectronAPI
  }
}
