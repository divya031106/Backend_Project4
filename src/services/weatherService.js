const axios = require('axios');
const config = require('../config/config');
const logger = require('../utils/logger');
const cacheService = require('./cacheService');
const DataTransformer = require('../utils/transformer');

class WeatherService {
  constructor() {
    this.client = axios.create({
      baseURL: config.weatherApi.url,
      timeout: config.weatherApi.timeout,
      params: {
        appid: config.weatherApi.key,
        units: 'metric'
      }
    });
  }

  async fetchWithRetry(url, params, attempt = 1) {
    try {
      const response = await this.client.get(url, { params });
      return response.data;
    } catch (error) {
      const maxAttempts = config.retry.maxAttempts;
      
      if (attempt < maxAttempts && this._shouldRetry(error)) {
        const delay = Math.min(
          config.retry.baseDelay * Math.pow(2, attempt - 1),
          config.retry.maxDelay
        );
        
        logger.warn(`Retry attempt ${attempt} for ${url}, waiting ${delay}ms`);
        await new Promise(resolve => setTimeout(resolve, delay));
        return this.fetchWithRetry(url, params, attempt + 1);
      }
      
      throw error;
    }
  }

  _shouldRetry(error) {
    return !error.response || error.response.status >= 500 || error.code === 'ECONNABORTED';
  }

  async getCurrentWeather(city) {
    const cacheKey = `current_${city.toLowerCase()}`;
    
    const cached = cacheService.get(cacheKey);
    if (cached) {
      logger.info(`Cache hit for ${city}`);
      return cached;
    }

    try {
      const data = await this.fetchWithRetry('/weather', { q: city });
      
      const transformed = {
        city: data.name,
        country: data.sys?.country || 'Unknown',
        temperature: ((data.main?.temp || 0) * 9/5) + 32,
        feelsLike: ((data.main?.feels_like || 0) * 9/5) + 32,
        humidity: data.main?.humidity || 0,
        pressure: data.main?.pressure || 0,
        windSpeed: data.wind?.speed || 0,
        windDirection: data.wind?.deg || 0,
        weatherDescription: data.weather?.[0]?.description || 'Unknown',
        weatherIcon: data.weather?.[0]?.icon || null,
        visibility: data.visibility || 0,
        timestamp: data.dt || Date.now()
      };

      cacheService.set(cacheKey, transformed);
      logger.info(`Fetched weather for ${city}`);
      return transformed;
    } catch (error) {
      logger.error(`Failed to fetch weather for ${city}: ${error.message}`);
      throw error;
    }
  }

  async getForecast(city) {
    const cacheKey = `forecast_${city.toLowerCase()}`;
    
    const cached = cacheService.get(cacheKey);
    if (cached) {
      logger.info(`Cache hit for forecast ${city}`);
      return cached;
    }

    try {
      const data = await this.fetchWithRetry('/forecast', { q: city });
      
      const hourly = data.list?.slice(0, 24) || [];
      const transformed = DataTransformer.transform(hourly);
      
      const result = {
        city: data.city?.name || city,
        country: data.city?.country || 'Unknown',
        data: transformed.data,
        summary: transformed.summary,
        timestamp: Date.now()
      };

      cacheService.set(cacheKey, result);
      logger.info(`Fetched forecast for ${city}`);
      return result;
    } catch (error) {
      logger.error(`Failed to fetch forecast for ${city}: ${error.message}`);
      throw error;
    }
  }

  async getWeatherByCoordinates(lat, lon) {
    const cacheKey = `coord_${lat}_${lon}`;
    
    const cached = cacheService.get(cacheKey);
    if (cached) {
      return cached;
    }

    try {
      const data = await this.fetchWithRetry('/weather', { lat, lon });
      
      const transformed = {
        city: data.name || 'Unknown',
        country: data.sys?.country || 'Unknown',
        temperature: ((data.main?.temp || 0) * 9/5) + 32,
        feelsLike: ((data.main?.feels_like || 0) * 9/5) + 32,
        humidity: data.main?.humidity || 0,
        pressure: data.main?.pressure || 0,
        windSpeed: data.wind?.speed || 0,
        weatherDescription: data.weather?.[0]?.description || 'Unknown',
        weatherIcon: data.weather?.[0]?.icon || null,
        timestamp: data.dt || Date.now()
      };

      cacheService.set(cacheKey, transformed);
      return transformed;
    } catch (error) {
      logger.error(`Failed to fetch weather for coordinates ${lat},${lon}: ${error.message}`);
      throw error;
    }
  }
}

module.exports = new WeatherService();