// Shared inline SVG icons for the Overview dashboard. Keeping them in one
// place avoids pulling in an icon dependency.

const PATHS = {
  farms: (
    <>
      <path d="M3 21V9l9-6 9 6v12" />
      <path d="M3 21h18" />
      <path d="M9 21v-6h6v6" />
    </>
  ),
  crops: (
    <>
      <path d="M12 21v-7" />
      <path d="M12 14c0-3.3 2.7-6 6-6 0 3.3-2.7 6-6 6Z" />
      <path d="M12 17c0-3.3-2.7-6-6-6 0 3.3 2.7 6 6 6Z" />
    </>
  ),
  livestock: (
    <>
      <circle cx="6" cy="10" r="1.5" />
      <circle cx="10" cy="6.5" r="1.5" />
      <circle cx="15" cy="6.5" r="1.5" />
      <circle cx="19" cy="10" r="1.5" />
      <path d="M7 16.5c0-2.2 2.2-4 5-4s5 1.8 5 4c0 2-2 3.5-5 3.5s-5-1.5-5-3.5Z" />
    </>
  ),
  finance: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="2.5" />
      <path d="M3 10h18" />
      <circle cx="16.5" cy="14.5" r="1.1" />
    </>
  ),
  weather: (
    <>
      <path d="M17.5 19a4.5 4.5 0 0 0 .5-8.97A6 6 0 0 0 6.2 9.2 4.5 4.5 0 0 0 6.5 19Z" />
      <path d="M9 22v-1M13 22v-1M17 22v-1" />
    </>
  ),
  tasks: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m8 10 2 2 4-4" />
      <path d="M8 16h8" />
    </>
  ),
  inventory: (
    <>
      <path d="M21 8V7l-9-4-9 4v1" />
      <path d="M3 8v9l9 4 9-4V8" />
      <path d="M3 8l9 4 9-4" />
      <path d="M12 12v9" />
    </>
  ),
  activity: <path d="M3 12h4l2 6 4-12 2 6h6" />,
  alert: (
    <>
      <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
  harvest: (
    <>
      <path d="M12 22V8" />
      <path d="M12 8c0-2 1.5-3.5 3.5-3.5C15.5 6.5 14 8 12 8Z" />
      <path d="M12 8c0-2-1.5-3.5-3.5-3.5C8.5 6.5 10 8 12 8Z" />
      <path d="M12 14c0-2 1.5-3.5 3.5-3.5C15.5 12.5 14 14 12 14Z" />
      <path d="M12 14c0-2-1.5-3.5-3.5-3.5C8.5 12.5 10 14 12 14Z" />
    </>
  ),
  rain: (
    <>
      <path d="M17.5 15a4.5 4.5 0 0 0 .5-8.97A6 6 0 0 0 6.2 5.2 4.5 4.5 0 0 0 6.5 15Z" />
      <path d="M8 18v2M12 18v3M16 18v2" />
    </>
  ),
  soil: (
    <>
      <path d="M3 7h18M3 12h18M3 17h18" />
      <path d="M7 7v10M17 7v10" />
    </>
  ),
  wind: (
    <>
      <path d="M3 8h11a3 3 0 1 0-3-3" />
      <path d="M3 12h15a3 3 0 1 1-3 3" />
      <path d="M3 16h8a2.5 2.5 0 1 1-2.5 2.5" />
    </>
  ),
  humidity: <path d="M12 2.7 6.6 9a6.5 6.5 0 1 0 10.8 0Z" />,
  irrigation: (
    <>
      <path d="M12 2.7 6.6 9a6.5 6.5 0 1 0 10.8 0Z" />
      <path d="M9 13h6" />
    </>
  ),
  spraying: (
    <>
      <path d="M9 3h6l1 5H8l1-5Z" />
      <path d="M7 8h10v12a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8Z" />
      <path d="M17 5h3M18 8h2" />
    </>
  ),
  vaccination: (
    <>
      <path d="m14 3 7 7" />
      <path d="m17 6 3 3" />
      <path d="M12 8 4 16v4h4l8-8" />
      <path d="m9 11 4 4" />
    </>
  ),
  spray: (
    <>
      <path d="M9 3h6l1 5H8l1-5Z" />
      <path d="M7 8h10v12a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8Z" />
      <path d="M17 5h3M18 8h2" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M19.07 4.93l-1.41 1.41M6.34 17.66l-1.41 1.41" />
    </>
  ),
  cloud: <path d="M17.5 19a4.5 4.5 0 0 0 .5-8.97A6 6 0 0 0 6.2 9.2 4.5 4.5 0 0 0 6.5 19Z" />,
  check: <path d="m5 12 5 5L20 7" />,
  up: <path d="M12 19V5M5 12l7-7 7 7" />,
  down: <path d="M12 5v14M19 12l-7 7-7-7" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
}

export function DashboardIcon({ name, className = 'ov-icon' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name] ?? null}
    </svg>
  )
}
