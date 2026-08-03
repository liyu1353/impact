import { useEffect, useRef, useState } from 'react'
import { formatKey, type DayRecord } from './storage'

interface DayDialogProps {
  dayKey: string
  isToday: boolean
  record: DayRecord | undefined
  onSave: (record: DayRecord) => void
  onClose: () => void
}

export default function DayDialog({ dayKey, isToday, record, onSave, onClose }: DayDialogProps) {
  const [entries, setEntries] = useState<string[]>(record?.entries ?? [])
  const [draft, setDraft] = useState('')
  const [score, setScore] = useState<number | null>(record?.score ?? null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    dialogRef.current?.focus()
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function addEntry() {
    const text = draft.trim()
    if (!text) return
    setEntries((prev) => [...prev, text])
    setDraft('')
  }

  function removeEntry(index: number) {
    setEntries((prev) => prev.filter((_, i) => i !== index))
  }

  function handleSave() {
    if (score === null) return
    onSave({ score, entries })
  }

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-label={formatKey(dayKey)}
        ref={dialogRef}
        tabIndex={-1}
      >
        <div className="dialog-header">
          <h3>{formatKey(dayKey)}</h3>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        {isToday ? (
          <>
            <p className="dialog-hint">What did you get done today?</p>
            <ul className="entry-list">
              {entries.map((entry, i) => (
                <li key={i}>
                  <span>{entry}</span>
                  <button
                    className="remove-btn"
                    onClick={() => removeEntry(i)}
                    aria-label={`Remove "${entry}"`}
                  >
                    ×
                  </button>
                </li>
              ))}
              {entries.length === 0 && <li className="empty">Nothing added yet.</li>}
            </ul>
            <div className="entry-input-row">
              <input
                type="text"
                value={draft}
                placeholder="e.g. Shipped the report, went for a run…"
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addEntry()}
                autoFocus
              />
              <button className="add-btn" onClick={addEntry} disabled={!draft.trim()}>
                Add
              </button>
            </div>

            <p className="dialog-hint">How productive was today?</p>
            <div className="score-picker" role="radiogroup" aria-label="Impact score, 1 to 10">
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  role="radio"
                  aria-checked={score === n}
                  className={`score-btn${score === n ? ' selected' : ''}`}
                  style={
                    score === n
                      ? { background: `var(--score-${n})`, color: `var(--score-ink-${n})` }
                      : undefined
                  }
                  onClick={() => setScore(n)}
                >
                  {n}
                </button>
              ))}
            </div>

            <div className="dialog-actions">
              <button className="cancel-btn" onClick={onClose}>
                Cancel
              </button>
              <button className="save-btn" onClick={handleSave} disabled={score === null}>
                Save
              </button>
            </div>
          </>
        ) : (
          <>
            {record ? (
              <>
                <div className="view-score">
                  <span
                    className="score-badge"
                    style={{
                      background: `var(--score-${record.score})`,
                      color: `var(--score-ink-${record.score})`,
                    }}
                  >
                    {record.score}
                  </span>
                  <span className="view-score-label">impact out of 10</span>
                </div>
                <ul className="entry-list readonly">
                  {record.entries.map((entry, i) => (
                    <li key={i}>{entry}</li>
                  ))}
                  {record.entries.length === 0 && (
                    <li className="empty">No accomplishments were written down.</li>
                  )}
                </ul>
              </>
            ) : (
              <p className="empty">Nothing was logged on this day.</p>
            )}
          </>
        )}
      </div>
    </div>
  )
}
