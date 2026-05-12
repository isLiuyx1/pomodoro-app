import { useTimerContext } from '../contexts/TimerContext'

export default function ModeIndicator() {
  const { state } = useTimerContext()
  const isWork = state.mode === 'work'

  return (
    <div className={`mode-indicator ${isWork ? 'mode-work' : 'mode-break'}`}>
      {isWork ? 'FOCUS' : 'BREAK'}
    </div>
  )
}
