class DataTransformer {
  static filterData(data) {
    return data.filter(item => item.precip > 0 || item.temp !== undefined);
  }

  static mapData(data) {
    return data.map(item => ({
      timestamp: item.dt || item.timestamp,
      temperature: ((item.temp || item.tmx || 0) - 273.15) * 9/5 + 32,
      humidity: item.humidity || item.rh || 0,
      rainAmount: item.precip || item.rain?.mm || 0,
      windSpeed: item.wind_speed || item.wind?.speed || 0,
      weatherDescription: item.weather?.[0]?.description || 'Unknown',
      weatherIcon: item.weather?.[0]?.icon || null
    }));
  }

  static reduceData(data) {
    if (!data || data.length === 0) {
      return { averageTemp: 0, maxTemp: 0, minTemp: 0, totalRain: 0, averageHumidity: 0, count: 0 };
    }

    const temps = data.map(item => item.temperature);
    return {
      averageTemp: parseFloat((temps.reduce((a, b) => a + b, 0) / data.length).toFixed(1)),
      maxTemp: parseFloat(Math.max(...temps).toFixed(1)),
      minTemp: parseFloat(Math.min(...temps).toFixed(1)),
      totalRain: parseFloat(data.reduce((sum, item) => sum + item.rainAmount, 0).toFixed(2)),
      averageHumidity: parseFloat((data.reduce((sum, item) => sum + item.humidity, 0) / data.length).toFixed(1)),
      count: data.length
    };
  }

  static transform(rawData) {
    const filtered = this.filterData(rawData);
    const mapped = this.mapData(filtered);
    const summary = this.reduceData(mapped);
    return { data: mapped, summary };
  }
}

module.exports = DataTransformer;