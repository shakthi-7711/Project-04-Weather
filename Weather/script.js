

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");

async function getWeather(city) {

    if (!city.trim()) {
        message.textContent = "Please enter a city name.";
        return;
    }

    message.textContent = "Loading weather information...";

    try {

        const currentURL =
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}`;

        const forecastURL =
            `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(city)}&days=5`;

        const currentResponse = await fetch(currentURL);
        const forecastResponse = await fetch(forecastURL);

        const currentData = await currentResponse.json();
        const forecastData = await forecastResponse.json();

        if (!currentResponse.ok || !forecastResponse.ok) {
            throw new Error(
                currentData.error?.message ||
                forecastData.error?.message ||
                "Unable to get weather data."
            );
        }

        displayWeather(currentData);
        displayForecast(forecastData);

        message.textContent = "";

    } catch (error) {

        message.textContent = error.message;
    }
}

function displayWeather(data) {

    document.getElementById("cityName").textContent =
        data.location.name + ", " + data.location.country;

    document.getElementById("date").textContent =
        data.location.localtime;

    document.getElementById("temperature").textContent =
        data.current.temp_c + "°C";

    document.getElementById("condition").textContent =
        data.current.condition.text;

    document.getElementById("weatherIcon").textContent =
        getWeatherEmoji(data.current.condition.text);

    document.getElementById("humidity").textContent =
        data.current.humidity + "%";

    document.getElementById("wind").textContent =
        data.current.wind_kph + " km/h";
}

function displayForecast(data) {

    const forecastContainer =
        document.getElementById("forecast");

    forecastContainer.innerHTML = "";

    data.forecast.forecastday.forEach(day => {

        const forecastCard = document.createElement("div");

        forecastCard.className = "forecast-day";

        forecastCard.innerHTML = `
            <h4>${day.date}</h4>
            <div class="icon">
                ${getWeatherEmoji(day.day.condition.text)}
            </div>
            <p>${day.day.condition.text}</p>
            <h3>${day.day.avgtemp_c}°C</h3>
            <p>Max: ${day.day.maxtemp_c}°C</p>
            <p>Min: ${day.day.mintemp_c}°C</p>
        `;

        forecastContainer.appendChild(forecastCard);
    });
}

function getWeatherEmoji(condition) {

    const text = condition.toLowerCase();

    if (text.includes("sunny")) return "☀️";
    if (text.includes("clear")) return "🌙";
    if (text.includes("rain")) return "🌧️";
    if (text.includes("cloud")) return "☁️";
    if (text.includes("snow")) return "❄️";
    if (text.includes("thunder")) return "⛈️";
    if (text.includes("mist") || text.includes("fog")) return "🌫️";

    return "🌤️";
}

searchBtn.addEventListener("click", () => {
    getWeather(cityInput.value);
});

cityInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        getWeather(cityInput.value);
    }
});
