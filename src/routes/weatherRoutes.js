const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weatherController');
const validator = require('../middleware/validator');

router.get('/current',
  validator.validateCity,
  weatherController.getCurrentWeather
);

router.get('/forecast',
  validator.validateCity,
  weatherController.getForecast
);

router.get('/coordinates',
  validator.validateCoordinates,
  weatherController.getWeatherByCoordinates
);

module.exports = router;