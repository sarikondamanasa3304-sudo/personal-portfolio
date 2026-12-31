
// ========================================
// WEATHER FORECAST APP
// ========================================

async function getWeather() {

    const city = document.getElementById("city").value.trim();

    const message = document.getElementById("message");

    const weather = document.getElementById("weather");

    // Check empty city name
    if (city === "") {

        message.textContent = "Please enter a city name!";

        weather.hidden = true;

        return;
    }

    message.textContent = "Loading weather...";

    weather.hidden = true;

    try {

        // Fetch weather data from Flask backend
        const response = await fetch(
            "/weather/" + encodeURIComponent(city)
        );

        const data = await response.json();

        // Check API response
        if (!response.ok) {

            throw new Error(data.error || "City not found");

        }

        // Display city name and country
        document.getElementById("cityName").textContent =
            data.city + ", " + data.country;

        // Display temperature
        document.getElementById("temperature").textContent =
            data.temperature + " °C";

        // Display weather condition
        document.getElementById("condition").textContent =
            getCondition(data.weather_code);

        // Display humidity
        document.getElementById("humidity").textContent =
            data.humidity + "%";

        // Display feels like temperature
        document.getElementById("feels").textContent =
            data.feels_like + " °C";

        // Display wind speed
        document.getElementById("wind").textContent =
            data.wind + " km/h";

        // ========================================
        // DISPLAY 5-DAY FORECAST
        // ========================================

        const forecast = document.getElementById("forecast");

        forecast.innerHTML = "";

        if (
            !data.forecast ||
            !Array.isArray(data.forecast.time) ||
            !Array.isArray(data.forecast.temperature_2m_max) ||
            !Array.isArray(data.forecast.temperature_2m_min)
        ) {

            throw new Error("Forecast data is unavailable");

        }

        data.forecast.time.forEach((date, index) => {

            // Create forecast card
            const day = document.createElement("div");

            day.className = "day";

            // Display day name
            const heading = document.createElement("h4");

            heading.textContent = new Date(date + "T00:00:00")
                .toLocaleDateString("en-US", {
                    weekday: "long"
                });

            // Display maximum and minimum temperature
            const temperature = document.createElement("p");

            temperature.textContent =
                data.forecast.temperature_2m_max[index] + "° / " +
                data.forecast.temperature_2m_min[index] + "°";

            // Add elements to forecast card
            day.appendChild(heading);

            day.appendChild(temperature);

            // Add card to forecast section
            forecast.appendChild(day);

        });

        // Show weather information
        weather.hidden = false;

        message.textContent = "";

    } catch (error) {

        // Display error message
        message.textContent =
            error.message || "Something went wrong!";

        weather.hidden = true;

    }

}


// ========================================
// WEATHER CONDITION FUNCTION
// ========================================

function getCondition(code) {

    if (code === 0) {
        return "Clear Sky";
    }

    if (code >= 1 && code <= 3) {
        return "Partly Cloudy";
    }

    if (code >= 45 && code <= 48) {
        return "Foggy";
    }

    if (code >= 51 && code <= 67) {
        return "Rainy";
    }

    if (code >= 71 && code <= 77) {
        return "Snowy";
    }

    if (code >= 80 && code <= 82) {
        return "Rain Showers";
    }

    if (code >= 85 && code <= 86) {
        return "Snow Showers";
    }

    if (code >= 95 && code <= 99) {
        return "Thunderstorm";
    }

    return "Unknown Weather";

}


// ========================================
// SEARCH USING ENTER KEY
// ========================================

document.getElementById("city").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        getWeather();

    }

});


// ========================================
// END OF SCRIPT
// ========================================
