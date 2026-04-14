// Javascript

let inputElement = document.getElementById("WeatherText");
const WeatherBtn = document.getElementById("weather-btn");

WeatherBtn.addEventListener("click", function() {
  const value = inputElement.value;

  if (value.trim() === "") return;

 window.location.href = `result.html?text=${encodeURIComponent(value)}`;

});