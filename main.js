document.getElementById("getweather").addEventListener("click", function () {
  const city = document.getElementById("city").value;
  const apiKey = "8ccc75dc3f678320adcd2c95ed943c81"
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error("City not found");
      return response.json();
    })
    .then(data => {
      const weatherMain = data.weather[0].main.toLowerCase();

      // Background switch
      document.body.className = "default";
      if (weatherMain.includes("cloud")) document.body.className = "clouds";
      else if (weatherMain.includes("rain")) document.body.className = "rain";
      else if (weatherMain.includes("snow")) document.body.className = "snow";
      else if (weatherMain.includes("thunder")) document.body.className = "thunderstorm";
      else if (weatherMain.includes("clear")) document.body.className = "sunny";

      // Update info
      document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;
      document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
      document.getElementById("description").textContent = data.weather[0].description;
      document.getElementById("humidity").textContent = `${data.main.humidity}%`;
      document.getElementById("wind").textContent = `${data.wind.speed} m/s`;

      // SVG illustrations
      const iconContainer = document.getElementById("weatherIcon");
      iconContainer.innerHTML = getWeatherSVG(weatherMain);
    })
    .catch(error => {
      document.getElementById("cityName").textContent = error.message;
      document.getElementById("temperature").textContent = "--°C";
      document.getElementById("description").textContent = "---";
      document.getElementById("humidity").textContent = "--%";
      document.getElementById("wind").textContent = "-- m/s";
      document.getElementById("weatherIcon").innerHTML = "";
    });
});

// Embedded SVGs
function getWeatherSVG(condition) {
  if (condition.includes("cloud"))
    return `<svg viewBox="0 0 64 64" width="100%" height="100%">
      <ellipse cx="32" cy="40" rx="20" ry="12" fill="#ccc"/>
      <ellipse cx="22" cy="36" rx="12" ry="10" fill="#ddd"/>
      <ellipse cx="42" cy="36" rx="12" ry="10" fill="#ddd"/>
    </svg>`;

  if (condition.includes("rain"))
    return `<svg viewBox="0 0 64 64" width="100%" height="100%">
      <ellipse cx="32" cy="28" rx="20" ry="12" fill="#ccc"/>
      <line x1="20" y1="45" x2="20" y2="60" stroke="#00f" stroke-width="3"/>
      <line x1="32" y1="45" x2="32" y2="60" stroke="#00f" stroke-width="3"/>
      <line x1="44" y1="45" x2="44" y2="60" stroke="#00f" stroke-width="3"/>
    </svg>`;

  if (condition.includes("snow"))
    return `<svg viewBox="0 0 64 64" width="100%" height="100%">
      <ellipse cx="32" cy="28" rx="20" ry="12" fill="#ccc"/>
      <text x="50%" y="55%" font-size="20" fill="#00f" text-anchor="middle">*</text>
    </svg>`;

  if (condition.includes("thunder"))
    return `<svg viewBox="0 0 64 64" width="100%" height="100%">
      <ellipse cx="32" cy="28" rx="20" ry="12" fill="#ccc"/>
      <polygon points="28,36 36,36 30,50 38,50" fill="yellow"/>
    </svg>`;

  if (condition.includes("clear"))
    return `<svg viewBox="0 0 64 64" width="100%" height="100%">
      <circle cx="32" cy="32" r="14" fill="orange"/>
    </svg>`;

  return `<svg viewBox="0 0 64 64" width="100%" height="100%">
    <circle cx="32" cy="32" r="10" fill="gray"/>
  </svg>`;
}
