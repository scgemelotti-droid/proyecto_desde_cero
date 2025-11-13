// 🌊 Pedir nombre al usuario y mostrar mensaje
const nombreUsuario = prompt("Ingrese su nombre:");
alert(`Hola ${nombreUsuario}, bienvenido a nuestro sitio web! 🌞`);

// 🗓️ Mostrar la fecha actual
const fecha = document.getElementById("fecha");
if (fecha) {
  fecha.textContent = "Hoy es: " + new Date().toLocaleString();
}

// 🌤️ Mostrar el clima actual
const apiKey = "c3438093b3572bfc367043acde675b8a"; // tu clave de OpenWeather
const ciudad = "Buenos Aires,AR";
const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;

fetch(url)
  .then((response) => response.json())
  .then((data) => {
    const temp = data.main.temp;
    const desc = data.weather[0].description;

    const climaDiv = document.getElementById("clima");
    climaDiv.innerHTML = `
      <h3>🌦️ Clima en ${ciudad}</h3>
      <p>Temperatura: ${temp}°C</p>
      <p>Condición: ${desc}</p>
    `;
  })
  .catch((error) => console.error("Error al obtener el clima:", error));
