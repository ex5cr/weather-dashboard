'use client'

import { useEffect, useState } from 'react'

interface WeatherBackgroundProps {
  weatherCondition: string
  weatherDescription: string
  weatherIcon?: string
  isNight?: boolean
  enabled?: boolean
}

export default function WeatherBackground({ weatherCondition, weatherDescription, weatherIcon = '01d', isNight = false, enabled = true }: WeatherBackgroundProps) {
  const [rainDrops, setRainDrops] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([])
  const [snowflakes, setSnowflakes] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([])

  // Determine animation intensity based on weather description
  const getIntensity = (description: string): 'light' | 'moderate' | 'heavy' => {
    const desc = description.toLowerCase()
    if (desc.includes('heavy') || desc.includes('extreme') || desc.includes('torrential')) {
      return 'heavy'
    } else if (desc.includes('moderate') || desc.includes('shower')) {
      return 'moderate'
    }
    return 'light'
  }

  const intensity = getIntensity(weatherDescription)

  useEffect(() => {
    if (!enabled) {
      setRainDrops([])
      setSnowflakes([])
      return
    }

    // Generate rain drops - more visible with more particles
    if (weatherCondition === 'Rain' || weatherCondition === 'Drizzle' || weatherCondition === 'Thunderstorm') {
      const dropCount = intensity === 'heavy' ? 150 : intensity === 'moderate' ? 100 : 60
      const drops = Array.from({ length: dropCount }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: intensity === 'heavy' ? 0.5 + Math.random() * 0.3 : intensity === 'moderate' ? 0.7 + Math.random() * 0.3 : 1 + Math.random() * 0.5,
      }))
      setRainDrops(drops)
    } else {
      setRainDrops([])
    }

    // Generate snowflakes - more visible with more particles
    if (weatherCondition === 'Snow') {
      const flakeCount = intensity === 'heavy' ? 120 : intensity === 'moderate' ? 80 : 50
      const flakes = Array.from({ length: flakeCount }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 3,
        duration: intensity === 'heavy' ? 3 + Math.random() * 2 : intensity === 'moderate' ? 4 + Math.random() * 2 : 5 + Math.random() * 3,
      }))
      setSnowflakes(flakes)
    } else {
      setSnowflakes([])
    }
  }, [weatherCondition, weatherDescription, intensity, enabled])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Rain Animation - More visible, especially at night */}
      {rainDrops.length > 0 && (
        <div className="absolute inset-0">
          {rainDrops.map((drop) => {
            const baseOpacity = isNight ? 0.9 : 0.7
            const opacity = intensity === 'heavy' 
              ? baseOpacity 
              : intensity === 'moderate' 
              ? baseOpacity * 0.85 
              : baseOpacity * 0.7
            const width = isNight ? '1px' : '0.5px'
            const height = intensity === 'heavy' ? (isNight ? '25px' : '20px') : intensity === 'moderate' ? (isNight ? '20px' : '15px') : (isNight ? '15px' : '10px')
            const dropColor = isNight ? 'rgba(173, 216, 230, 0.9)' : 'rgba(147, 197, 253, 0.8)'
            
            return (
              <div
                key={drop.id}
                className="absolute rounded-full"
                style={{
                  left: `${drop.left}%`,
                  top: '-10px',
                  width: width,
                  height: height,
                  background: dropColor,
                  boxShadow: isNight ? '0 0 4px rgba(173, 216, 230, 0.6)' : 'none',
                  animation: intensity === 'heavy' 
                    ? `rain ${drop.duration}s linear ${drop.delay}s infinite`
                    : intensity === 'moderate'
                    ? `rain-moderate ${drop.duration}s linear ${drop.delay}s infinite`
                    : `rain-light ${drop.duration}s linear ${drop.delay}s infinite`,
                  opacity: opacity,
                }}
              />
            )
          })}
        </div>
      )}

      {/* Snow Animation - More visible, especially at night */}
      {snowflakes.length > 0 && (
        <div className="absolute inset-0">
          {snowflakes.map((flake) => {
            const fontSize = isNight 
              ? (intensity === 'heavy' ? '16px' : intensity === 'moderate' ? '14px' : '12px')
              : (intensity === 'heavy' ? '12px' : intensity === 'moderate' ? '10px' : '8px')
            const opacity = isNight ? 1 : 0.9
            const textShadow = isNight ? '0 0 8px rgba(255, 255, 255, 0.8), 0 0 4px rgba(255, 255, 255, 0.6)' : 'none'
            
            return (
              <div
                key={flake.id}
                className="absolute"
                style={{
                  left: `${flake.left}%`,
                  top: '-10px',
                  fontSize: fontSize,
                  color: 'rgba(255, 255, 255, ' + opacity + ')',
                  textShadow: textShadow,
                  filter: isNight ? 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.8))' : 'none',
                  animation: `snow ${flake.duration}s linear ${flake.delay}s infinite`,
                }}
              >
                ❄
              </div>
            )
          })}
        </div>
      )}

      {/* Cloud Animation for Cloudy weather - More visible */}
      {enabled && (weatherCondition === 'Clouds' || weatherCondition === 'Mist' || weatherCondition === 'Fog') && (
        <div className="absolute inset-0">
          <div
            className="absolute"
            style={{
              left: '10%',
              top: '10%',
              fontSize: '8rem',
              color: isNight ? 'rgba(255, 255, 255, 0.35)' : 'rgba(255, 255, 255, 0.3)',
              textShadow: isNight ? '0 0 20px rgba(255, 255, 255, 0.3)' : 'none',
              animation: 'cloudFloat 20s ease-in-out infinite',
            }}
          >
            ☁
          </div>
          <div
            className="absolute"
            style={{
              left: '60%',
              top: '20%',
              fontSize: '6rem',
              color: isNight ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.25)',
              textShadow: isNight ? '0 0 15px rgba(255, 255, 255, 0.25)' : 'none',
              animation: 'cloudFloat 25s ease-in-out infinite reverse',
            }}
          >
            ☁
          </div>
          <div
            className="absolute"
            style={{
              left: '30%',
              top: '50%',
              fontSize: '7rem',
              color: isNight ? 'rgba(255, 255, 255, 0.25)' : 'rgba(255, 255, 255, 0.2)',
              textShadow: isNight ? '0 0 12px rgba(255, 255, 255, 0.2)' : 'none',
              animation: 'cloudFloat 30s ease-in-out infinite',
            }}
          >
            ☁
          </div>
        </div>
      )}

      {/* Sun Animation for Clear weather - More visible */}
      {enabled && weatherCondition === 'Clear' && !isNight && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="absolute"
            style={{
              fontSize: '10rem',
              color: 'rgba(254, 240, 138, 0.5)',
              textShadow: '0 0 30px rgba(254, 240, 138, 0.6), 0 0 60px rgba(254, 240, 138, 0.4)',
              filter: 'drop-shadow(0 0 20px rgba(254, 240, 138, 0.8))',
              animation: 'sunRotate 20s linear infinite',
            }}
          >
            ☀
          </div>
        </div>
      )}
      
      {/* Moon Animation for Clear night weather */}
      {enabled && weatherCondition === 'Clear' && isNight && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="absolute"
            style={{
              fontSize: '10rem',
              color: 'rgba(255, 255, 255, 0.6)',
              textShadow: '0 0 40px rgba(255, 255, 255, 0.8), 0 0 80px rgba(255, 255, 255, 0.5)',
              filter: 'drop-shadow(0 0 30px rgba(255, 255, 255, 0.9))',
              animation: 'sunRotate 30s linear infinite',
            }}
          >
            🌙
          </div>
        </div>
      )}

    </div>
  )
}

