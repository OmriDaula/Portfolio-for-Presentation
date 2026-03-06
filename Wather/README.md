# 🌤️ WeatherScope — Full-Stack Weather App

> Real-time weather application with 5-day forecasts, favorites, and smart caching.  
> Built as a portfolio project demonstrating external API integration, async patterns, and clean full-stack architecture.

![Node.js](https://img.shields.io/badge/Node.js-18+-green) ![React](https://img.shields.io/badge/React-19-blue) ![SQLite](https://img.shields.io/badge/SQLite-3-orange) ![OpenWeather](https://img.shields.io/badge/OpenWeather-API-yellow)

---

## 🎯 Project Overview

WeatherScope is a full-stack weather application that demonstrates:
- **External API Integration** — real-time data from OpenWeather API
- **Async/Await Patterns** — parallel fetching with `Promise.all`, error handling, loading states
- **Clean Architecture** — layered backend (Routes → Services → Cache → DB) and component-based frontend
- **Local Persistence** — SQLite database for search history, favorites, and cache
- **Production-Grade Code** — error hierarchy, rate limiting, input validation, responsive design

---

## 🧱 Tech Stack

| Layer     | Technology                       |
|-----------|----------------------------------|
| Frontend  | React 19, Vite, Custom Hooks, Axios |
| Backend   | Node.js 18, Express 4           |
| Database  | SQLite via better-sqlite3 (local only) |
| External  | OpenWeather API (free tier)      |
| Styling   | Pure CSS with CSS variables, dark theme |

### Why SQLite?

SQLite was chosen over JSON/LowDB because:
- ✅ Real SQL queries — filtering, ordering, deduplication
- ✅ UNIQUE constraints prevent duplicate favorites automatically
- ✅ Indexed queries for fast cache lookups
- ✅ WAL mode for better concurrent read performance
- ✅ Zero configuration, single file, portable
- ✅ Easy migration path to PostgreSQL in production

---

## 🏗️ Architecture

```
weather-app/
├── backend/
│   ├── server.js              # Express entry point + middleware
│   ├── db/
│   │   └── database.js        # SQLite init + schema (3 tables)
│   ├── routes/
│   │   ├── weather.js         # GET /weather/:city, /forecast/:city
│   │   ├── favorites.js       # CRUD /favorites
│   │   └── history.js         # CRUD /history
│   ├── services/
│   │   ├── weatherService.js  # OpenWeather API + cache-first strategy
│   │   ├── cacheService.js    # SQLite caching layer with TTL
│   │   ├── historyService.js  # Search history logic
│   │   └── favoritesService.js # Favorites CRUD
│   └── middleware/
│       └── errorHandler.js    # Centralized error handling
└── frontend/
    └── src/
        ├── App.jsx            # Root state orchestrator
        ├── App.css            # Premium dark theme CSS
        ├── components/
        │   ├── ApiKeyModal    # Runtime API key prompt
        │   ├── SearchBar      # City search with submit
        │   ├── WeatherCard    # Current weather + details
        │   ├── ForecastList   # 5-day forecast grid
        │   ├── FavoriteCities # Favorites sidebar
        │   ├── SearchHistory  # Recent searches sidebar
        │   └── ErrorState     # Error display + retry
        ├── hooks/
        │   ├── useWeather.js  # Weather fetch + state management
        │   └── useFavorites.js # Favorites CRUD state
        ├── services/
        │   └── api.js         # Axios instance + all API calls
        └── utils/
            └── weatherUtils.js # Icons, formatting, helpers
```

> **Design Principle:** The route handlers never touch SQL directly — all data access goes through services. Swapping SQLite for PostgreSQL is a single-file change.

---

## 🗄️ Data Model

### search_history
```sql
id INTEGER PRIMARY KEY AUTOINCREMENT,
city_name TEXT NOT NULL,
country_code TEXT,
lat REAL, lon REAL,
searched_at TEXT DEFAULT (datetime('now'))
```

### favorite_cities
```sql
id INTEGER PRIMARY KEY AUTOINCREMENT,
city_name TEXT NOT NULL,
country_code TEXT,
lat REAL, lon REAL,
added_at TEXT DEFAULT (datetime('now')),
UNIQUE(city_name, country_code)
```

### weather_cache
```sql
id INTEGER PRIMARY KEY AUTOINCREMENT,
cache_key TEXT UNIQUE NOT NULL,
data TEXT NOT NULL,           -- JSON stringified
cached_at TEXT DEFAULT (datetime('now')),
expires_at TEXT NOT NULL      -- TTL-based expiration
```

---

## 📡 API Endpoints

| Method | Endpoint                | Description                           |
|--------|-------------------------|---------------------------------------|
| POST   | `/api/config`           | Set API key at runtime                |
| GET    | `/api/config/status`    | Check if API key is configured        |
| GET    | `/api/weather/:city`    | Current weather + auto-save to history|
| GET    | `/api/weather/forecast/:city` | 5-day forecast (grouped by day) |
| GET    | `/api/favorites`        | List favorite cities                  |
| POST   | `/api/favorites`        | Add city to favorites                 |
| DELETE | `/api/favorites/:id`    | Remove from favorites                 |
| GET    | `/api/history`          | Last 10 searches                      |
| DELETE | `/api/history/:id`      | Remove single history item            |
| DELETE | `/api/history`          | Clear all history                     |
| GET    | `/api/health`           | Health check                          |

### Example: Current Weather

**Request:**
```
GET /api/weather/London
```

**Response:**
```json
{
  "city": "London",
  "country": "GB",
  "lat": 51.5085,
  "lon": -0.1257,
  "temperature": 14,
  "feelsLike": 12,
  "tempMin": 12,
  "tempMax": 16,
  "humidity": 72,
  "pressure": 1018,
  "windSpeed": 3.6,
  "windDeg": 250,
  "visibility": 10000,
  "description": "scattered clouds",
  "icon": "03d",
  "weatherId": 802,
  "sunrise": 1710225600,
  "sunset": 1710268800,
  "fromCache": false
}
```

---

## 🔗 OpenWeather API Integration

```javascript
// Cache-first strategy: check SQLite → call API → cache result
async function getCurrentWeather(city) {
    const cached = getCache(`current_${city}`);
    if (cached) return { ...cached, fromCache: true };

    const data = await fetchFromAPI(BASE_URL + '/weather', { q: city });
    const result = transformData(data);
    setCache(`current_${city}`, result);
    return result;
}
```

**Key patterns:**
- **async/await** for all API calls with centralized error handler
- **Promise.all** — weather + forecast fetched in parallel
- **WeatherAPIError** — custom error class with meaningful HTTP status codes
- **Cache-first** — checks SQLite before hitting the external API
- **10s timeout** — prevents hanging requests
- **Rate limiting** — 200 requests per 15 minutes

---

## ⚛️ Frontend Components

| Component         | Type        | Responsibility                          |
|-------------------|-------------|----------------------------------------|
| `App.jsx`         | Smart       | Global state, API orchestration         |
| `ApiKeyModal`     | Interactive | Runtime API key prompt + validation     |
| `SearchBar`       | Interactive | City input, form submit                 |
| `WeatherCard`     | Display     | Current weather, icon, details grid     |
| `ForecastList`    | Display     | 5-day forecast grid with icons          |
| `FavoriteCities`  | Interactive | Sidebar favorites with remove           |
| `SearchHistory`   | Display     | Recent searches sidebar                 |
| `ErrorState`      | Display     | Error message + retry/dismiss           |

### State Management

```javascript
// Custom hooks for clean separation of UI and logic
const { weather, forecast, loading, error, searchCity, refresh } = useWeather();
const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();
```

---

## 🚀 Getting Started

### 1. Get OpenWeather API Key (Free)
Sign up at [openweathermap.org](https://openweathermap.org/api) — free tier is sufficient.

### 2. Start Backend
```bash
cd backend
npm install
node server.js
# → Server runs on http://localhost:5002
```

### 3. Start Frontend
```bash
cd frontend
npm install
npm run dev
# → Vite runs on http://localhost:5174
```

### 4. Use the App
Open `http://localhost:5174`, paste your API key in the popup, and search any city!

---

## 🎨 UX/UI Features

- **Real weather icons** from OpenWeather CDN
- **Dark theme** with CSS custom properties
- **Skeleton loading** with shimmer animation
- **Smooth transitions** — fadeIn for cards, starPop for favorites
- **Responsive design** — adapts from desktop to mobile
- **Error handling** — visual error card with retry option
- **Input validation** — API key format check (32 hex chars)
- **Cache indicator** — shows when data is served from cache

---

## 🧠 Key Technical Patterns Demonstrated

- **Promise.all** — parallel API calls (weather + forecast simultaneously)
- **Cache-first strategy** — checks SQLite before hitting external API
- **Custom Error hierarchy** — `WeatherAPIError` with meaningful status codes
- **Rate limiting** with `express-rate-limit`
- **Custom React hooks** — `useWeather`, `useFavorites` for clean logic separation
- **Optimistic UI** with loading skeletons
- **Auto-save** — search history saved on every successful query
- **UNIQUE constraints** — SQLite prevents duplicate favorites automatically

---

## 🚧 Future Upgrades

- [ ] Authentication (JWT) & user-scoped data
- [ ] Full-text search & autocomplete
- [ ] Dark/Light mode toggle
- [ ] Toast notifications
- [ ] Geolocation — weather for current location
- [ ] Docker & Docker Compose
- [ ] Automated tests (Jest + Supertest)
- [ ] Migration to PostgreSQL

---

*Built with ❤️ as a portfolio project demonstrating full-stack JavaScript development with external API integration.*
