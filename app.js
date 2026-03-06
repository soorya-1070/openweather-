// OpenWeatherMap API
const API_KEY = "";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

// Wait until DOM loads
document.addEventListener("DOMContentLoaded", function () {

const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const weatherDisplay = document.getElementById("weather-display");

// Fetch weather
async function getWeather(city){

showLoading();

const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;

try{

const response = await axios.get(url);

displayWeather(response.data);

}

catch(error){

console.error("Error:", error);

if(error.response && error.response.status === 404){

showError("❌ City not found. Check spelling.");

}else{

showError("⚠️ Failed to fetch weather data.");

}

}

}

// Display weather
function displayWeather(data){

const cityName = data.name;
const temperature = Math.round(data.main.temp);
const description = data.weather[0].description;
const icon = data.weather[0].icon;

const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

weatherDisplay.innerHTML = `

<div class="weather-info">

<h2 class="city-name">${cityName}</h2>

<img src="${iconUrl}" class="weather-icon">

<div class="temperature">${temperature}°C</div>

<p class="description">${description}</p>

</div>

`;

}

// Loading spinner
function showLoading(){

weatherDisplay.innerHTML = `

<div class="loading-container">

<div class="spinner"></div>

<p>Loading weather...</p>

</div>

`;

}

// Error message
function showError(message){

weatherDisplay.innerHTML = `

<div class="error-message">

<p>${message}</p>

</div>

`;

}

// Button click event
searchBtn.addEventListener("click", function(){

const city = cityInput.value.trim();

if(!city){
showError("⚠️ Please enter a city name.");
return;
}

getWeather(city);

cityInput.value = "";

});

// Enter key search
cityInput.addEventListener("keypress", function(event){

if(event.key === "Enter"){
searchBtn.click();
}

});

});