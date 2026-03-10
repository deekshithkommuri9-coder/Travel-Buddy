// Weather Integration using OpenWeatherMap API

// IMPORTANT: Add your OpenWeatherMap API key here
const WEATHER_API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your actual API key
const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const weatherCity = document.getElementById('weatherCity');
const searchWeather = document.getElementById('searchWeather');
const refreshWeather = document.getElementById('refreshWeather');
const weatherContainer = document.getElementById('weatherContainer');
const weatherLoading = document.getElementById('weatherLoading');

let currentCity = 'London'; // Default city

// Search weather
searchWeather.addEventListener('click', () => {
    const city = weatherCity.value.trim();
    if (city) {
        currentCity = city;
        fetchWeather(city);
    } else {
        showToast('Please enter a city name', 'error');
    }
});

// Refresh weather
refreshWeather.addEventListener('click', () => {
    fetchWeather(currentCity);
});

// Enter key to search
weatherCity.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWeather.click();
    }
});

// Fetch weather data
async function fetchWeather(city) {
    if (WEATHER_API_KEY === 'YOUR_API_KEY_HERE') {
        weatherContainer.innerHTML = `
            <div class="glass-card weather-card" data-testid="weather-error-card">
                <i class="ph ph-warning" style="font-size: 3rem; color: var(--warning); margin-bottom: 1rem;"></i>
                <h3 style="color: var(--warning); margin-bottom: 1rem;">API Key Required</h3>
                <p style="text-align: center; line-height: 1.8;" data-testid="weather-error-message">
                    Please add your OpenWeatherMap API key to <strong>js/weather.js</strong><br>
                    Get your free API key at: <a href="https://openweathermap.org/api" target="_blank" style="color: var(--primary); font-weight: 600;">openweathermap.org/api</a><br>
                    <small style="opacity: 0.7;">(It takes 10-15 minutes to activate)</small>
                </p>
            </div>
        `;
        return;
    }
    
    weatherLoading.style.display = 'flex';
    weatherContainer.innerHTML = '';
    
    try {
        const response = await fetch(
            `${WEATHER_API_URL}?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
        );
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found');
            } else if (response.status === 401) {
                throw new Error('Invalid API key');
            } else {
                throw new Error('Failed to fetch weather data');
            }
        }
        
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        weatherLoading.style.display = 'none';
        weatherContainer.innerHTML = `
            <div class="glass-card weather-card" data-testid="weather-error-card">
                <i class="ph ph-x-circle" style="font-size: 3rem; color: var(--danger); margin-bottom: 1rem;"></i>
                <h3 style="color: var(--danger);">Error</h3>
                <p data-testid="weather-error-message">${error.message}</p>
            </div>
        `;
        showToast(error.message, 'error');
    }
}

// Display weather data
function displayWeather(data) {
    weatherLoading.style.display = 'none';
    
    const { name, main, weather, wind } = data;
    const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
    
    // Change background based on weather
    changeWeatherBackground(weather[0].main.toLowerCase());
    
    weatherContainer.innerHTML = `
        <div class="glass-card weather-card" data-testid="weather-display-card">
            <h3 style="font-size: 1.75rem; margin-bottom: 1rem;" data-testid="weather-city-name">${name}</h3>
            <img src="${iconUrl}" alt="${weather[0].description}" class="weather-icon" data-testid="weather-icon">
            <div class="weather-temp" data-testid="weather-temperature">${Math.round(main.temp)}°C</div>
            <div class="weather-condition" data-testid="weather-condition">${weather[0].description}</div>
            
            <div class="weather-details">
                <div class="weather-detail" data-testid="weather-humidity">
                    <i class="ph ph-drop"></i>
                    <p>Humidity</p>
                    <strong data-testid="weather-humidity-value">${main.humidity}%</strong>
                </div>
                <div class="weather-detail" data-testid="weather-wind">
                    <i class="ph ph-wind"></i>
                    <p>Wind Speed</p>
                    <strong data-testid="weather-wind-value">${wind.speed} m/s</strong>
                </div>
                <div class="weather-detail" data-testid="weather-feels-like">
                    <i class="ph ph-thermometer"></i>
                    <p>Feels Like</p>
                    <strong data-testid="weather-feels-like-value">${Math.round(main.feels_like)}°C</strong>
                </div>
            </div>
        </div>
    `;
}

// Change background based on weather
function changeWeatherBackground(condition) {
    const body = document.body;
    
    // Remove previous weather classes
    body.classList.remove('weather-clear', 'weather-clouds', 'weather-rain', 'weather-snow');
    
    // Add appropriate class
    if (condition.includes('clear')) {
        body.classList.add('weather-clear');
    } else if (condition.includes('cloud')) {
        body.classList.add('weather-clouds');
    } else if (condition.includes('rain') || condition.includes('drizzle')) {
        body.classList.add('weather-rain');
    } else if (condition.includes('snow')) {
        body.classList.add('weather-snow');
    }
}

// Load default weather on page load
if (document.getElementById('weatherPage')) {
    // Only load if on dashboard page
    setTimeout(() => {
        if (WEATHER_API_KEY !== 'YOUR_API_KEY_HERE') {
            fetchWeather(currentCity);
        }
    }, 500);
}