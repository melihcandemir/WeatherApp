// OpenWeatherMap API configuration
const API_KEY = "3a9af4e4738bd227097f5bce8d0b55cd";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Weather API functions
class WeatherAPI {
  static async getWeatherByCity(cityName) {
    try {
      const url = `${BASE_URL}?q=${encodeURIComponent(
        cityName
      )}&appid=${API_KEY}&units=metric&lang=tr`;
      const response = await fetch(url);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(
            "Şehir bulunamadı. Lütfen geçerli bir şehir adı girin."
          );
        } else if (response.status === 401) {
          throw new Error(
            "API anahtarı geçersiz. Lütfen geçerli bir API anahtarı kullanın."
          );
        } else {
          throw new Error(
            "Hava durumu bilgisi alınamadı. Lütfen tekrar deneyin."
          );
        }
      }

      const data = await response.json();
      return this.formatWeatherData(data);
    } catch (error) {
      if (error.message.includes("Failed to fetch")) {
        throw new Error("İnternet bağlantınızı kontrol edin.");
      }
      throw error;
    }
  }

  static formatWeatherData(data) {
    return {
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      description: data.weather[0].description,
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      windSpeed: Math.round(data.wind.speed * 3.6), // m/s to km/h
      icon: data.weather[0].icon,
      weatherId: data.weather[0].id,
    };
  }

  static getWeatherIcon(weatherId, icon) {
    // Weather condition mapping to emojis
    const weatherIcons = {
      // Thunderstorm
      200: "⛈️",
      201: "⛈️",
      202: "⛈️",
      210: "🌩️",
      211: "🌩️",
      212: "🌩️",
      221: "🌩️",
      230: "⛈️",
      231: "⛈️",
      232: "⛈️",
      // Drizzle
      300: "🌦️",
      301: "🌦️",
      302: "🌦️",
      310: "🌦️",
      311: "🌦️",
      312: "🌦️",
      313: "🌦️",
      314: "🌦️",
      321: "🌦️",
      // Rain
      500: "🌧️",
      501: "🌧️",
      502: "🌧️",
      503: "🌧️",
      504: "🌧️",
      511: "🌨️",
      520: "🌦️",
      521: "🌦️",
      522: "🌦️",
      531: "🌦️",
      // Snow
      600: "🌨️",
      601: "🌨️",
      602: "❄️",
      611: "🌨️",
      612: "🌨️",
      613: "🌨️",
      615: "🌨️",
      616: "🌨️",
      620: "🌨️",
      621: "🌨️",
      622: "❄️",
      // Atmosphere
      701: "🌫️",
      711: "💨",
      721: "🌫️",
      731: "💨",
      741: "🌫️",
      751: "💨",
      761: "💨",
      762: "🌋",
      771: "💨",
      781: "🌪️",
      // Clear
      800: icon.includes("d") ? "☀️" : "🌙",
      // Clouds
      801: icon.includes("d") ? "🌤️" : "☁️",
      802: "⛅",
      803: "☁️",
      804: "☁️",
    };

    return weatherIcons[weatherId] || "🌤️";
  }

  // Demo data for testing without API key
  static getDemoWeatherData(cityName) {
    const demoData = {
      istanbul: {
        city: "İstanbul",
        country: "TR",
        temperature: 22,
        feelsLike: 24,
        description: "parçalı bulutlu",
        humidity: 65,
        pressure: 1013,
        windSpeed: 15,
        weatherId: 801,
        icon: "02d",
      },
      ankara: {
        city: "Ankara",
        country: "TR",
        temperature: 18,
        feelsLike: 19,
        description: "açık",
        humidity: 45,
        pressure: 1020,
        windSpeed: 8,
        weatherId: 800,
        icon: "01d",
      },
      izmir: {
        city: "İzmir",
        country: "TR",
        temperature: 26,
        feelsLike: 28,
        description: "az bulutlu",
        humidity: 70,
        pressure: 1015,
        windSpeed: 12,
        weatherId: 801,
        icon: "02d",
      },
    };

    const cityKey = cityName.toLowerCase().replace("ı", "i");
    return (
      demoData[cityKey] || {
        city: cityName,
        country: "TR",
        temperature: 20,
        feelsLike: 22,
        description: "kapalı",
        humidity: 60,
        pressure: 1010,
        windSpeed: 10,
        weatherId: 804,
        icon: "04d",
      }
    );
  }
}
