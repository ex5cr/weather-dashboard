export async function fetchWeatherData(city: string) {
  const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`)
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    if (response.status === 404) {
      throw new Error(error.error || 'City not found. Please check the city name and try again.')
    }
    if (response.status === 401) {
      throw new Error(error.error || 'Invalid API key. Please check your API configuration.')
    }
    throw new Error(error.error || 'Failed to fetch weather data')
  }
  
  return response.json()
}

export async function fetchForecastData(city: string) {
  const response = await fetch(`/api/forecast?city=${encodeURIComponent(city)}`)
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    if (response.status === 404) {
      throw new Error(error.error || 'City not found. Please check the city name and try again.')
    }
    if (response.status === 401) {
      throw new Error(error.error || 'Invalid API key. Please check your API configuration.')
    }
    throw new Error(error.error || 'Failed to fetch forecast data')
  }
  
  return response.json()
}

