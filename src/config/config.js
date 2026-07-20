require('dotenv').config();

module.exports = {
  server: {
    port: parseInt(process.env.PORT, 10) || 3000,
    env: process.env.NODE_ENV || 'development'
  },
  weatherApi: {
    key: process.env.WEATHER_API_KEY,
    url: process.env.WEATHER_API_URL || 'https://api.openweathermap.org/data/2.5',
    timeout: parseInt(process.env.WEATHER_API_TIMEOUT, 10) || 5000
  },
  cache: {
    ttl: parseInt(process.env.CACHE_TTL, 10) || 300,
    maxItems: parseInt(process.env.CACHE_MAX_ITEMS, 10) || 100
  },
  retry: {
    maxAttempts: 3,
    baseDelay: 1000,
    maxDelay: 10000
  }
};