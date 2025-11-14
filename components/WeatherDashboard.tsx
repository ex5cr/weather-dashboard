'use client'

import { useState, useEffect } from 'react'
import WeatherCard from './WeatherCard'
import ForecastCard from './ForecastCard'
import SearchBar from './SearchBar'
import HamburgerMenu from './HamburgerMenu'
import { fetchWeatherData, fetchForecastData } from '@/lib/weatherApi'
import { getFavorites, removeFavorite } from '@/lib/favorites'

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
  coord: {
    lat: number
    lon: number
  }
}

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

interface WeatherDashboardProps {
  onWeatherChange?: (condition: string, description: string, icon: string) => void
  onAnimationsChange?: (enabled: boolean) => void
  onTemperatureUnitChange?: (unit: 'C' | 'F') => void
  temperatureUnit?: 'C' | 'F'
}

export default function WeatherDashboard({ onWeatherChange, onAnimationsChange, onTemperatureUnitChange, temperatureUnit = 'C' }: WeatherDashboardProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [forecast, setForecast] = useState<ForecastItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [city, setCity] = useState('London')
  const [favorites, setFavorites] = useState<string[]>([])

  const handleSearch = async (searchCity: string) => {
    if (!searchCity.trim()) return

    setLoading(true)
    setError(null)

    try {
      const [weatherData, forecastData] = await Promise.all([
        fetchWeatherData(searchCity),
        fetchForecastData(searchCity),
      ])

      setWeather(weatherData)
      setForecast(forecastData.list.slice(0, 5)) // Get next 5 forecast items
      setCity(searchCity)
      
      // Update background animation
      if (onWeatherChange && weatherData.weather.length > 0) {
        onWeatherChange(weatherData.weather[0].main, weatherData.weather[0].description, weatherData.weather[0].icon)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data')
      setWeather(null)
      setForecast([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    handleSearch(city)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Update background when weather changes
  useEffect(() => {
    if (weather && weather.weather.length > 0 && onWeatherChange) {
      onWeatherChange(weather.weather[0].main, weather.weather[0].description, weather.weather[0].icon)
    }
  }, [weather, onWeatherChange])

  useEffect(() => {
    // Load favorites on mount and whenever they change
    setFavorites(getFavorites())
  }, [weather])

  const handleFavoriteClick = (favoriteCity: string) => {
    handleSearch(favoriteCity)
  }

  const handleRemoveFavorite = (favoriteCity: string) => {
    removeFavorite(favoriteCity)
    setFavorites(getFavorites())
  }

  const handleFavoriteChange = () => {
    setFavorites(getFavorites())
  }

  return (
    <>
      <HamburgerMenu
        favorites={favorites}
        onFavoriteClick={handleFavoriteClick}
        onRemoveFavorite={handleRemoveFavorite}
        onAnimationsChange={onAnimationsChange}
        onTemperatureUnitChange={onTemperatureUnitChange}
      />
      <div className="space-y-6">
        <SearchBar onSearch={handleSearch} loading={loading} />
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {weather && (
          <>
            <WeatherCard weather={weather} onFavoriteChange={handleFavoriteChange} temperatureUnit={temperatureUnit} />
            <ForecastCard forecast={forecast} cityName={city} temperatureUnit={temperatureUnit} />
          </>
        )}

        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
          </div>
        )}
      </div>
    </>
  )
}

