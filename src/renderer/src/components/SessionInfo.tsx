import { useTimerContext } from '../contexts/TimerContext'

export default function SessionInfo() {
  const { state, settings } = useTimerContext()
  const current = (state.sessionsCompleted % settings.sessionsBeforeLongBreak) + 1

  return (
    <div className="session-info">
      <span>Session {current} / {settings.sessionsBeforeLongBreak}</span>
      <div className="session-dots">
        {Array.from({ length: settings.sessionsBeforeLongBreak }, (_, i) => (
          <span
            key={i}
            className={`dot ${i < state.sessionsCompleted % settings.sessionsBeforeLongBreak ? 'dot-filled' : ''} ${i === current - 1 ? 'dot-current' : ''}`}
          />
        ))}
      </div>
    </div>
  )
}
