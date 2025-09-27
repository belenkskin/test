// Función para obtener el clima
async function getWeather() {
    const cityInput = document.getElementById('cityInput');
    const city = cityInput.value.trim();
    
    if (!city) {
        alert('Por favor ingresa una ciudad');
        return;
    }
    
    // Simulación de datos del clima (en una aplicación real usarías una API como OpenWeatherMap)
    const weatherData = {
        Madrid: { temp: 22, desc: 'Soleado', humidity: 65, wind: 15, icon: 'fas fa-sun' },
        Barcelona: { temp: 19, desc: 'Nublado', humidity: 70, wind: 12, icon: 'fas fa-cloud' },
        Valencia: { temp: 25, desc: 'Despejado', humidity: 60, wind: 8, icon: 'fas fa-sun' },
        Sevilla: { temp: 28, desc: 'Caluroso', humidity: 55, wind: 10, icon: 'fas fa-sun' },
        Bilbao: { temp: 16, desc: 'Lluvioso', humidity: 85, wind: 20, icon: 'fas fa-cloud-rain' }
    };
    
    const data = weatherData[city] || weatherData['Madrid'];
    
    // Actualizar la información del clima
    document.getElementById('cityName').textContent = city;
    document.getElementById('temperature').textContent = `${data.temp}°C`;
    document.getElementById('description').textContent = data.desc;
    document.getElementById('humidity').textContent = `${data.humidity}%`;
    document.getElementById('windSpeed').textContent = `${data.wind} km/h`;
    
    // Actualizar el icono
    const weatherIcon = document.getElementById('weatherIcon');
    weatherIcon.className = data.icon;
    
    // Limpiar el input
    cityInput.value = '';
}

// Permitir buscar con Enter
document.getElementById('cityInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        getWeather();
    }
});

// Navegación suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Cargar clima por defecto al iniciar
window.addEventListener('load', function() {
    // Mostrar clima de Madrid por defecto
    getWeather();
});
// Crear una funcion que cambie de color el fondo
//// #