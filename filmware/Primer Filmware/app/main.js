// Simula datos del ESP32 (en una implementación real, se haría un fetch)
function fetchSensorData() {
  // Esto deberías cambiarlo si conectás el ESP32 a través de una API o WebSocket
  const temperatura = (Math.random() * 10 + 20).toFixed(1);
  const humedad = (Math.random() * 30 + 40).toFixed(1);

  localStorage.setItem("temp", temperatura);
  localStorage.setItem("hum", humedad);

  document.getElementById("temp").textContent = `${temperatura} °C`;
  document.getElementById("hum").textContent = `${humedad} %`;
}

// Cargar datos guardados al iniciar
function loadStoredData() {
  const temp = localStorage.getItem("temp");
  const hum = localStorage.getItem("hum");

  if (temp) document.getElementById("temp").textContent = `${temp} °C`;
  if (hum) document.getElementById("hum").textContent = `${hum} %`;
}

// Modo oscuro / claro
const themeSwitch = document.getElementById("theme-switch");
themeSwitch.addEventListener("change", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Cargar tema guardado
function loadTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeSwitch.checked = true;
  }
}

// Ejecutar al cargar la página
window.addEventListener("DOMContentLoaded", () => {
  loadStoredData();
  loadTheme();
  fetchSensorData();

  // Simula actualización cada 10 segundos
  setInterval(fetchSensorData, 10000);
});