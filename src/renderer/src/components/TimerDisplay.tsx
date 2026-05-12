import { useTimerContext } from '../contexts/TimerContext'

const RADIUS = 140
const STROKE = 8
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

export default function TimerDisplay() {
  const { state } = useTimerContext()
  const progress = 1 - state.timeRemaining / state.totalDuration
  const offset = CIRCUMFERENCE * (1 - progress)

  return (
    <div className="timer-display">
      <svg width="320" height="320" viewBox="0 0 320 320">
        <circle
          cx="160"
          cy="160"
          r={RADIUS}
          fill="none"
          stroke="var(--color-surface)"
          strokeWidth={STROKE}
        />
        <circle
          cx="160"
          cy="160"
          r={RADIUS}
          fill="none"
          stroke={state.mode === 'work' ? 'var(--color-primary)' : 'var(--color-secondary)'}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          transform="rotate(-90 160 160)"
          style={{ transition: 'stroke-dashoffset 0.3s linear' }}
        />
      </svg>
      <div className="timer-text">
        <span className="timer-time">{formatTime(state.timeRemaining)}</span>
        <span className="timer-state">
          {state.isRunning ? (state.mode === 'work' ? 'Focusing' : 'Break') : 'Paused'}
        </span>
      </div>
    </div>
  )
}
