
from flask import Flask, render_template, jsonify
import requests

app = Flask(__name__)


# ========================================
# HOME PAGE
# ========================================

@app.route("/")
def home():
    return render_template("index.html")


# ========================================
# WEATHER API
# ========================================

@app.route("/weather/<city>")
def get_weather(city):

    try:

        # Step 1: Get city coordinates
        geo_url = "https://geocoding-api.open-meteo.com/v1/search"

        geo_params = {
            "name": city,
            "count": 1,
            "language": "en",
            "format": "json"
        }

        geo_response = requests.get(
            geo_url,
            params=geo_params,
            timeout=10
        )

        geo_response.raise_for_status()

        geo_data = geo_response.json()

        # Check whether city exists
        if not geo_data.get("results"):

            return jsonify({
                "error": "City not found. Please enter a valid city name."
            }), 404

        # Get city details
        place = geo_data["results"][0]

        latitude = place["latitude"]
        longitude = place["longitude"]

        # Step 2: Get weather information
        weather_url = "https://api.open-meteo.com/v1/forecast"

        weather_params = {

            "latitude": latitude,

            "longitude": longitude,

            "current": [
                "temperature_2m",
                "relative_humidity_2m",
                "apparent_temperature",
                "wind_speed_10m",
                "weather_code"
            ],

            "daily": [
                "temperature_2m_max",
                "temperature_2m_min"
            ],

            "timezone": "auto",

            "forecast_days": 5

        }

        response = requests.get(
            weather_url,
            params=weather_params,
            timeout=10
        )

        response.raise_for_status()

        data = response.json()

        # Step 3: Prepare weather data
        current = data["current"]

        daily = data["daily"]

        result = {

            "city": place["name"],

            "country": place.get("country", ""),

            "temperature": current["temperature_2m"],

            "humidity": current["relative_humidity_2m"],

            "feels_like": current["apparent_temperature"],

            "wind": current["wind_speed_10m"],

            "weather_code": current["weather_code"],

            "forecast": {

                "time": daily["time"],

                "temperature_2m_max": daily["temperature_2m_max"],

                "temperature_2m_min": daily["temperature_2m_min"]

            }

        }

        # Step 4: Send data to JavaScript
        return jsonify(result)

    except requests.Timeout:

        return jsonify({
            "error": "Weather service timed out. Please try again."
        }), 504

    except requests.RequestException:

        return jsonify({
            "error": "Unable to connect to weather service."
        }), 503

    except (ValueError, KeyError, TypeError):

        return jsonify({
            "error": "Invalid weather data received. Please try again."
        }), 502


# ========================================
# RUN FLASK APPLICATION
# ========================================

if __name__ == "__main__":

    app.run(debug=True)
