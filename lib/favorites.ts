const FAVORITES_KEY = 'weather-dashboard-favorites'

export function getFavorites(): string[] {
  if (typeof window === 'undefined') return []
  
  try {
    const favorites = localStorage.getItem(FAVORITES_KEY)
    return favorites ? JSON.parse(favorites) : []
  } catch (error) {
    console.error('Error reading favorites:', error)
    return []
  }
}

export function addFavorite(city: string): void {
  if (typeof window === 'undefined') return
  
  try {
    const favorites = getFavorites()
    const cityLower = city.trim()
    
    // Check if city already exists (case-insensitive)
    if (!favorites.some(fav => fav.toLowerCase() === cityLower.toLowerCase())) {
      favorites.push(city)
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
    }
  } catch (error) {
    console.error('Error adding favorite:', error)
  }
}

export function removeFavorite(city: string): void {
  if (typeof window === 'undefined') return
  
  try {
    const favorites = getFavorites()
    const cityLower = city.trim()
    const updatedFavorites = favorites.filter(
      fav => fav.toLowerCase() !== cityLower.toLowerCase()
    )
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites))
  } catch (error) {
    console.error('Error removing favorite:', error)
  }
}

export function isFavorite(city: string): boolean {
  if (typeof window === 'undefined') return false
  
  try {
    const favorites = getFavorites()
    const cityLower = city.trim()
    return favorites.some(fav => fav.toLowerCase() === cityLower.toLowerCase())
  } catch (error) {
    console.error('Error checking favorite:', error)
    return false
  }
}

