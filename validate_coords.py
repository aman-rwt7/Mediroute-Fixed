import re

with open("hospitals.js", "r", encoding="utf-8") as f:
    content = f.read()

# Extract each hospital object block
hospital_blocks = re.findall(r'\{\s*id:.*?\n\s*\}', content, re.DOTALL)

print(f"Starting check on {len(hospital_blocks)} hospital blocks...")
invalid_count = 0

for block in hospital_blocks:
    name_match = re.search(r'name:\s*"(.*?)"', block)
    lat_match = re.search(r'latitude:\s*([\d\.-]+)', block)
    lng_match = re.search(r'longitude:\s*([\d\.-]+)', block)
    id_match = re.search(r'id:\s*(\d+)', block)
    
    if name_match and lat_match and lng_match:
        name = name_match.group(1)
        lat = float(lat_match.group(1))
        lng = float(lng_match.group(1))
        h_id = id_match.group(1) if id_match else "?"
        
        # Dehradun bounds: Lat 29.9 to 30.6, Lng 77.6 to 78.4
        lat_valid = 29.9 <= lat <= 30.6
        lng_valid = 77.6 <= lng <= 78.4
        
        if not lat_valid or not lng_valid:
            print(f"INVALID COORDINATES: ID {h_id} ({name}) -> Lat: {lat}, Lng: {lng}")
            invalid_count += 1

if invalid_count == 0:
    print("All hospital coordinates are correctly inside the Dehradun geographic region.")
else:
    print(f"Validation complete: Found {invalid_count} anomalies.")
