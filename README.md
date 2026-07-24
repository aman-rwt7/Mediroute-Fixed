# MediRoute Emergency Response System

MediRoute is a responsive, web-based emergency response and routing application. It helps users find the nearest medical facilities (hospitals and clinics) in Dehradun, Uttarakhand, calculating real-time distances using the Geolocation API and the Haversine formula.

## Features

- **Pulsing SOS Search Button:** Initiates geolocation coordinates lookup.
- **Accurate Distance Calculation:** Uses the Haversine formula in pure client-side JavaScript.
- **Live Interactive Map:** Displays a sleek dark-themed interactive map using **Leaflet.js** and CartoDB tiles.
- **Pulsing User Indicator:** Shows user's real-time position on the map.
- **Sorted Hospitals Grid:** Lists facilities from nearest to furthest with details (distance, address, contact, specialties).
- **Direct Google Maps Driving Navigation:** Links on each card launch Google Maps in driving-route mode with user position as origin and facility coordinates as destination.
- **Smart Category Filtering:** Supports search queries and filtering by type (Hospitals vs Clinics).
- **GPS Simulation / Backup Mode:** If GPS permissions are denied or unavailable, users can select from 5 major hubs in Dehradun to test the application instantly.
- **Mobile-Responsive Design:** Optimizes layout for hand-held devices with custom toggle switches for map vs list views.

## How it Works: The Haversine Formula

To calculate the straight-line distance between two points on the surface of a sphere (the Earth), the application implements the **Haversine formula**:

$$\text{d} = 2R \arcsin\left(\sqrt{\sin^2\left(\frac{\Delta \varphi}{2}\right) + \cos(\varphi_1)\cos(\varphi_2)\sin^2\left(\frac{\Delta \lambda}{2}\right)}\right)$$

Where:
- $R$ is the Earth's radius (mean radius = $6371\text{ km}$).
- $\varphi_1, \varphi_2$ are the latitudes of point 1 and point 2 (in radians).
- $\Delta \varphi$ is the latitude difference ($\varphi_2 - \varphi_1$).
- $\Delta \lambda$ is the longitude difference ($\lambda_2 - \lambda_1$).

### JavaScript Implementation
```javascript
function calculateHaversine(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
```

## How to Run

Because this project utilizes **ES Modules** to load React directly in the browser (zero npm installations required), you can serve it with a basic static web server or double-click to view.

To serve it using a local developer web server:
1. Open a terminal in this directory.
2. Run any static server. For example, using Python:
   ```bash
   python -m http.server 8000
   ```
   Or Node.js:
   ```bash
   npx serve .
   ```
3. Open `http://localhost:8000` (or the port specified) in your browser.

*Note: Geolocation API requires a secure connection (HTTPS or localhost) in most modern browsers. If opening via a double-clicked file protocol (`file://`), modern security rules may restrict location access, in which case the app's Dehradun Backup Location selectors are automatically enabled for full evaluation.*
