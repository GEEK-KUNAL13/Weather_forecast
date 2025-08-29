

    document.addEventListener('DOMContentLoaded', () => {
        // --- DOM Elements ---
        const cityInput = document.getElementById('city-input');
        const searchBtn = document.getElementById('search-btn');
        const locationBtn = document.getElementById('location-btn');
        const messageBox = document.getElementById('message-box');
        const messageText = document.getElementById('message-text');

        // --- API Configuration ---
        // IMPORTANT: Replace with your own OpenWeatherMap API key
        const apiKey = 'c75ebc694cd0de77b0dbd616983aa203'; 
        const apiUrl = 'https://api.openweathermap.org/data/2.5/';

        // --- Weather Icon Mapping ---
        const weatherIcons = {
            'Clear': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" class="w-full h-full"><path d="M41.5 32A9.5 9.5 0 1 1 32 22.5 9.5 9.5 0 0 1 41.5 32zM32 6a2 2 0 0 1 2 2v4a2 2 0 0 1-4 0V8a2 2 0 0 1 2-2zm0 44a2 2 0 0 1 2 2v4a2 2 0 0 1-4 0v-4a2 2 0 0 1 2-2zm17.66-39.66a2 2 0 0 1 2.83 0l2.83 2.83a2 2 0 1 1-2.83 2.83l-2.83-2.83a2 2 0 0 1 0-2.83zM10.68 49.66a2 2 0 0 1 2.83 0l2.83 2.83a2 2 0 0 1-2.83 2.83l-2.83-2.83a2 2 0 0 1 0-2.83zM58 32a2 2 0 0 1-2 2h-4a2 2 0 0 1 0-4h4a2 2 0 0 1 2 2zM8 32a2 2 0 0 1-2 2H2a2 2 0 0 1 0-4h4a2 2 0 0 1 2 2zm41.66 17.66a2 2 0 0 1 0 2.83l-2.83 2.83a2 2 0 1 1-2.83-2.83l2.83-2.83a2 2 0 0 1 2.83 0zM13.51 13.51a2 2 0 0 1 0 2.83l-2.83 2.83a2 2 0 1 1-2.83-2.83l2.83-2.83a2 2 0 0 1 2.83 0z" fill="#FFC107"/></svg>`,
            'Clouds': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" class="w-full h-full"><path d="M47.5 32.5A10.5 10.5 0 0 1 37 43H21a9.5 9.5 0 1 1 0-19h2.5a13.5 13.5 0 1 1 24 0z" fill="#90A4AE"/></svg>`,
            'Rain': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" class="w-full h-full"><path d="M47.5 32.5A10.5 10.5 0 0 1 37 43H21a9.5 9.5 0 1 1 0-19h2.5a13.5 13.5 0 1 1 24 0z" fill="#607D8B"/><path d="M28 45v10l-4-4m8 6v10l-4-4m8-6v10l-4-4" fill="none" stroke="#2196F3" stroke-width="2" stroke-linecap="round"/></svg>`,
            'Drizzle': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" class="w-full h-full"><path d="M47.5 32.5A10.5 10.5 0 0 1 37 43H21a9.5 9.5 0 1 1 0-19h2.5a13.5 13.5 0 1 1 24 0z" fill="#78909C"/><path d="M28 45v6l-2-2m6 0v6l-2-2m6-4v6l-2-2" fill="none" stroke="#4FC3F7" stroke-width="2" stroke-linecap="round"/></svg>`,
            'Thunderstorm': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" class="w-full h-full"><path d="M47.5 32.5A10.5 10.5 0 0 1 37 43H21a9.5 9.5 0 1 1 0-19h2.5a13.5 13.5 0 1 1 24 0z" fill="#455A64"/><path d="m32 43-4 6h8l-4 6" fill="none" stroke="#FFEB3B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
            'Snow': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" class="w-full h-full"><path d="M47.5 32.5A10.5 10.5 0 0 1 37 43H21a9.5 9.5 0 1 1 0-19h2.5a13.5 13.5 0 1 1 24 0z" fill="#B0BEC5"/><g fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"><path d="m28 45 4 4m0-4-4 4m2-8v8m-6 2 4 4m0-4-4 4m2-8v8m12-4 4 4m0-4-4 4m2-8v8"/></g></svg>`,
            'Mist': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" class="w-full h-full"><path d="M47.5 32.5A10.5 10.5 0 0 1 37 43H21a9.5 9.5 0 1 1 0-19h2.5a13.5 13.5 0 1 1 24 0z" fill="#90A4AE"/><g fill="none" stroke="#E0E0E0" stroke-width="2" stroke-linecap="round"><path d="M17 48h30M19 52h26M21 56h22"/></g></svg>`,
            'default': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" class="w-full h-full"><path d="M47.5 32.5A10.5 10.5 0 0 1 37 43H21a9.5 9.5 0 1 1 0-19h2.5a13.5 13.5 0 1 1 24 0z" fill="#90A4AE"/></svg>`
        };

        // --- Event Listeners ---
        searchBtn.addEventListener('click', () => {
            const city = cityInput.value.trim();
            if (city) {
                getWeatherData(city);
            } else {
                showMessage('Please enter a city name.');
            }
        });

        cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });

        locationBtn.addEventListener('click', () => {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(position => {
                    const { latitude, longitude } = position.coords;
                    getWeatherByCoords(latitude, longitude);
                }, () => {
                    showMessage('Unable to retrieve your location.');
                });
            } else {
                showMessage('Geolocation is not supported by your browser.');
            }
        });

        // --- Functions ---

        /**
         * Fetches weather data by city name
         * @param {string} city 
         */
        const getWeatherData = async (city) => {
            if (apiKey === 'YOUR_API_KEY_HERE') {
                showMessage("Please replace 'YOUR_API_KEY_HERE' with your actual OpenWeatherMap API key.");
                return;
            }
            try {
                const weatherResponse = await fetch(`${apiUrl}weather?q=${city}&appid=${apiKey}&units=metric`);
                if (!weatherResponse.ok) throw new Error('City not found.');
                const weatherData = await weatherResponse.json();
                
                const forecastResponse = await fetch(`${apiUrl}forecast?q=${city}&appid=${apiKey}&units=metric`);
                if (!forecastResponse.ok) throw new Error('Forecast not found.');
                const forecastData = await forecastResponse.json();
                
                updateUI(weatherData, forecastData);
            } catch (error) {
                showMessage(error.message);
            }
        };

        /**
         * Fetches weather data by coordinates
         * @param {number} lat 
         * @param {number} lon 
         */
        const getWeatherByCoords = async (lat, lon) => {
            if (apiKey === 'YOUR_API_KEY_HERE') {
                showMessage("Please replace 'YOUR_API_KEY_HERE' with your actual OpenWeatherMap API key.");
                return;
            }
            try {
                const weatherResponse = await fetch(`${apiUrl}weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`);
                if (!weatherResponse.ok) throw new Error('Location not found.');
                const weatherData = await weatherResponse.json();

                const forecastResponse = await fetch(`${apiUrl}forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`);
                if (!forecastResponse.ok) throw new Error('Forecast not found.');
                const forecastData = await forecastResponse.json();

                updateUI(weatherData, forecastData);
            } catch (error) {
                showMessage(error.message);
            }
        };

        /**
         * Updates the UI with fetched weather data
         * @param {object} weatherData 
         * @param {object} forecastData 
         */
        const updateUI = (weatherData, forecastData) => {
            // Update current weather
            document.getElementById('city-name').textContent = weatherData.name;
            document.getElementById('weather-description').textContent = weatherData.weather[0].description;
            document.getElementById('temperature').textContent = `${Math.round(weatherData.main.temp)}°C`;
            
            const mainWeather = weatherData.weather[0].main;
            document.getElementById('weather-icon').innerHTML = weatherIcons[mainWeather] || weatherIcons['default'];

            // Update details
            document.getElementById('humidity').textContent = `${weatherData.main.humidity}%`;
            document.getElementById('wind-speed').textContent = `${weatherData.wind.speed} m/s`;
            document.getElementById('feels-like').textContent = `${Math.round(weatherData.main.feels_like)}°C`;
            document.getElementById('pressure').textContent = `${weatherData.main.pressure} hPa`;

            // Update 5-day forecast
            const forecastContainer = document.getElementById('forecast');
            forecastContainer.innerHTML = ''; // Clear previous forecast

            // Filter to get one forecast per day (e.g., at noon)
            const dailyForecasts = forecastData.list.filter(item => item.dt_txt.includes("12:00:00"));

            dailyForecasts.forEach(day => {
                const date = new Date(day.dt * 1000);
                const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
                const temp = Math.round(day.main.temp);
                const weatherMain = day.weather[0].main;
                const icon = weatherIcons[weatherMain] || weatherIcons['default'];

                const forecastCard = `
                    <div class="forecast-card glass-effect flex-shrink-0 w-32 p-4 rounded-2xl flex flex-col items-center text-center">
                        <p class="font-semibold text-lg">${dayName}</p>
                        <div class="w-16 h-16 my-2">${icon}</div>
                        <p class="text-xl">${temp}°C</p>
                    </div>
                `;
                forecastContainer.innerHTML += forecastCard;
            });
        };

        /**
         * Shows a message to the user
         * @param {string} message 
         */
        const showMessage = (message) => {
            messageText.textContent = message;
            messageBox.classList.remove('hidden');
            setTimeout(() => {
                messageBox.classList.add('hidden');
            }, 3000);
        };

        // --- Initial Load ---
        // Load weather for a default city on startup
        getWeatherData('London');
    });
   