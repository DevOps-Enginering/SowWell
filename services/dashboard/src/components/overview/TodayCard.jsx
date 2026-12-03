import { useState } from 'react'
import { CardFrame } from './CardFrame'
import { DashboardIcon } from './icons'

// Today's task checklist plus colour-coded alerts.
export function TodayCard({ tasks, alerts, loading, empty }) {
  // Local overrides let the user tick tasks without mutating the mock data.
  // Starting from an empty map means tasks that arrive after the loading
  // state still honour their initial `done` value.
  const [overrides, setOverrides] = useState({})

  const isDone = (task) => overrides[task.id] ?? task.done

  const toggleTask = (id, current) => {
    setOverrides((previous) => ({ ...previous, [id]: !current }))
  }

  const remaining = tasks.filter((task) => !isDone(task)).length

  return (
    <CardFrame
      title="Today"
      action={loading ? null : <span className="ov-count">{remaining} left</span>}
      loading={loading}
      empty={empty || (tasks.length === 0 && alerts.length === 0)}
      emptyMessage="Nothing scheduled today."
      className="today-card"
    >
      <ul className="task-list">
        {tasks.map((task) => {
          const isTaskDone = isDone(task)

          return (
            <li key={task.id} className={`task-item${isTaskDone ? ' is-done' : ''}`}>
              <button
                type="button"
                className="task-check"
                aria-pressed={isTaskDone}
                aria-label={`Mark "${task.title}" ${isTaskDone ? 'incomplete' : 'complete'}`}
                onClick={() => toggleTask(task.id, isTaskDone)}
              >
                {isTaskDone ? <DashboardIcon name="check" /> : null}
              </button>

              <div className="task-body">
                <span className="task-title">{task.title}</span>
                <span className="task-meta">
                  <DashboardIcon name={task.type} className="task-meta-icon" />
                  <span className="task-type">{task.type}</span>
                  <span className="task-due">{task.due}</span>
                </span>
              </div>
            </li>
          )
        })}
      </ul>

      {alerts.length > 0 ? (
        <div className="alert-list">
          {alerts.map((alert) => (
            <div key={alert.id} className={`alert alert-${alert.level}`}>
              <span className="alert-dot" aria-hidden="true" />
              <div className="alert-body">
                <span className="alert-title">{alert.title}</span>
                <span className="alert-detail">{alert.detail}</span>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </CardFrame>
  )
}
