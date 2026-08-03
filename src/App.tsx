import { useMemo, useState } from 'react'
import Calendar from './Calendar'
import DayDialog from './DayDialog'
import { dateKey, loadLog, saveLog, type DayLog, type DayRecord } from './storage'

/* ?demo seeds sample days in memory only — nothing is written until the user saves. */
function demoLog(): DayLog {
  const log: DayLog = {}
  const samples = ['Deep work session', 'Cleared the inbox', 'Shipped a feature', 'Went for a run']
  for (let i = 1; i <= 21; i++) {
    if (i % 5 === 0) continue
    const d = new Date()
    d.setDate(d.getDate() - i)
    log[dateKey(d)] = {
      score: ((i * 7) % 10) + 1,
      entries: samples.slice(0, (i % samples.length) + 1),
    }
  }
  return log
}

export default function App() {
  const [log, setLog] = useState<DayLog>(() => {
    const stored = loadLog()
    if (new URLSearchParams(location.search).has('demo') && Object.keys(stored).length === 0) {
      return demoLog()
    }
    return stored
  })
  const today = new Date()
  const todayKey = dateKey(today)

  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() })
  const [selectedKey, setSelectedKey] = useState<string | null>(null)

  const monthLabel = useMemo(
    () =>
      new Date(view.year, view.month, 1).toLocaleDateString(undefined, {
        month: 'long',
        year: 'numeric',
      }),
    [view],
  )

  function shiftMonth(delta: number) {
    setView(({ year, month }) => {
      const d = new Date(year, month + delta, 1)
      return { year: d.getFullYear(), month: d.getMonth() }
    })
  }

  function goToday() {
    setView({ year: today.getFullYear(), month: today.getMonth() })
  }

  function handleSave(record: DayRecord) {
    const next = { ...log, [todayKey]: record }
    setLog(next)
    saveLog(next)
    setSelectedKey(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Impact</h1>
        <p className="tagline">How much did each day count?</p>
      </header>

      <div className="month-bar">
        <button className="nav-btn" onClick={() => shiftMonth(-1)} aria-label="Previous month">
          ‹
        </button>
        <h2 className="month-label">{monthLabel}</h2>
        <button className="nav-btn" onClick={() => shiftMonth(1)} aria-label="Next month">
          ›
        </button>
        <button className="today-btn" onClick={goToday}>
          Today
        </button>
      </div>

      <Calendar
        year={view.year}
        month={view.month}
        log={log}
        todayKey={todayKey}
        onSelectDay={setSelectedKey}
      />

      <div className="legend" aria-hidden="true">
        <span className="legend-label">Impact</span>
        <span className="legend-num">1</span>
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="legend-swatch" style={{ background: `var(--score-${i + 1})` }} />
        ))}
        <span className="legend-num">10</span>
      </div>

      {selectedKey && (
        <DayDialog
          dayKey={selectedKey}
          isToday={selectedKey === todayKey}
          record={log[selectedKey]}
          onSave={handleSave}
          onClose={() => setSelectedKey(null)}
        />
      )}
    </div>
  )
}
