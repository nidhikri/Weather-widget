# City Weather Lookup Widget

A simple web app that allows users to search for a city and view its current weather using the **Open-Meteo APIs**.

## Features

- Search weather by city name
- Displays city, country, temperature, and wind speed
- Handles errors:
  - Empty input
  - City not found
  - Missing weather data
  - Failed API requests
- Shows loading message while fetching data

## APIs Used

### Geocoding API
Converts a city name into latitude and longitude.

Docs: https://open-meteo.com/en/docs/geocoding-api

Example:

https://geocoding-api.open-meteo.com/v1/search?name=tokyo&count=1&language=en&format=json


### Weather Forecast API
Fetches current weather using coordinates.

Docs: https://open-meteo.com/en/docs

Example:

https://api.open-meteo.com/v1/forecast?latitude=35.68&longitude=139.76&current_weather=true


## How It Works

1. User enters a city name.
2. Geocoding API returns latitude and longitude.
3. Weather Forecast API fetches current weather using those coordinates.
4. The page displays:
   - City
   - Country
   - Temperature
   - Wind speed

## Tech Stack

- HTML
- CSS
- JavaScript (Fetch API)

## Project Structure


city-weather-widget
│
├── index.html
├── style.css
├── script.js
└── README.md


## Learning Outcomes

- Reading API documentation
- Working with external APIs
- Handling asynchronous JavaScript (`fetch`)
- Debugging with Postman and browser DevTools