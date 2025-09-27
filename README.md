# WeatherApp - Aplicación Web del Estado del Tiempo

Una aplicación web moderna y responsive que muestra el estado del tiempo actual con una interfaz intuitiva y atractiva.

## 📋 Descripción del Proyecto

Esta aplicación web fue desarrollada para proporcionar información meteorológica de manera rápida y visual. Incluye un sistema de búsqueda por ciudades, pronóstico extendido y una interfaz completamente responsive.

## 🚀 Características Principales

### Navbar
- Logo "WeatherApp" 
- Menú de navegación con secciones: Inicio, Clima, Pronóstico, Contacto
- Navegación fija en la parte superior
- Navegación suave entre secciones

### Sección Principal
- **Hero Section**: Mensaje de bienvenida con gradiente atractivo
- **Buscador de Clima**: Input para ingresar ciudad con botón de búsqueda
- **Información del Clima**: 
  - Temperatura actual
  - Descripción del clima
  - Humedad
  - Velocidad del viento
  - Iconos dinámicos según condiciones

### Pronóstico
- Pronóstico de 5 días
- Iconos representativos para cada día
- Temperaturas estimadas

### Footer
- Información de la aplicación
- Enlaces a redes sociales (Facebook, Twitter, Instagram, YouTube)
- Copyright y derechos reservados

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con gradientes y flexbox
- **JavaScript**: Funcionalidad interactiva
- **Font Awesome**: Iconos para clima y redes sociales

## 📁 Estructura de Archivos

```
WeatherApp/
├── index.html          # Estructura principal HTML
├── styles.css          # Estilos CSS y diseño responsive
├── script.js           # Funcionalidad JavaScript
└── README.md          # Documentación del proyecto
```

## 🎨 Funcionalidades

### Búsqueda de Clima
- Búsqueda por nombre de ciudad
- Datos simulados para ciudades españolas principales
- Búsqueda con Enter o botón
- Validación de entrada

### Ciudades Disponibles
- Madrid (por defecto)
- Barcelona
- Valencia
- Sevilla
- Bilbao

### Diseño Responsive
- Adaptable a dispositivos móviles
- Navegación optimizada para pantallas pequeñas
- Layout flexible para diferentes resoluciones

## 🚀 Cómo Usar

1. Abre el archivo `index.html` en tu navegador
2. Ingresa el nombre de una ciudad en el buscador
3. Presiona Enter o haz clic en "Buscar"
4. Visualiza la información del clima actual
5. Navega por las diferentes secciones usando el menú

## 🔧 Personalización

### Para integrar una API real:
1. Obtén una API key de OpenWeatherMap u otro servicio
2. Reemplaza la función `getWeather()` en `script.js`
3. Actualiza la lógica de datos simulados por llamadas reales a la API

### Para agregar más ciudades:
Modifica el objeto `weatherData` en `script.js`:

```javascript
const weatherData = {
    TuCiudad: { 
        temp: 20, 
        desc: 'Descripción', 
        humidity: 70, 
        wind: 10, 
        icon: 'fas fa-cloud' 
    }
};
```

## 📱 Compatibilidad

- ✅ Chrome
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Dispositivos móviles

## 🎯 Prompt Original Utilizado

**Prompt del Usuario:**
```
creame una web que al ingresar tenga el estado del tiempo. que tenga un navbar (las diferentes secciones) y un footer(redes sociales) que tenga.
```

**Interpretación del Prompt:**
El usuario solicitó crear una página web con las siguientes características específicas:
1. **Funcionalidad principal**: Mostrar el estado del tiempo al ingresar
2. **Navbar**: Con diferentes secciones de navegación
3. **Footer**: Que incluya enlaces a redes sociales

**Decisiones de Implementación:**
- Se creó una SPA (Single Page Application) con navegación suave
- Se implementó un sistema de búsqueda de clima por ciudades
- Se añadió un pronóstico de 5 días para mayor valor
- Se utilizaron datos simulados para demostración
- Se priorizó el diseño responsive y la experiencia de usuario
- Se incluyeron iconos de Font Awesome para mejor presentación visual

## 🔮 Mejoras Futuras

- [ ] Integración con API real de clima
- [ ] Geolocalización automática
- [ ] Modo oscuro/claro
- [ ] Gráficos de temperatura
- [ ] Notificaciones de alertas meteorológicas
- [ ] Historial de búsquedas
- [ ] Múltiples idiomas

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**Desarrollado con ❤️ usando Amazon Q Developer**