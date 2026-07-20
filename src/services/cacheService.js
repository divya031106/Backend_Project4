const NodeCache = require('node-cache');
const config = require('../config/config');

class CacheService {
  constructor() {
    this.cache = new NodeCache({
      stdTTL: config.cache.ttl,
      maxKeys: config.cache.maxItems
    });
  }

  get(key) {
    return this.cache.get(key);
  }

  set(key, value) {
    return this.cache.set(key, value);
  }

  delete(key) {
    return this.cache.del(key);
  }

  clear() {
    return this.cache.flushAll();
  }

  has(key) {
    return this.cache.has(key);
  }

  getStats() {
    return this.cache.getStats();
  }
}

module.exports = new CacheService();