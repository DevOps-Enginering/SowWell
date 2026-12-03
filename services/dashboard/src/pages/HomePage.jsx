import { NavLink, Outlet } from 'react-router'
import { useAuth } from '../auth/useAuth'
import { Brand } from '../components/Brand'
import './HomePage.css'

// Sidebar sections for the farm dashboard. Order matches the requested menu.
const NAV_ITEMS = [
  { to: '/', label: 'Overview', end: true },
  { to: '/farms', label: 'Farms & Fields' },
  { to: '/crops', label: 'Crop Management' },
  { to: '/livestock', label: 'Livestock Management' },
  { to: '/inventory', label: 'Inventory' },
  { to: '/finance', label: 'Finance & Expenses' },
  { to: '/reports', label: 'Reports & Analytics' },
  { to: '/settings', label: 'Settings' },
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
                {item.label}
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
