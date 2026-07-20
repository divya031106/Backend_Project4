const validator = {
  validateCity: (req, res, next) => {
    const { city } = req.query;
    
    if (!city || city.trim().length < 2) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'City name must be at least 2 characters long'
      });
    }
    
    if (!/^[a-zA-Z\s\-]+$/.test(city)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'City name contains invalid characters'
      });
    }
    
    req.query.city = city.trim();
    next();
  },

  validateCoordinates: (req, res, next) => {
    const { lat, lon } = req.query;
    
    const latNum = parseFloat(lat);
    const lonNum = parseFloat(lon);
    
    if (isNaN(latNum) || latNum < -90 || latNum > 90) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Latitude must be between -90 and 90'
      });
    }
    
    if (isNaN(lonNum) || lonNum < -180 || lonNum > 180) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Longitude must be between -180 and 180'
      });
    }
    
    next();
  }
};

module.exports = validator;