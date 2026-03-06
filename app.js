// Your OpenWeatherMap API Key
const API_KEY = 'd9caed5c0a39c9abf9db142d7939caa0';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Function to fetch weather data
async function getWeather(city) {
    const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const response = await axios.get(url);
        console.log('Weather Data:', response.data);
        displayWeather(response.data);
    } catch (error) {
        console.error('Error fetching weather:', error);
        showError('Could not fetch weather data. Please try again.');
    }
}

// Function to display weather data
function displayWeather(data) {
    const cityName = data.name;
    const temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    const weatherHTML = `
        <div class="weather-info">
            <h2 class="city-name">${cityName}</h2>
            <img src="${iconUrl}" alt="${description}" class="weather-icon">
            <div class="temperature">${temperature}°C</div>
            <p class="description">${description}</p>
        </div>
    `;
    document.getElementById('weather-display').innerHTML = weatherHTML;
}

// Function to show error messages
function showError(message) {
    document.getElementById('weather-display').innerHTML =
        `<p class="loading">${message}</p>`;
}

// Attach event listener to the search button
document.getElementById('search-btn').addEventListener('click', function() {
    const city = document.getElementById('city-input').value.trim();
    if (city) {
        getWeather(city);
    } else {
        showError('Please enter a city name.');
    }
});

// Optionally, fetch default weather on page load
getWeather('London');
