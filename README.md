# Project 4: Third-Party API Integration

## Weather API Service

### Overview
A secure, resilient backend service that fetches and processes weather data from OpenWeatherMap API.

### Architecture

#### Role 1: The Vault (Credential Safeguarding)
- API keys stored in `.env` file
- `.env` added to `.gitignore`
- Config module validates required variables

#### Role 2: The Messenger (Managing Latency)
- Async/await for non-blocking operations
- Caching with NodeCache
- Retry logic with exponential backoff
- Axios for HTTP requests with timeout configuration

#### Role 3: The Translator (Schema Alignment)
- `filter()` - Removes unnecessary records
- `map()` - Extracts specific data points
- `reduce()` - Aggregates data into summary

#### Role 4: The Shield (Resilience Engineering)
- Try-catch blocks for error containment
- Circuit breaker via retry logic
- Graceful fallbacks
- Comprehensive error logging

### Installation

```bash
npm install