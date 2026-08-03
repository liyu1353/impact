export interface DayRecord {
  score: number
  entries: string[]
}

export type DayLog = Record<string, DayRecord>

const STORAGE_KEY = 'impact.days.v1'

export function loadLog(): DayLog {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as DayLog) : {}
  } catch {
    return {}
  }
}

export function saveLog(log: DayLog): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(log))
}

/** Local-timezone YYYY-MM-DD key for a date. */
export function dateKey(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function formatKey(key: string): string {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
