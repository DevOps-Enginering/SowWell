import { NavLink, Outlet } from 'react-router'
import { useAuth } from '../auth/useAuth'
import { Brand } from '../components/Brand'
import './HomePage.css'

// Inline SVG icons keep the sidebar dependency-free.
function OverviewIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  )
}

function FarmsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21V9l9-6 9 6v12" />
      <path d="M3 21h18" />
      <path d="M9 21v-6h6v6" />
    </svg>
  )
}

function CropsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21v-7" />
      <path d="M12 14c0-3.3 2.7-6 6-6 0 3.3-2.7 6-6 6Z" />
      <path d="M12 17c0-3.3-2.7-6-6-6 0 3.3 2.7 6 6 6Z" />
    </svg>
  )
}

function LivestockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="6" cy="10" r="1.5" />
      <circle cx="10" cy="6.5" r="1.5" />
      <circle cx="15" cy="6.5" r="1.5" />
      <circle cx="19" cy="10" r="1.5" />
      <path d="M7 16.5c0-2.2 2.2-4 5-4s5 1.8 5 4c0 2-2 3.5-5 3.5s-5-1.5-5-3.5Z" />
    </svg>
  )
}

function InventoryIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 8V7l-9-4-9 4v1" />
      <path d="M3 8v9l9 4 9-4V8" />
      <path d="M3 8l9 4 9-4" />
      <path d="M12 12v9" />
    </svg>
  )
}

function FinanceIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="6" width="18" height="13" rx="2.5" />
      <path d="M3 10h18" />
      <circle cx="16.5" cy="14.5" r="1.1" />
    </svg>
  )
}

function ReportsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19V9" />
      <path d="M10 19V5" />
      <path d="M16 19v-6" />
      <path d="M3 21h18" />
    </svg>
  )
}

function SettingsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  )
}

// Sidebar sections for the farm dashboard. Order matches the requested menu.
const NAV_ITEMS = [
  { to: '/', label: 'Overview', end: true, icon: <OverviewIcon /> },
  { to: '/farms', label: 'Farms & Fields', icon: <FarmsIcon /> },
  { to: '/crops', label: 'Crop Management', icon: <CropsIcon /> },
  { to: '/livestock', label: 'Livestock Management', icon: <LivestockIcon /> },
  { to: '/inventory', label: 'Inventory', icon: <InventoryIcon /> },
  { to: '/finance', label: 'Finance & Expenses', icon: <FinanceIcon /> },
  { to: '/reports', label: 'Reports & Analytics', icon: <ReportsIcon /> },
  { to: '/settings', label: 'Settings', icon: <SettingsIcon /> },
]

// Shared dashboard shell: header, section navigation, and routed content.
export function HomePage() {
  const { user, logout } = useAuth()

  if (!user) {
    return null
  }

  return (
    <div className="app-shell home">
      <header className="app-header">
        <Brand />

        <div className="header-actions">
          <span className="user-chip">
            <span className="avatar" aria-hidden="true">
              {user.username.slice(0, 2).toUpperCase()}
            </span>
            {user.username}
          </span>
          <button type="button" className="btn btn-ghost" onClick={logout}>
            Sign out
          </button>
        </div>
      </header>

      <div className="home-body">
        <aside className="home-sidebar">
          <nav className="home-nav-list" aria-label="Dashboard sections">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                // `.active` lets CSS highlight the current section.
                className={({ isActive }) =>
                  isActive ? 'home-nav-link active' : 'home-nav-link'
                }
              >
                <span className="home-nav-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="home-nav-label">{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </aside>

        <div className="home-content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
