const cityInput = document.getElementById("cityInput");
const weatherButton = document.getElementById("weatherButton");
const details = document.getElementById("details");

function clearDetails(){
  details.innerText = "";
}

weatherButton.addEventListener("click", () => {

  const val = cityInput.value.trim();

  clearDetails();

  if(!val){
    details.innerText = "Please enter a city";
    return;
  }

  details.innerText = "Loading weather...";

  const geoApi = `https://geocoding-api.open-meteo.com/v1/search?name=${val}&language=en&format=json&count=1`;

  fetch(geoApi)
  .then(function(response){
    if (!response.ok){
      throw new Error("Server Error " + response.status);
    }
    return response.json();
  })
  .then(function(data){

    if (!data.results){
      details.innerText = "City not found";
      return;
    }

    const place = data.results[0];

    const latitude = place.latitude;
    const longitude = place.longitude;
    const city = place.name;
    const country = place.country;

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

    return fetch(weatherUrl)
    .then(function(response){
      if (!response.ok){
        throw new Error("Weather API Error " + response.status);
      }
      return response.json();
    })
    .then(function(weatherData){

      if(!weatherData.current_weather){
        details.innerText = "Missing weather data";
        return;
      }

      const temp = weatherData.current_weather.temperature;
      const windspeed = weatherData.current_weather.windspeed;

      details.innerText = `City: ${city}
Country: ${country}
Temperature: ${temp}°C
Wind Speed: ${windspeed}`;

    });

  })
  .catch(function(error){
    details.innerText = error.message;
  });

});