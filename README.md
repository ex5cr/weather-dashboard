# Weather Dashboard

A beautiful, modern weather dashboard built with Next.js, React, and Tailwind CSS. Search for any city and get current weather conditions plus a 5-day forecast, by Ensar Xhemajli.

## Features

- 🌤️ Current weather display with temperature, humidity, wind speed, and pressure
- 📅 5-day weather forecast
- 🔍 City search functionality
- 📱 Fully responsive design
- 🎨 Modern, clean UI with gradient backgrounds

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A free API key from [OpenWeatherMap](https://openweathermap.org/api)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Get your API key:
   - Sign up for a free account at [OpenWeatherMap](https://openweathermap.org/api)
   - Navigate to API keys section
   - Copy your API key

3. Set up environment variables:
   - Copy `.env.local.example` to `.env.local`
   - Add your API key:
   ```
   NEXT_PUBLIC_WEATHER_API_KEY=your_api_key_here
   ```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── globals.css       # Global styles with Tailwind
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page
├── components/
│   ├── WeatherDashboard.tsx  # Main dashboard component
│   ├── WeatherCard.tsx       # Current weather display
│   ├── ForecastCard.tsx      # 5-day forecast display
│   └── SearchBar.tsx         # City search input
├── lib/
│   └── weatherApi.ts     # API functions for weather data
└── package.json
```

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **OpenWeatherMap API** - Weather data

## Customization

You can customize the dashboard by:
- Modifying colors in `tailwind.config.js`
- Adjusting the number of forecast days in `WeatherDashboard.tsx`
- Changing the default city in `WeatherDashboard.tsx`

## License

MIT


