'use client'

import { useState, useEffect } from 'react'
import { fetchWeatherData } from '@/lib/weatherApi'
import { getAnimationsEnabled, setAnimationsEnabled, getTemperatureUnit, setTemperatureUnit } from '@/lib/settings'
import { convertTemperature, getTemperatureUnit as getTempUnit, getWeatherEmoji, getConditionFromIcon } from '@/lib/weatherIcons'

interface HamburgerMenuProps {
  favorites: string[]
  onFavoriteClick: (city: string) => void
  onRemoveFavorite: (city: string) => void
  onAnimationsChange?: (enabled: boolean) => void
  onTemperatureUnitChange?: (unit: 'C' | 'F') => void
}

interface FavoriteWeather {
  city: string
  temp: number
  description: string
  icon: string
  loading: boolean
  error: boolean
}

export default function HamburgerMenu({ favorites, onFavoriteClick, onRemoveFavorite, onAnimationsChange, onTemperatureUnitChange }: HamburgerMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [favoriteWeathers, setFavoriteWeathers] = useState<FavoriteWeather[]>([])
  const [activeTab, setActiveTab] = useState<'favorites' | 'settings'>('favorites')
  const [animationsEnabled, setAnimationsEnabledState] = useState(true)
  const [temperatureUnit, setTemperatureUnitState] = useState<'C' | 'F'>('C')

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const handleFavoriteClick = (city: string) => {
    onFavoriteClick(city)
    setIsOpen(false)
  }

  // Load settings on mount
  useEffect(() => {
    setAnimationsEnabledState(getAnimationsEnabled())
    setTemperatureUnitState(getTemperatureUnit())
  }, [])

  // Fetch weather data for all favorites when menu opens
  useEffect(() => {
    if (isOpen && favorites.length > 0 && activeTab === 'favorites') {
      // Initialize loading state for all favorites
      setFavoriteWeathers(
        favorites.map(city => ({
          city,
          temp: 0,
          description: '',
          icon: '',
          loading: true,
          error: false,
        }))
      )

      // Fetch weather for each favorite city
      const fetchAllWeathers = async () => {
        const weatherPromises = favorites.map(async (city) => {
          try {
            const data = await fetchWeatherData(city)
            return {
              city,
              temp: convertTemperature(data.main.temp, temperatureUnit),
              description: data.weather[0].description,
              icon: data.weather[0].icon,
              loading: false,
              error: false,
            }
          } catch (error) {
            return {
              city,
              temp: 0,
              description: '',
              icon: '',
              loading: false,
              error: true,
            }
          }
        })

        const results = await Promise.all(weatherPromises)
        setFavoriteWeathers(results)
      }

      fetchAllWeathers()
    }
  }, [isOpen, favorites, activeTab, temperatureUnit])

  const handleAnimationsToggle = (enabled: boolean) => {
    setAnimationsEnabledState(enabled)
    setAnimationsEnabled(enabled)
    if (onAnimationsChange) {
      onAnimationsChange(enabled)
    }
  }

  const handleTemperatureUnitToggle = (unit: 'C' | 'F') => {
    setTemperatureUnitState(unit)
    setTemperatureUnit(unit)
    if (onTemperatureUnitChange) {
      onTemperatureUnitChange(unit)
    }
    // Refresh favorites to update temperatures
    if (favorites.length > 0) {
      const fetchAllWeathers = async () => {
        const weatherPromises = favorites.map(async (city) => {
          try {
            const data = await fetchWeatherData(city)
            return {
              city,
              temp: convertTemperature(data.main.temp, unit),
              description: data.weather[0].description,
              icon: data.weather[0].icon,
              loading: false,
              error: false,
            }
          } catch (error) {
            return {
              city,
              temp: 0,
              description: '',
              icon: '',
              loading: false,
              error: true,
            }
          }
        })
        const results = await Promise.all(weatherPromises)
        setFavoriteWeathers(results)
      }
      fetchAllWeathers()
    }
  }

  return (
    <div className="relative">
      {/* Hamburger Button */}
      <button
        onClick={toggleMenu}
        className="fixed top-4 left-4 z-50 p-3 bg-white/50 backdrop-blur-md rounded-lg shadow-lg hover:bg-white/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 border border-white/20"
        aria-label="Menu"
      >
        <div className="w-6 h-6 flex flex-col justify-center gap-1.5">
          <span
            className={`block h-0.5 w-6 bg-gray-800 transition-all duration-300 ${
              isOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-gray-800 transition-all duration-300 ${
              isOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-gray-800 transition-all duration-300 ${
              isOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </div>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-black/20"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Menu Panel */}
          <div className="fixed top-16 left-4 z-50 w-96 bg-white/50 backdrop-blur-md rounded-lg shadow-2xl border border-white/30 max-h-[calc(100vh-5rem)] overflow-hidden flex flex-col">
            {/* Tab Navigation */}
            <div className="flex border-b border-white/30">
              <button
                onClick={() => setActiveTab('favorites')}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === 'favorites'
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-white/30'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-white/20'
                }`}
              >
                Favorites
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === 'settings'
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-white/30'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-white/20'
                }`}
              >
                Settings
              </button>
            </div>

            {/* Header */}
            <div className="p-4 border-b border-white/30">
              <h2 className="text-xl font-bold text-gray-900">
                {activeTab === 'favorites' ? 'Favorites' : 'Settings'}
              </h2>
              {activeTab === 'favorites' && (
                <p className="text-sm text-gray-700 mt-1">
                  {favorites.length === 0 ? 'No favorite cities yet' : `${favorites.length} favorite${favorites.length > 1 ? 's' : ''}`}
                </p>
              )}
            </div>

            <div className="overflow-y-auto flex-1">
              {activeTab === 'favorites' ? (
                <>
                  {favorites.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                      <p>Add cities to your favorites to quickly access them!</p>
                      <p className="text-sm mt-2">Click the heart icon on any city to add it.</p>
                    </div>
                  ) : favoriteWeathers.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
                      <p>Loading favorites...</p>
                    </div>
                  ) : (
                    <ul className="py-2">
                      {favoriteWeathers.map((weather, index) => (
                        <li key={index} className="border-b border-gray-100 last:border-b-0">
                          <button
                            onClick={() => handleFavoriteClick(weather.city)}
                            className="w-full p-3 hover:bg-blue-50 transition-colors group text-left"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="font-semibold text-gray-800 truncate">{weather.city}</h3>
                                </div>
                                {weather.loading ? (
                                  <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-400"></div>
                                    <span>Loading...</span>
                                  </div>
                                ) : weather.error ? (
                                  <p className="text-sm text-gray-500">Unable to load weather</p>
                                ) : (
                                  <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-2">
                                      {weather.icon && (
                                        <div className="text-4xl" role="img" aria-label={weather.description}>
                                          {getWeatherEmoji(getConditionFromIcon(weather.icon), weather.icon.endsWith('n'))}
                                        </div>
                                      )}
                                      <div>
                                        <p className="text-lg font-bold text-gray-800">{weather.temp}{getTempUnit(temperatureUnit)}</p>
                                        <p className="text-xs text-gray-600 capitalize">{weather.description}</p>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  onRemoveFavorite(weather.city)
                                }}
                                className="ml-2 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                aria-label={`Remove ${weather.city} from favorites`}
                              >
                                <svg
                                  className="w-5 h-5"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                  />
                                </svg>
                              </button>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <div className="p-4">
                  <div className="space-y-4">
                    {/* Animations Toggle */}
                    <div className="flex items-center justify-between p-4 bg-white/30 rounded-lg border border-white/20">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">Background Animations</h3>
                        <p className="text-sm text-gray-700">Toggle weather animations (rain, snow, clouds, sun)</p>
                      </div>
                      <button
                        onClick={() => handleAnimationsToggle(!animationsEnabled)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
                          animationsEnabled ? 'bg-blue-600' : 'bg-gray-300'
                        }`}
                        role="switch"
                        aria-checked={animationsEnabled}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            animationsEnabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Temperature Unit Toggle */}
                    <div className="flex items-center justify-between p-4 bg-white/30 rounded-lg border border-white/20">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">Temperature Unit</h3>
                        <p className="text-sm text-gray-700">Switch between Celsius and Fahrenheit</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleTemperatureUnitToggle('C')}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                            temperatureUnit === 'C'
                              ? 'bg-blue-600 text-white'
                              : 'bg-white/50 text-gray-700 hover:bg-white/70'
                          }`}
                        >
                          °C
                        </button>
                        <button
                          onClick={() => handleTemperatureUnitToggle('F')}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                            temperatureUnit === 'F'
                              ? 'bg-blue-600 text-white'
                              : 'bg-white/50 text-gray-700 hover:bg-white/70'
                          }`}
                        >
                          °F
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

