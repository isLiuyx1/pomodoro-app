import TimerDisplay from './TimerDisplay'
import TimerControls from './TimerControls'
import ModeIndicator from './ModeIndicator'
import SessionInfo from './SessionInfo'

export default function MainPanel() {
  return (
    <main className="main-panel">
      <ModeIndicator />
      <TimerDisplay />
      <SessionInfo />
      <TimerControls />
    </main>
  )
}
