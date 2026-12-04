const API_KEY = 'd88560a946204bd9a46115836260412';
const ciudad = 'Granada';

export async function initWeather() {
    const container = document.getElementById("weather-widget");
    if (!container) return;

    container.innerHTML = '<p>Cargando el tiempo...</p>';

    try {
        const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${ciudad}&lang=es`);
    if (!response.ok) {
        throw new ERROR ("Error en la petición: ${response.status}");
}
    const data = await response.json();

    container.innerHTML = `
    <div class='weather-card'>
        <img src="https:${data.current.condition.icon}" alt="${data.current.condition.text}">
        <div>
            <h4>${data.location.name}</h4>
            <p>${data.current.temp_c}°C - ${data.current.condition.text}</p>
        </div>
       </div>
       `;
    } catch (error) {
        container.innerHTML = '<p class="error">No se pudo cargar el tiempo: ${error.message}</p>';
    }
}
