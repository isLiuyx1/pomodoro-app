import { useTimerContext } from '../contexts/TimerContext'

export default function TimerControls() {
  const { state, start, pause, reset, skip } = useTimerContext()

  return (
    <div className="timer-controls">
      {!state.isRunning ? (
        <button className="btn btn-primary" onClick={start}>
          {state.timeRemaining === state.totalDuration ? 'Start' : 'Resume'}
        </button>
      ) : (
        <button className="btn btn-pause" onClick={pause}>
          Pause
        </button>
      )}
      <button className="btn btn-ghost" onClick={reset}>
        Reset
      </button>
      <button className="btn btn-ghost" onClick={skip}>
        Skip
      </button>
    </div>
  )
}
