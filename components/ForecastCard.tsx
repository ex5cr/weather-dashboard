'use client'

import { getWeatherEmoji, convertTemperature, getTemperatureUnit } from '@/lib/weatherIcons'

interface ForecastItem {
  dt: number
  main: {
    temp: number
    feels_like: number
  }
  weather: Array<{
    main: string
    description: string
    icon: string
  }>
  dt_txt: string
}

export default function ForecastCard({ 
  forecast, 
  cityName,
  temperatureUnit = 'C'
}: { 
  forecast: ForecastItem[]
  cityName: string
  temperatureUnit?: 'C' | 'F'
}) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (forecast.length === 0) return null

  return (
    <div className="bg-white/50 backdrop-blur-md rounded-2xl shadow-xl p-6 md:p-8 border border-white/20">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">
        5-Day Forecast for {cityName}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {forecast.map((item, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 text-center hover:shadow-lg transition-shadow"
          >
            <p className="text-sm font-semibold text-gray-700 mb-2">
              {formatDate(item.dt_txt)}
            </p>
            <div className="text-6xl mx-auto mb-2" role="img" aria-label={item.weather[0].description}>
              {getWeatherEmoji(item.weather[0].main, item.weather[0].icon.endsWith('n'))}
            </div>
            <p className="text-xl font-bold text-gray-800 mb-1">
              {convertTemperature(item.main.temp, temperatureUnit)}{getTemperatureUnit(temperatureUnit)}
            </p>
            <p className="text-xs text-gray-600 capitalize">
              {item.weather[0].description}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Feels like {convertTemperature(item.main.feels_like, temperatureUnit)}{getTemperatureUnit(temperatureUnit)}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

