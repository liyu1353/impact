# Impact

Track how productive each day is on an interactive calendar.

- **Today** is outlined — click it to log what you accomplished and rate the day's impact from 1 to 10.
- **Past days** are clickable and open a read-only view of that day's score and accomplishments.
- **Future days** are disabled.
- Day cells are shaded by score (sequential blue ramp; direction flips in dark mode so high impact always stands out from the surface).
- Data is stored in `localStorage` under `impact.days.v1`.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173. Append `?demo` to preview with sample data (in-memory only; used only when no real data exists).

## Stack

React 19 + TypeScript + Vite. No backend yet — persistence is local to the browser.
