// DOM Elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherInfo = document.getElementById("weatherInfo");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const darkModeToggle = document.getElementById("darkModeToggle");

// Weather display elements
const cityName = document.getElementById("cityName");
const currentDate = document.getElementById("currentDate");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const pressure = document.getElementById("pressure");
const errorMessage = document.getElementById("errorMessage");

// App state
let isDemoMode = true; // API anahtarı yoksa demo modu kullanılır

// Initialize app
document.addEventListener("DOMContentLoaded", function () {
  initializeDarkMode();
  setupEventListeners();
  updateCurrentDate();

  // Check if API key is configured
  if (API_KEY === "YOUR_API_KEY_HERE") {
    console.log(
      "Demo modunda çalışıyor. Gerçek hava durumu verileri için API anahtarı gerekli."
    );
    isDemoMode = true;
  } else {
    isDemoMode = false;
  }
});

// Dark mode functionality
function initializeDarkMode() {
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add("dark");
  }
}

function toggleDarkMode() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

// Event listeners
function setupEventListeners() {
  darkModeToggle.addEventListener("click", toggleDarkMode);
  searchBtn.addEventListener("click", handleSearch);
  cityInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      handleSearch();
    }
  });

  // Auto-focus on input
  cityInput.focus();
}

// Search functionality
async function handleSearch() {
  const city = cityInput.value.trim();

  if (!city) {
    showError("Lütfen bir şehir adı girin.");
    return;
  }

  showLoading();

  try {
    let weatherData;

    if (isDemoMode) {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      weatherData = WeatherAPI.getDemoWeatherData(city);
    } else {
      weatherData = await WeatherAPI.getWeatherByCity(city);
    }

    displayWeatherData(weatherData);
  } catch (err) {
    showError(err.message);
  }
}

// Display functions
function showLoading() {
  hideAllSections();
  loading.classList.remove("hidden");
}

function showError(message) {
  hideAllSections();
  errorMessage.textContent = message;
  error.classList.remove("hidden");
}

function hideAllSections() {
  weatherInfo.classList.add("hidden");
  loading.classList.add("hidden");
  error.classList.add("hidden");
}

function displayWeatherData(data) {
  hideAllSections();

  // Update weather information
  cityName.textContent = `${data.city}, ${data.country}`;
  weatherIcon.textContent = WeatherAPI.getWeatherIcon(
    data.weatherId,
    data.icon
  );
  temperature.textContent = `${data.temperature}°C`;
  description.textContent = data.description;
  feelsLike.textContent = `${data.feelsLike}°C`;
  humidity.textContent = `${data.humidity}%`;
  windSpeed.textContent = `${data.windSpeed} km/h`;
  pressure.textContent = `${data.pressure} hPa`;

  // Show weather info with animation
  weatherInfo.classList.remove("hidden");
  weatherInfo.classList.add("animate-slide-up");

  // Clear input
  cityInput.value = "";
}

function updateCurrentDate() {
  const now = new Date();
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };

  currentDate.textContent = now.toLocaleDateString("tr-TR", options);
}

// Update date every minute
setInterval(updateCurrentDate, 60000);

// Keyboard shortcuts
document.addEventListener("keydown", function (e) {
  // Ctrl/Cmd + K to focus search
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    cityInput.focus();
    cityInput.select();
  }

  // Escape to clear search
  if (e.key === "Escape") {
    cityInput.value = "";
    cityInput.focus();
  }
});

// Add some popular cities for quick testing
const popularCities = ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya"];

// Add click-to-search functionality for popular cities (optional enhancement)
function addPopularCitiesHints() {
  cityInput.addEventListener("focus", function () {
    if (!this.value) {
      this.placeholder = `Örnek: ${
        popularCities[Math.floor(Math.random() * popularCities.length)]
      }`;
    }
  });

  cityInput.addEventListener("blur", function () {
    this.placeholder = "Şehir adı girin...";
  });
}

// Initialize popular cities hints
addPopularCitiesHints();
