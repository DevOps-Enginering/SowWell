import { useAuth } from '../auth/useAuth'
import { Brand } from '../components/Brand'
import { API_BASE_URL } from '../lib/api'

function getInitials(name) {
  if (!name) {
    return '?'
  }

  const parts = name.trim().split(/\s+/)

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function DashboardPage() {
  const { user, error, logout, refreshUser } = useAuth()

  if (!user) {
    return null
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <Brand />

        <div className="header-actions">
          <span className="status-pill">
            <span className="dot" aria-hidden="true" />
            API connected
          </span>
          <span className="user-chip">
            <span className="avatar" aria-hidden="true">
              {getInitials(user.username)}
            </span>
            {user.username}
          </span>
          <button type="button" className="btn btn-ghost" onClick={logout}>
            Sign out
          </button>
        </div>
      </header>

      <main className="app-main">
        <div className="page-heading">
          <div>
            <p className="eyebrow">Account overview</p>
            <h1>Welcome back, {user.username}</h1>
            <p className="muted">
              You are signed in to your SowWell account through the API.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => refreshUser()}
          >
            Refresh account
          </button>
        </div>

        {error ? (
          <p className="alert" role="alert">
            {error.message}
          </p>
        ) : null}

        <section className="stat-grid" aria-label="Account summary">
          <article className="card">
            <p className="card-label">Username</p>
            <p className="card-value">{user.username}</p>
          </article>

          <article className="card">
            <p className="card-label">Email</p>
            <p className="card-value small">{user.email}</p>
          </article>

          <article className="card">
            <p className="card-label">Account ID</p>
            <p className="card-value">#{user.id}</p>
          </article>
        </section>

        <section className="card panel">
          <h2>Session details</h2>
          <dl className="detail-list">
            <div>
              <dt>Signed in as</dt>
              <dd>{user.username}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{user.email}</dd>
            </div>
            <div>
              <dt>Authentication</dt>
              <dd>JWT access &amp; refresh tokens</dd>
            </div>
            <div>
              <dt>API base URL</dt>
              <dd>
                <code>{API_BASE_URL}</code>
              </dd>
            </div>
            <div>
              <dt>Account endpoint</dt>
              <dd>
                <code>/auth/me/</code>
              </dd>
            </div>
          </dl>
        </section>
      </main>
    </div>
  )
}
