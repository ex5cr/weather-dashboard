// Weather condition to emoji mapping
export const getWeatherEmoji = (condition: string, isNight: boolean = false): string => {
  const conditionMap: { [key: string]: { day: string; night: string } } = {
    'Clear': { day: '☀️', night: '🌙' },
    'Clouds': { day: '☁️', night: '☁️' },
    'Rain': { day: '🌧️', night: '🌧️' },
    'Drizzle': { day: '🌦️', night: '🌦️' },
    'Thunderstorm': { day: '⛈️', night: '⛈️' },
    'Snow': { day: '❄️', night: '❄️' },
    'Mist': { day: '🌫️', night: '🌫️' },
    'Fog': { day: '🌫️', night: '🌫️' },
    'Haze': { day: '🌫️', night: '🌫️' },
    'Smoke': { day: '💨', night: '💨' },
    'Dust': { day: '💨', night: '💨' },
    'Sand': { day: '💨', night: '💨' },
    'Ash': { day: '🌋', night: '🌋' },
    'Squall': { day: '💨', night: '💨' },
    'Tornado': { day: '🌪️', night: '🌪️' },
  }

  const weather = conditionMap[condition] || { day: '🌤️', night: '🌙' }
  return isNight ? weather.night : weather.day
}

// Convert OpenWeatherMap icon code to weather condition
export const getConditionFromIcon = (icon: string): string => {
  if (icon.startsWith('01')) return 'Clear'
  if (icon.startsWith('02') || icon.startsWith('03') || icon.startsWith('04')) return 'Clouds'
  if (icon.startsWith('09') || icon.startsWith('10')) return 'Rain'
  if (icon.startsWith('11')) return 'Thunderstorm'
  if (icon.startsWith('13')) return 'Snow'
  if (icon.startsWith('50')) return 'Mist'
  return 'Clear'
}

// Convert temperature based on unit
export const convertTemperature = (celsius: number, unit: 'C' | 'F'): number => {
  if (unit === 'F') {
    return Math.round((celsius * 9/5) + 32)
  }
  return Math.round(celsius)
}

export const getTemperatureUnit = (unit: 'C' | 'F'): string => {
  return unit === 'F' ? '°F' : '°C'
}

