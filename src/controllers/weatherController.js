const weatherService = require('../services/weatherService');
const logger = require('../utils/logger');

class WeatherController {
  async getCurrentWeather(req, res, next) {
    try {
      const { city } = req.query;
      
      if (!city) {
        return res.status(400).json({
          error: 'Bad Request',
          message: 'City parameter is required'
        });
      }

      const data = await weatherService.getCurrentWeather(city);
      res.status(200).json({
        success: true,
        data
      });
    } catch (error) {
      next(error);
    }
  }

  async getForecast(req, res, next) {
    try {
      const { city } = req.query;
      
      if (!city) {
        return res.status(400).json({
          error: 'Bad Request',
          message: 'City parameter is required'
        });
      }

      const data = await weatherService.getForecast(city);
      res.status(200).json({
        success: true,
        data
      });
    } catch (error) {
      next(error);
    }
  }

  async getWeatherByCoordinates(req, res, next) {
    try {
      const { lat, lon } = req.query;
      
      if (!lat || !lon) {
        return res.status(400).json({
          error: 'Bad Request',
          message: 'Latitude and longitude parameters are required'
        });
      }

      const data = await weatherService.getWeatherByCoordinates(
        parseFloat(lat),
        parseFloat(lon)
      );
      res.status(200).json({
        success: true,
        data
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new WeatherController();