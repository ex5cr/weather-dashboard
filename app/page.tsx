'use client'

import { useState, useEffect } from 'react'
import WeatherDashboard from '@/components/WeatherDashboard'
import WeatherBackground from '@/components/WeatherBackground'
import { getAnimationsEnabled, getTemperatureUnit } from '@/lib/settings'

export default function Home() {
  const [weatherCondition, setWeatherCondition] = useState<string>('Clear')
  const [weatherDescription, setWeatherDescription] = useState<string>('clear sky')
  const [weatherIcon, setWeatherIcon] = useState<string>('01d')
  const [animationsEnabled, setAnimationsEnabled] = useState(true)
  const [temperatureUnit, setTemperatureUnit] = useState<'C' | 'F'>('C')
  const [isNight, setIsNight] = useState(false)

  useEffect(() => {
    setAnimationsEnabled(getAnimationsEnabled())
    setTemperatureUnit(getTemperatureUnit())
  }, [])

  useEffect(() => {
    // Check if it's night based on the icon (icons ending with 'n' are night icons)
    setIsNight(weatherIcon.endsWith('n'))
  }, [weatherIcon])

  return (
    <main className={`min-h-screen p-4 md:p-8 pt-20 md:pt-8 relative overflow-hidden transition-colors duration-500 ${
      isNight 
        ? 'bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900' 
        : 'bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600'
    }`}>
      <WeatherBackground 
        weatherCondition={weatherCondition} 
        weatherDescription={weatherDescription}
        weatherIcon={weatherIcon}
        isNight={isNight}
        enabled={animationsEnabled}
      />
      <div className="max-w-6xl mx-auto relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-8 drop-shadow-lg">
          Weather Dashboard
        </h1>
        <WeatherDashboard 
          onWeatherChange={(condition, description, icon) => {
            setWeatherCondition(condition)
            setWeatherDescription(description)
            setWeatherIcon(icon)
          }}
          onAnimationsChange={(enabled) => {
            setAnimationsEnabled(enabled)
          }}
          onTemperatureUnitChange={(unit) => {
            setTemperatureUnit(unit)
          }}
          temperatureUnit={temperatureUnit}
        />
      </div>
    </main>
  )
}

