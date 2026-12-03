import { useAuth } from '../auth/useAuth'
import './OverviewPage.css'

// Small inline icons so the dashboard stays dependency-free.
function CloudIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 2.3 1.19 4.3 2.86 5.34 1.43.88 3.05 1.29 4.72 1.29 5.45 0 9.75-4.41 9.75-9.74 0-0.59-0.05-1.16-0.14-1.73M13 15.74V18h2.39l2.39-1.7" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M19.07 4.93l-1.41 1.41M6.34 17.66l-1.41 1.41" />
    </svg>
  )
}

function LeafIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 19C13 19 19 13 19 5 11 5 5 11 5 19Z" />
      <path d="M5 19c2.5-4.5 5.5-7.5 10-10" />
    </svg>
  )
}

function ZonesIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </svg>
  )
}

function DropIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21v-7a6 6 0 0 0 6 6zM12 16c0-3.31-2.69-6-6-6s-6 2.69-6 6M12 16c0 3.31 2.69 6 6 6s6-2.69 6-6" />
    </svg>
  )
}

function FlaskIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 3h6v18H9zM7 21v-3a4 4 0 0 1 4-4h0a4 4 0 0 1 4 4v3" />
    </svg>
  )
}

function FertilizerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2v8M12 12l-4 4M12 12l4 4" />
      <rect x="8" y="18" width="8" height="4" rx="2" />
    </svg>
  )
}

