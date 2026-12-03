import { CardFrame } from './CardFrame'
import { DashboardIcon } from './icons'

function WeatherFact({ icon, label, value }) {
  return (
    <div className="weather-fact">
      <DashboardIcon name={icon} className="weather-fact-icon" />
      <span className="weather-fact-label">{label}</span>
      <strong className="weather-fact-value">{value}</strong>
    </div>
  )
}

// Current conditions, measurements and forecast in one horizontal band.
export function WeatherCard({ weather, loading, empty }) {
  return (
    <CardFrame
      title="Weather"
      loading={loading}
      empty={empty || !weather}
      emptyMessage="Weather data is unavailable right now."
      className="weather-card"
    >
      {weather ? (
        <>
          <div className="weather-row">
            <div className="weather-now">
              <span className="weather-date">{weather.date}</span>
              <div className="weather-temp">
                {weather.temp}
                <span>°c</span>
              </div>
              <span className="weather-condition">{weather.condition}</span>
            </div>

            <div className="weather-facts">
              <WeatherFact icon="rain" label="Rain" value={`${weather.rainChance}%`} />
              <WeatherFact
                icon="soil"
                label="Soil moisture"
                value={`${weather.soilMoisture}%`}
              />
              <WeatherFact icon="wind" label="Wind" value={weather.wind} />
              <WeatherFact
                icon="humidity"
                label="Humidity"
                value={`${weather.humidity}%`}
              />
            </div>

            <div className="forecast-row">
              {weather.forecast.map((day) => (
                <div key={day.day} className="forecast-day">
                  <span className="forecast-label">{day.day}</span>
                  <DashboardIcon name={day.type} className="forecast-icon" />
                  <span className="forecast-temps">
                    <strong>{day.high}°</strong>
                    <span>{day.low}°</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="weather-tip">
            <DashboardIcon name="spray" className="weather-tip-icon" />
            <span>{weather.tip}</span>
          </div>
        </>
      ) : null}
    </CardFrame>
  )
}
