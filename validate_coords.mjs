import { HOSPITALS } from './hospitals.js';

console.log("Starting validation of Dehradun hospital coordinates...");
let invalidCount = 0;

HOSPITALS.forEach(hospital => {
  const lat = hospital.latitude;
  const lng = hospital.longitude;
  
  // Dehradun bounding box: Lat 29.9 to 30.6, Lng 77.6 to 78.4
  const latValid = lat >= 29.9 && lat <= 30.6;
  const lngValid = lng >= 77.6 && lng <= 78.4;
  
  if (!latValid || !lngValid) {
    console.error(`Invalid coordinates found for ID ${hospital.id} (${hospital.name}): Lat ${lat}, Lng ${lng}`);
    invalidCount++;
  }
});

if (invalidCount === 0) {
  console.log("Success: All hospital coordinates are correctly inside the Dehradun geographic region.");
} else {
  console.log(`Failed: Found ${invalidCount} hospitals with anomalous coordinates.`);
}
