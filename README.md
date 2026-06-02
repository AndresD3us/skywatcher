# Skywatcher 🌤

Un dashboard de clima que construí para tener todo lo que necesito en un solo lugar: temperatura actual, cómo se va a sentir el día, qué viene en las próximas horas y el pronóstico de la semana. Sin publicidad, sin registro, sin complicaciones.

---

## Qué hace

- Busca cualquier ciudad del mundo por nombre
- Muestra el clima actual: temperatura, sensación térmica, humedad, viento, presión, visibilidad y nubosidad
- Pronóstico hora por hora para las próximas 24 horas con scroll arrastrable
- Pronóstico de 7 días con temperatura máxima, mínima y probabilidad de lluvia
- Panel de detalles del día: amanecer, atardecer, ráfagas de viento, dirección, precipitación
- Guarda ciudades favoritas directamente en el navegador
- Acceso rápido a favoritos desde la pantalla principal
- Se adapta a móvil, tablet y desktop
- Cambia el fondo según si es de día o de noche en la ciudad buscada

---

## Stack

- **React** con Vite como bundler
- **Tailwind CSS** para los estilos
- **React Router** para la navegación
- **Axios** para las llamadas a la API
- **Open-Meteo** como fuente de datos meteorológicos (gratuita, sin API key)
- **Open-Meteo Geocoding API** para la búsqueda de ciudades

---

## Correrlo localmente

Clona el repositorio e instala las dependencias:

```bash
git clone https://github.com/andresd3us/skywatcher.git
cd skywatcher
npm install
npm run dev
```

Abre `http://localhost:3000` en el navegador y listo. No hace falta configurar ninguna variable de entorno ni API key.

Para hacer el build de producción:

```bash
npm run build
```

---

## Estructura del proyecto

```
skywatcher/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   └── globals.css
    ├── components/
    │   ├── weather/
    │   │   ├── WeatherHero.jsx       # Tarjeta principal con temperatura y stats
    │   │   ├── HourlyForecast.jsx    # Pronóstico de las próximas 24 horas
    │   │   ├── DailyForecast.jsx     # Pronóstico de 7 días
    │   │   └── WeatherDetails.jsx    # Panel de detalles del día
    │   ├── favorites/
    │   │   ├── FavoriteButton.jsx    # Botón para guardar/quitar favorito
    │   │   ├── FavoriteCard.jsx      # Tarjeta de ciudad favorita
    │   │   └── FavoritesQuickAccess.jsx
    │   ├── ui/
    │   │   ├── SearchBar.jsx         # Barra de búsqueda con autocompletado
    │   │   ├── ErrorMessage.jsx
    │   │   ├── EmptyState.jsx
    │   │   ├── PageLoader.jsx
    │   │   ├── WeatherHeroSkeleton.jsx
    │   │   ├── HourlySkeleton.jsx
    │   │   └── ForecastSkeleton.jsx
    │   └── layout/
    │       ├── MainLayout.jsx
    │       └── Navbar.jsx
    ├── pages/
    │   ├── HomePage.jsx
    │   ├── FavoritesPage.jsx
    │   └── NotFoundPage.jsx
    ├── hooks/
    │   ├── useWeather.js             # Lógica para cargar el clima
    │   ├── useSearch.js              # Búsqueda con debounce
    │   └── useClock.js               # Reloj en tiempo real por timezone
    ├── services/
    │   └── weatherService.js         # Llamadas a Open-Meteo
    ├── context/
    │   └── WeatherContext.jsx        # Estado global de la app
    ├── routes/
    │   └── AppRoutes.jsx
    └── utils/
        └── weatherUtils.js           # Códigos WMO, formateos, helpers
```

---

## Cómo funciona por dentro

**Búsqueda:** Al escribir en la barra de búsqueda se hace una llamada a la API de geocoding de Open-Meteo con un debounce de 350ms para no saturar. Los resultados muestran ciudad, región y país.

**Clima:** Al seleccionar una ciudad se piden los datos a la API de Open-Meteo: clima actual, horario de las próximas 24 horas y el pronóstico diario de 7 días. Todo en una sola llamada.

**Favoritos:** Se guardan en el `localStorage` del navegador. Al entrar a la página de favoritos, cada tarjeta hace su propia llamada para mostrar la temperatura actual de esa ciudad.

**Reloj:** Usa la timezone que devuelve la API para mostrar la hora local de la ciudad buscada, actualizada cada segundo.

---

## Notas

- Los favoritos viven en el `localStorage`, así que si limpias los datos del sitio en el navegador los perdés.
- No hay backend, todo corre en el cliente.
- Open-Meteo es completamente gratuita y no requiere registro ni API key.
- Los íconos del clima son emojis nativos del sistema, no librerías externas.