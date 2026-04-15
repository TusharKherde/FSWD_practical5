# Weather App - React + Vite

Modern glassmorphism weather app with city search and current weather details.

## Features
- Secure API key via .env (OpenWeatherMap)
- Glassmorphism UI with ocean theme
- Responsive design
- Current weather + details (humidity, wind, pressure, visibility)
- Loading and error states

## Setup

1. Get free API key: [OpenWeatherMap](https://openweathermap.org/api)
2. Copy `.env.example` to `.env.local`:
   ```
   VITE_API_KEY=your_api_key_here
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Run dev server:
   ```
   npm run dev
   ```
5. Open http://localhost:5173

## Scripts
- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run lint` - Lint code
- `npm run preview` - Preview production build

## Customization
Edit `src/App.jsx` and `src/App.css` for UI/components.
