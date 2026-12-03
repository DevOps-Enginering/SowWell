import { Link } from 'react-router'
import { CardFrame } from './CardFrame'

// Low-stock items with current versus minimum quantity.
export function InventoryCard({ inventory, loading, empty }) {
  return (
    <CardFrame
      title="Inventory alerts"
      action={
        <Link to="/inventory" className="ov-link">
          Inventory
        </Link>
      }
      loading={loading}
      empty={empty || inventory.length === 0}
      emptyMessage="Stock levels look good."
      className="inventory-card"
    >
      <ul className="inventory-list">
        {inventory.map((item) => {
          const ratio = Math.min(
            100,
            Math.round((item.current / item.minimum) * 100),
          )

          return (
            <li key={item.id} className="inventory-row">
              <div className="inventory-top">
                <span className="inventory-name">{item.name}</span>
                <span className="inventory-tag">Low</span>
              </div>
              <div className="inventory-meta">
                <span>
                  {item.current} / {item.minimum} {item.unit}
                </span>
                <span>{item.category}</span>
              </div>
              <div className="progress progress-warn">
                <div className="progress-fill" style={{ width: `${ratio}%` }} />
              </div>
            </li>
          )
        })}
      </ul>
    </CardFrame>
  )
}