export function OverviewPage() {
  const { user } = useAuth()

  if (!user) {
    return null
  }

  return (
    <main className="overview">
      <header className="overview-header">
        <div className="overview-greeting">
          <span className="overview-eyebrow">Your farm performance is stable.</span>
          <h1>Here's today's overview.</h1>
        </div>

        <div className="overview-user">
          <div className="user-chip">
            <span className="avatar">{user.username.slice(0, 1).toUpperCase()}</span>
            <div>
              <strong>{user.username}</strong>
              <span className="user-email">{user.email}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="overview-body">
        {/* Left column */ }
        <div className="overview-left">
          <section className="card weather-card">
            <div className="weather-row">
              <div className="weather-main">
                <span className="weather-condition">Partly Cloudy</span>
                <div className="weather-icon"><CloudIcon /><SunIcon /></div>
                <time className="weather-date">16 March 2026</time>
              </div>
              <div className="weather-stats">
                <div className="weather-stat">
                  <span className="weather-label">Temperature</span>
                  <span className="weather-value">24 °c</span>
                </div>
                <div className="weather-stat">
                  <span className="weather-label">Wind</span>
                  <span className="weather-value">3 m/s</span>
                </div>
                <div className="weather-stat">
                  <span className="weather-label">Humidity</span>
                  <span className="weather-value">80 %</span>
                </div>
              </div>
            </div>
          </section>

          <div className="overview-grid">
            <section className="card stat-big">
              <div className="stat-head">
                <span className="stat-label">Plant Health</span>
                <LeafIcon className="stat-icon" />
              </div>
              <div className="stat-value">95%</div>
              <div className="stat-sub">Excellent</div>
            </section>

            <section className="card stat-big">
              <div className="stat-head">
                <span className="stat-label">Active Crop Zones</span>
                <ZonesIcon className="stat-icon" />
              </div>
              <div className="stat-value">9</div>
              <div className="stat-sub">
                Zones <span className="stat-delta">+2 From yesterday</span>
              </div>
            </section>

            <section className="card nutrient-card">
              <div className="nutrient-head">
                <span className="nutrient-label">Soil Nutrient Status</span>
                <span className="nutrient-status">Optimal</span>
              </div>
              <div className="nutrient-sub">Balanced nutrient composition</div>
              <div className="nutrient-gauge">
                <div className="gauge-track"><div className="gauge-fill" style={{ width: '90%' }} /></div>
              </div>
            </section>

            <section className="card toggle-card">
              <div className="toggle-row">
                <div className="toggle-info">
                  <DropIcon className="toggle-icon" />
                  <div>
                    <span className="toggle-title">Auto Watering</span>
                    <span className="toggle-desc">Watering every 3 hours</span>
                  </div>
                </div>
                <label className="toggle-switch">
                  <input type="checkbox" checked readOnly />
                  <span className="toggle-slider" />
                </label>
              </div>
            </section>

            <section className="card toggle-card">
              <div className="toggle-row">
                <div className="toggle-info">
                  <FlaskIcon className="toggle-icon" />
                  <div>
                    <span className="toggle-title">pH Balancer</span>
                    <span className="toggle-desc">Status: Stable</span>
                  </div>
                </div>
                <span className="ph-value">6.4</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked readOnly />
                  <span className="toggle-slider" />
                </label>
              </div>
            </section>

            <section className="card fertilizer-card">
              <div className="fert-head">
                <span className="fert-label">Fertilizer Application Level</span>
                <FertilizerIcon className="fert-icon" />
              </div>
              <div className="fert-sub">Current dosage intensity</div>
              <div className="fert-bar">
                {['#e74c3c', '#e67e22', '#f1c40f', '#f39c12', '#d4ac0d', '#aab34c', '#7dbb4c', '#2ecc71'].map((color, i) => (
                  <span key={i} className="fert-segment" style={{ background: color }} />
                ))}
              </div>
              <div className="fert-level">Moderate - High</div>
            </section>
          </div>
        </div>

        {/* Right column */ }
        <div className="overview-right">
          <section className="card field-card">
            <div className="field-head">
              <div className="field-title">Area Map</div>
              <button className="field-search" aria-label="Search fields">🔍</button>
            </div>
            <div className="field-view">
              <div className="field-grid" aria-label="Farm fields" role="img" aria-labelledby="field-title" />
            </div>
            <div className="area-info">
              <h2>Area 1: Rice Field</h2>
              <div className="area-dates">
                <div>
                  <span className="area-label">Planting date</span>
                  <span className="area-value">24 Aug 25</span>
                </div>
                <div>
                  <span className="area-label">Harvest Date</span>
                  <span className="area-value">12 Dec 25</span>
                </div>
              </div>
              <div className="crop-health">
                <span className="area-label">Crop health</span>
                <span className="area-value">87 %</span>
                <div className="health-bar"><div className="health-fill" style={{ width: '87%' }} /></div>
              </div>
              <div className="sensor-log">
                <div className="sensor-head">
                  <span>Sensor log</span>
                  <span className="sensor-expand" aria-hidden="true">∧</span>
                </div>
                <table className="sensor-table">
                  <tbody>
                    <tr><td>Temperature</td><td>24 °c</td></tr>
                    <tr><td>Humidity</td><td>80 %</td></tr>
                    <tr><td>Soil Moisture</td><td>68 %</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="field-controls">
              <button className="field-btn field-plus">+</button>
              <button className="field-btn field-minus">−</button>
            </div>
          </section>

          <div className="overview-bottom">
            <section className="card gauge-card">
              <div className="gauge-head">
                <span className="gauge-label">Growth Analytics</span>
                <span className="gauge-sub">Strong nutrient balance</span>
              </div>
              <div className="gauge-wrap">
                <svg className="gauge-svg" viewBox="0 0 100 100" aria-label="Growth Level 87%">
                  <circle cx="50" cy="50" r="38" className="gauge-track" />
                  <circle cx="50" cy="50" r="38" className="gauge-progress" style={{ strokeDasharray: '239', strokeDashoffset: 239 - 0.87 * 239 }} />
                </svg>
                <div className="gauge-text">
                  <div className="gauge-value">87%</div>
                  <div className="gauge-title">Growth Level</div>
                </div>
              </div>
              <div className="gauge-meta">
                <span className="gauge-meta-item">92 <span className="gauge-meta-label">Max</span></span>
                <span className="gauge-meta-item">72 <span className="gauge-meta-label">Min</span></span>
                <span className="gauge-meta-item">64 <span className="gauge-meta-label">Avg</span></span>
              </div>
            </section>

            <section className="card ai-card">
              <div className="ai-head">
                <span className="ai-title">AI Assistant</span>
                <button className="ai-menu" aria-label="More options">⋮</button>
              </div>
              <button className="ai-btn">Give me recommendation for Area 1</button>
              <div className="ai-body">
                <p>Sure, here are my recommendation for your Area 1 (Rice Field):</p>
                <ul className="ai-list">
                  <li>Monitor soil moisture over next 48 hours</li>
                  <li>Maintain current fertilization level</li>
                  <li>Prepare for mid-season pest inspection</li>
                  <li>Keep the water auto watering on.</li>
                  <li>Please check again after 2 days</li>
                </ul>
              </div>
              <div className="ai-input-row">
                <input type="text" placeholder="Ask anything" className="ai-input" />
                <button className="ai-send" aria-label="Send">+</button>
              </div>
              <p className="ai-foot">AI Assistant can make mistakes. Please double check</p>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}
