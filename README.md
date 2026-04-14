# My Weather App

 A small client-side weather UI that lets you search for a place and shows current weather. Uses OpenStreetMap (Nominatim) for geocoding and Open-Meteo for weather data — no API keys required.

 ## Features
 - Search for any place name (city, town, landmark).
 - Shows current temperature, humidity, wind speed and an icon.
 - Responsive layout for mobile and desktop.
 - No server or API key required — entirely client-side.

 ## Files
 - `index.html` — main page and UI.
 - `style.css` — styling and responsive rules.
 - `script.js` — geocoding + weather calls and DOM updates.
 - `images/` — icon assets used by the UI.

 ## How to run (quick)
 You can open `index.html` directly in your browser by double-clicking it, or serve the folder with a simple static server.

 PowerShell (if you have Python installed):

 ```powershell
 cd "C:\Users\PC\Documents\my project\weatherapp"
 python -m http.server 8000
 ```

 Then open: http://localhost:8000 in your browser.

 If you use Node.js, `http-server` also works:

 ```powershell
 cd "C:\Users\PC\Documents\my project\weatherapp"
 npx http-server -c-1 8000
 ```

 ## Usage
 - Type a place name in the search box (e.g., "Paris", "New York", "Nairobi") and press Enter or click the search button.
 - The app will geocode the place and fetch current weather from Open-Meteo.
 - If a place is not found or a network error occurs, a message will appear in the city/title area.

 ## Notes and limitations
 - The app uses the public Nominatim and Open-Meteo endpoints. These services are free but rate-limited — avoid high-frequency automated requests.
 - Timezone-aware features rely on Open-Meteo's timezone resolution.
 - Icon mapping is a coarse approximation of Open-Meteo weather codes using the images in the `images/` folder.

 ## Credits
 - Geocoding: OpenStreetMap / Nominatim
 - Weather: Open-Meteo (https://open-meteo.com)
 - Icons: included in `images/` (replace them if you want custom artwork)

 ## Next steps (optional)
 - Add an explicit status message area for loading/errors.
 - Add a forecast view (hourly/daily) using Open-Meteo's forecast data.
 - Add unit toggle (Celsius/Fahrenheit) and persist preference to `localStorage`.

 ---

 If you want, I can add a small visible status element to the page and wire it into `script.js` so loading and error messages are clearer. Want me to add that now?