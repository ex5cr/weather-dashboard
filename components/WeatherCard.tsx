'use client'

import { useState, useEffect } from 'react'
import { isFavorite, addFavorite, removeFavorite } from '@/lib/favorites'
import { getWeatherEmoji, convertTemperature, getTemperatureUnit } from '@/lib/weatherIcons'

interface WeatherData {
  name: string
  main: {
    temp: number
    feels_like: number
    humidity: number
    pressure: number
  }
  weather: Array<{
    main: string
    description: string
    icon: string
  }>
  wind: {
    speed: number
  }
}

interface WeatherCardProps {
  weather: WeatherData
  onFavoriteChange?: () => void
  temperatureUnit?: 'C' | 'F'
}

export default function WeatherCard({ weather, onFavoriteChange, temperatureUnit = 'C' }: WeatherCardProps) {
  const [favorited, setFavorited] = useState(false)
  
  useEffect(() => {
    setFavorited(isFavorite(weather.name))
  }, [weather.name])

  const handleFavoriteToggle = () => {
    if (favorited) {
      removeFavorite(weather.name)
      setFavorited(false)
    } else {
      addFavorite(weather.name)
      setFavorited(true)
    }
    if (onFavoriteChange) {
      onFavoriteChange()
    }
  }

  const isNight = weather.weather[0].icon.endsWith('n')
  const emoji = getWeatherEmoji(weather.weather[0].main, isNight)
  const temp = convertTemperature(weather.main.temp, temperatureUnit)
  const feelsLike = convertTemperature(weather.main.feels_like, temperatureUnit)
  const unit = getTemperatureUnit(temperatureUnit)
  const description = weather.weather[0].description

  return (
    <div className="bg-white/50 backdrop-blur-md rounded-2xl shadow-xl p-6 md:p-8 border border-white/20">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-3xl font-bold text-gray-800">{weather.name}</h2>
            <button
              onClick={handleFavoriteToggle}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
            >
              <svg
                className={`w-6 h-6 transition-colors ${
                  favorited
                    ? 'fill-red-500 text-red-500'
                    : 'fill-none text-gray-400 hover:text-red-400'
                }`}
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>
          </div>
          <p className="text-gray-600 capitalize mb-4">{description}</p>
          
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-6xl font-bold text-gray-800">{temp}{unit}</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Feels Like</p>
              <p className="text-2xl font-semibold text-gray-800">{feelsLike}{unit}</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Humidity</p>
              <p className="text-2xl font-semibold text-gray-800">{weather.main.humidity}%</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Wind Speed</p>
              <p className="text-2xl font-semibold text-gray-800">{weather.wind.speed} m/s</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Pressure</p>
              <p className="text-2xl font-semibold text-gray-800">{weather.main.pressure} hPa</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center md:ml-8 mt-6 md:mt-0">
          <div className="text-8xl md:text-9xl" role="img" aria-label={description}>
            {emoji}
          </div>
        </div>
      </div>
    </div>
  )
}

