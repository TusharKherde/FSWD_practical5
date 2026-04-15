import { useState, useEffect } from 'react'
import './App.css'

const API_KEY = import.meta.env.VITE_API_KEY

function App() {
  const [city, setCity] = useState('London')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Fetch weather data from OpenWeatherMap API
  const fetchWeather = async (cityName) => {
    if (!API_KEY) {
      setError('Please set VITE_API_KEY in .env file')
      setLoading(false)
      return
    }

    setLoading(true)
    setError('')
    try {
      // Get current weather
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      )

      if (!currentRes.ok) {
        if (currentRes.status === 404) {
          setError('City not found. Please try again.')
        } else {
          setError('Failed to fetch weather data.')
        }
        setLoading(false)
        return
      }

      const currentData = await currentRes.json()

      setWeather({
        city: currentData.name,
        country: currentData.sys.country,
        temperature: Math.round(currentData.main.temp),
        feels_like: Math.round(currentData.main.feels_like),
        humidity: currentData.main.humidity,
        wind_speed: Math.round(currentData.wind.speed),
        description: currentData.weather[0].main,
        icon: currentData.weather[0].icon,
        pressure: currentData.main.pressure,
        visibility: (currentData.visibility / 1000).toFixed(1),
      })
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.')
      console.error(err)
    }
    setLoading(false)
  }

  // Fetch weather on component mount
  useEffect(() => {
    fetchWeather(city)
  }, [])

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault()
    if (city.trim()) {
      fetchWeather(city)
    }
  }

  const getWeatherIcon = (icon) => {
    const iconMap = {
      '01d': '☀️',
      '01n': '🌙',
      '02d': '🌤️',
      '02n': '🌤️',
      '03d': '☁️',
      '03n': '☁️',
      '04d': '☁️',
      '04n': '☁️',
      '09d': '🌧️',
      '09n': '🌧️',
      '10d': '🌦️',
      '10n': '🌧️',
      '11d': '⛈️',
      '11n': '⛈️',
      '13d': '❄️',
      '13n': '❄️',
      '50d': '🌫️',
      '50n': '🌫️',
    }
    return iconMap[icon] || '🌤️'
  }

  return (
    <div className="app-container">
      <div className="weather-card">
        <header className="header">
          <div className="header-content">
            <h1>Weather App</h1>
            <p>Choose your location</p>
          </div>
        </header>

        <div className="search-container">
          <form onSubmit={handleSearch} className="search-form">
            <div className="input-wrapper">
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city name..."
                className="search-input"
                aria-label="City name"
              />
              <button type="submit" className="search-btn" aria-label="Search weather">
                <span>🔍</span>
              </button>
            </div>
          </form>
        </div>

        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Fetching weather...</p>
          </div>
        )}

        {error && <div className="error-message">{error}</div>}

        {weather && !loading && (
          <div className="weather-display">
            <div className="current-section">
              <div className="location">
                <h2>{weather.city}, {weather.country}</h2>
              </div>

              <div className="main-weather">
                <div className="icon-temp">
                  <span className="weather-icon-large">
                    {getWeatherIcon(weather.icon)}
                  </span>
                  <div className="temp-main">
                    <span className="current-temp-large">{weather.temperature}</span>
                    <span className="temp-unit">°C</span>
                  </div>
                </div>
                <p className="condition-main">{weather.description}</p>
                <p className="feels-like-main">
                  Feels like {weather.feels_like}°C
                </p>
              </div>

              <div className="details-grid">
                <div className="detail-card">
                  <span className="detail-icon">💧</span>
                  <p className="detail-label">Humidity</p>
                  <p className="detail-value">{weather.humidity}%</p>
                </div>
                <div className="detail-card">
                  <span className="detail-icon">💨</span>
                  <p className="detail-label">Wind</p>
                  <p className="detail-value">{weather.wind_speed} m/s</p>
                </div>
                <div className="detail-card">
                  <span className="detail-icon">📉</span>
                  <p className="detail-label">Pressure</p>
                  <p className="detail-value">{weather.pressure} hPa</p>
                </div>
                <div className="detail-card">
                  <span className="detail-icon">👁</span>
                  <p className="detail-label">Visibility</p>
                  <p className="detail-value">{weather.visibility} km</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <footer className="footer">
          <p>Powered by OpenWeatherMap</p>
        </footer>
      </div>
    </div>
  )
}

export default App

