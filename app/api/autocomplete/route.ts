import { NextResponse } from 'next/server'

const BASE_URL = 'https://api.openweathermap.org/geo/1.0/direct'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')

  if (!query || query.trim().length < 2) {
    return NextResponse.json({ error: 'Query parameter is required (minimum 2 characters)' }, { status: 400 })
  }

  // Try to get API key from environment or use fallback
  const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY || '78435b8ff9c6d4c6584ff3039abf7bc2'
  
  if (!apiKey) {
    return NextResponse.json({ error: 'API key is not configured' }, { status: 500 })
  }

  try {
    const url = `${BASE_URL}?q=${encodeURIComponent(query)}&limit=5&appid=${apiKey}`
    const response = await fetch(url)

    if (!response.ok) {
      if (response.status === 401) {
        return NextResponse.json({ error: 'Invalid API key' }, { status: 401 })
      }
      return NextResponse.json({ error: 'Failed to fetch city suggestions' }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch city suggestions' }, { status: 500 })
  }
}

