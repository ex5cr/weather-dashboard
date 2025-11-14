const ANIMATIONS_ENABLED_KEY = 'weather-dashboard-animations-enabled'
const TEMPERATURE_UNIT_KEY = 'weather-dashboard-temperature-unit'

export function getAnimationsEnabled(): boolean {
  if (typeof window === 'undefined') return true
  
  try {
    const enabled = localStorage.getItem(ANIMATIONS_ENABLED_KEY)
    return enabled === null ? true : enabled === 'true' // Default to true
  } catch (error) {
    console.error('Error reading animations setting:', error)
    return true
  }
}

export function setAnimationsEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return
  
  try {
    localStorage.setItem(ANIMATIONS_ENABLED_KEY, enabled.toString())
  } catch (error) {
    console.error('Error saving animations setting:', error)
  }
}

export function getTemperatureUnit(): 'C' | 'F' {
  if (typeof window === 'undefined') return 'C'
  
  try {
    const unit = localStorage.getItem(TEMPERATURE_UNIT_KEY)
    return (unit === 'F' || unit === 'C') ? unit : 'C' // Default to Celsius
  } catch (error) {
    console.error('Error reading temperature unit setting:', error)
    return 'C'
  }
}

export function setTemperatureUnit(unit: 'C' | 'F'): void {
  if (typeof window === 'undefined') return
  
  try {
    localStorage.setItem(TEMPERATURE_UNIT_KEY, unit)
  } catch (error) {
    console.error('Error saving temperature unit setting:', error)
  }
}

