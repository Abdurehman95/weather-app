// Weather app script
// Uses Nominatim (OpenStreetMap) for geocoding and Open-Meteo for current weather (no API keys).

const input = document.querySelector('.search input');
const button = document.querySelector('.search button');
const tempEl = document.querySelector('.temp');
const cityEl = document.querySelector('.city');
const humidityEl = document.querySelector('.humidity');
const windEl = document.querySelector('.wind');
const weatherIconEl = document.querySelector('.weather-icon');

async function getCoordinates(place) {
	const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(place)}`;
	const resp = await fetch(url, { headers: { 'Accept': 'application/json' } });
	if (!resp.ok) throw new Error('Geocoding failed');
	const data = await resp.json();
	if (!data || data.length === 0) return null;
	return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon), name: data[0].display_name };
}

function mapWeatherCodeToIcon(code) {
	// coarse mapping of Open-Meteo weather codes to images present in the project
	if (code === 0) return 'images/clear.png';
	if (code === 1 || code === 2 || code === 3) return 'images/clouds.png';
	if ((code >= 45 && code <= 48)) return 'images/mist.png';
	if ((code >= 51 && code <= 67)) return 'images/drizzle.png';
	if ((code >= 80 && code <= 82)) return 'images/rain.png';
	if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return 'images/snow.png';
	if (code >= 95) return 'images/rain.png';
	return 'images/rain.png';
}

async function getWeather(lat, lon) {
	const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m&timezone=auto&windspeed_unit=kmh&temperature_unit=celsius`;
	const resp = await fetch(url);
	if (!resp.ok) throw new Error('Weather API failed');
	return resp.json();
}

async function showWeatherFor(place) {
	if (!place || !place.trim()) return;
	cityEl.textContent = 'Searching...';
	tempEl.textContent = '';
	try {
		const coords = await getCoordinates(place);
		if (!coords) {
			cityEl.textContent = 'Location not found';
			return;
		}

		const weatherData = await getWeather(coords.lat, coords.lon);
		const cw = weatherData.current_weather;
		if (!cw) throw new Error('No current weather available');

		// temperature and wind
		const temp = cw.temperature;
		const wind = cw.windspeed;
		const code = cw.weathercode;

		// humidity: find the time index in hourly
		let humidity = null;
		if (weatherData.hourly && weatherData.hourly.time && weatherData.hourly.relativehumidity_2m) {
			const idx = weatherData.hourly.time.indexOf(cw.time);
			if (idx !== -1) humidity = weatherData.hourly.relativehumidity_2m[idx];
			else humidity = weatherData.hourly.relativehumidity_2m[0];
		}

		tempEl.textContent = `${Math.round(temp)}°C`;
		cityEl.textContent = coords.name;
		humidityEl.textContent = humidity !== null ? `${Math.round(humidity)}%` : '—';
		windEl.textContent = `${Math.round(wind)} km/hr`;
		weatherIconEl.src = mapWeatherCodeToIcon(code);
		weatherIconEl.alt = 'weather icon';
	} catch (err) {
		console.error(err);
		cityEl.textContent = 'Error fetching weather';
		tempEl.textContent = '';
		humidityEl.textContent = '—';
		windEl.textContent = '—';
	}
}

// wire UI
button.addEventListener('click', () => {
	showWeatherFor(input.value);
});

input.addEventListener('keydown', (e) => {
	if (e.key === 'Enter') showWeatherFor(input.value);
});

// optional: show weather for placeholder city on load
document.addEventListener('DOMContentLoaded', () => {
	const placeholder = input.getAttribute('placeholder') || '';
	if (placeholder) {
		// don't auto-search; comment out if undesired
	}
});

