import { dateKey, type DayLog } from './storage'

interface CalendarProps {
  year: number
  month: number
  log: DayLog
  todayKey: string
  onSelectDay: (key: string) => void
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function Calendar({ year, month, log, todayKey, onSelectDay }: CalendarProps) {
  const firstDay = new Date(year, month, 1)
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const leadingBlanks = firstDay.getDay()

  const cells: (number | null)[] = [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]
  while (cells.length % 7 !== 0) cells.push(null)

  return (
    <div className="calendar" role="grid">
      <div className="weekday-row">
        {WEEKDAYS.map((w) => (
          <div key={w} className="weekday">
            {w}
          </div>
        ))}
      </div>
      <div className="day-grid">
        {cells.map((day, i) => {
          if (day === null) return <div key={i} className="day-cell blank" />

          const key = dateKey(new Date(year, month, day))
          const record = log[key]
          const isToday = key === todayKey
          const isFuture = key > todayKey

          const classNames = ['day-cell']
          if (isToday) classNames.push('today')
          if (isFuture) classNames.push('future')
          if (record) classNames.push('scored')

          const label = record
            ? `${key}: impact ${record.score} of 10, ${record.entries.length} ${
                record.entries.length === 1 ? 'entry' : 'entries'
              }`
            : key

          return (
            <button
              key={i}
              className={classNames.join(' ')}
              disabled={isFuture}
              onClick={() => onSelectDay(key)}
              title={label}
              aria-label={label}
              style={
                record
                  ? {
                      background: `var(--score-${record.score})`,
                      color: `var(--score-ink-${record.score})`,
                    }
                  : undefined
              }
            >
              <span className="day-num">{day}</span>
              {record && <span className="day-score">{record.score}</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}
