
const { useState, useEffect, useRef, useCallback } = React;

// ─── Haversine Distance ───────────────────────────────────────────────────────
function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(a));
}

// ─── Google Maps URL ──────────────────────────────────────────────────────────
function buildMapsUrl(userLat, userLng, destLat, destLng) {
  return `https://www.google.com/maps/dir/${userLat},${userLng}/${destLat},${destLng}`;
}

// ─── Hospital Card ────────────────────────────────────────────────────────────
function HospitalCard({ hospital, userLat, userLng, isNearest, index }) {
  const handleClick = () => {
    const url = buildMapsUrl(userLat, userLng, hospital.lat, hospital.lng);
    window.open(url, "_blank");
  };

  const dist = hospital.distance;
  const distText =
    dist < 1 ? `${(dist * 1000).toFixed(0)} m` : `${dist.toFixed(1)} km`;

  return (
    <div
      className={`hospital-card ${isNearest ? "nearest" : ""}`}
      onClick={handleClick}
      title="Click to open in Google Maps"
    >
      {isNearest && (
        <div className="nearest-badge">
          <span>⚡ NEAREST</span>
        </div>
      )}
      <div className="card-header">
        <div className="card-rank">#{index + 1}</div>
        <div className="card-title-group">
          <h3 className="card-name">{hospital.name}</h3>
          <div className="card-tags">
            <span className={`tag type-tag ${hospital.type.toLowerCase()}`}>
              {hospital.type}
            </span>
            {hospital.emergency && (
              <span className="tag emergency-tag">🚨 Emergency</span>
            )}
          </div>
        </div>
        <div className="card-distance">
          <div className="distance-value">{distText}</div>
          <div className="distance-label">away</div>
        </div>
      </div>
      <div className="card-body">
        <p className="card-address">
          <span className="icon">📍</span> {hospital.address}
        </p>
        {hospital.phone && (
          <p className="card-phone">
            <span className="icon">📞</span>
            <a
              href={`tel:${hospital.phone}`}
              onClick={(e) => e.stopPropagation()}
            >
              {hospital.phone}
            </a>
          </p>
        )}
      </div>
      <div className="card-footer">
        <span className="directions-btn">🗺️ Get Directions →</span>
      </div>
    </div>
  );
}

// ─── Map Component (Leaflet) ──────────────────────────────────────────────────
function MapView({ userLat, userLng, hospitals, nearest }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current).setView([userLat, userLng], 12);
    mapInstanceRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);

    // User marker
    const userIcon = L.divIcon({
      className: "",
      html: `<div style="
        width:20px;height:20px;background:#00d4ff;
        border:3px solid white;border-radius:50%;
        box-shadow:0 0 12px #00d4ff;
      "></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });
    L.marker([userLat, userLng], { icon: userIcon })
      .addTo(map)
      .bindPopup("<b>📍 Your Location</b>")
      .openPopup();

    // Hospital markers
    hospitals.forEach((h, i) => {
      const isN = nearest && h.id === nearest.id;
      const icon = L.divIcon({
        className: "",
        html: `<div style="
          width:${isN ? 20 : 14}px;height:${isN ? 20 : 14}px;
          background:${isN ? "#ff4757" : "#ffa502"};
          border:2px solid white;border-radius:50%;
          box-shadow:0 0 ${isN ? 12 : 6}px ${isN ? "#ff4757" : "#ffa502"};
        "></div>`,
        iconSize: [isN ? 20 : 14, isN ? 20 : 14],
        iconAnchor: [isN ? 10 : 7, isN ? 10 : 7],
      });
      L.marker([h.lat, h.lng], { icon })
        .addTo(map)
        .bindPopup(
          `<b>${isN ? "⚡ NEAREST: " : ""}${h.name}</b><br>${h.distance < 1
            ? (h.distance * 1000).toFixed(0) + " m"
            : h.distance.toFixed(1) + " km"
          } away<br><a href="${buildMapsUrl(userLat, userLng, h.lat, h.lng)}" target="_blank">🗺️ Directions</a>`
        );
    });

    // Draw line to nearest
    if (nearest) {
      L.polyline(
        [
          [userLat, userLng],
          [nearest.lat, nearest.lng],
        ],
        { color: "#ff4757", weight: 3, dashArray: "8,6", opacity: 0.8 }
      ).addTo(map);
    }
  }, []);

  return <div ref={mapRef} style={{ width: "100%", height: "100%" }} />;
}

// ─── Main App ─────────────────────────────────────────────────────────────────
function App() {
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [userLat, setUserLat] = useState(null);
  const [userLng, setUserLng] = useState(null);
  const [sortedHospitals, setSortedHospitals] = useState([]);
  const [nearest, setNearest] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [showMap, setShowMap] = useState(false);
  const [filterEmergency, setFilterEmergency] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [simLat, setSimLat] = useState("30.3165");
  const [simLng, setSimLng] = useState("78.0322");
  const [simMode, setSimMode] = useState(false);
  const [showSim, setShowSim] = useState(false);

  const processLocation = useCallback((lat, lng) => {
    setUserLat(lat);
    setUserLng(lng);
    const withDist = hospitals.map((h) => ({
      ...h,
      distance: haversine(lat, lng, h.lat, h.lng),
    }));
    withDist.sort((a, b) => a.distance - b.distance);
    setSortedHospitals(withDist);
    setNearest(withDist[0]);
    setStatus("done");
    setShowMap(true);
  }, []);

  const handleSearch = () => {
    if (simMode) {
      const lat = parseFloat(simLat);
      const lng = parseFloat(simLng);
      if (isNaN(lat) || isNaN(lng)) {
        setErrorMsg("Invalid simulation coordinates.");
        setStatus("error");
        return;
      }
      processLocation(lat, lng);
      return;
    }

    if (!navigator.geolocation) {
      setErrorMsg("Geolocation is not supported by your browser.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => processLocation(pos.coords.latitude, pos.coords.longitude),
      (err) => {
        const msgs = {
          1: "Location permission denied. Please allow location access and try again.",
          2: "Unable to determine your location. Please check your GPS/network.",
          3: "Location request timed out. Please try again.",
        };
        setErrorMsg(msgs[err.code] || "An unknown error occurred.");
        setStatus("error");
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const displayedHospitals = sortedHospitals.filter((h) => {
    const matchesEmergency = filterEmergency ? h.emergency : true;
    const matchesSearch =
      searchQuery === "" ||
      h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesEmergency && matchesSearch;
  });

  const isOutsideDehradun =
    userLat !== null &&
    (userLat < 29.5 || userLat > 31.0 || userLng < 77.5 || userLng > 78.6);

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">🚑</span>
            <div>
              <h1 className="logo-title">MediRoute</h1>
              <p className="logo-sub">Emergency Hospital Finder</p>
            </div>
          </div>
          <div className="header-actions">
            <button
              className="btn btn-ghost"
              onClick={() => setShowSim(!showSim)}
              title="Developer simulation mode"
            >
              🛰️ Simulate
            </button>
            {status === "done" && (
              <button
                className="btn btn-ghost"
                onClick={() => setShowMap(!showMap)}
              >
                {showMap ? "📋 List" : "🗺️ Map"}
              </button>
            )}
          </div>
        </div>

        {/* Simulation Panel */}
        {showSim && (
          <div className="sim-panel">
            <label className="sim-toggle">
              <input
                type="checkbox"
                checked={simMode}
                onChange={(e) => setSimMode(e.target.checked)}
              />
              <span>Enable Simulation Mode</span>
            </label>
            {simMode && (
              <div className="sim-inputs">
                <div>
                  <label>Latitude</label>
                  <input
                    type="text"
                    value={simLat}
                    onChange={(e) => setSimLat(e.target.value)}
                    placeholder="e.g. 30.3165"
                  />
                </div>
                <div>
                  <label>Longitude</label>
                  <input
                    type="text"
                    value={simLng}
                    onChange={(e) => setSimLng(e.target.value)}
                    placeholder="e.g. 78.0322"
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </header>

      {/* ── Hero / Search ── */}
      {status !== "done" && (
        <section className="hero">
          <div className="hero-content">
            <div className="hero-badge">Uttarakhand Emergency Network</div>
            <h2 className="hero-title">
              Find the <span className="gradient-text">Nearest Hospital</span>
              <br />
              in Seconds
            </h2>
            <p className="hero-desc">
              Instantly locate the closest emergency care facility using your
              live GPS location. No sign-up, no delay — just help when it
              matters most.
            </p>
            <button
              className={`btn btn-primary btn-large ${status === "loading" ? "loading" : ""}`}
              onClick={handleSearch}
              disabled={status === "loading"}
            >
              {status === "loading" ? (
                <>
                  <span className="spinner" /> Locating You…
                </>
              ) : (
                <>🔍 Find Nearest Hospital</>
              )}
            </button>
            {status === "error" && (
              <div className="error-box">
                <span>⚠️</span> {errorMsg}
              </div>
            )}
          </div>
          <div className="hero-visual">
            <div className="pulse-ring" />
            <div className="pulse-ring delay-1" />
            <div className="pulse-ring delay-2" />
            <div className="map-pin-icon">📍</div>
          </div>
        </section>
      )}

      {/* ── Results ── */}
      {status === "done" && (
        <main className="results">
          {/* Nearest Banner */}
          <div className="nearest-banner">
            <div className="nearest-banner-left">
              <div className="nearest-banner-icon">🏥</div>
              <div>
                <div className="nearest-banner-label">NEAREST HOSPITAL</div>
                <div className="nearest-banner-name">{nearest.name}</div>
                <div className="nearest-banner-addr">{nearest.address}</div>
              </div>
            </div>
            <div className="nearest-banner-right">
              <div className="nearest-banner-dist">
                {nearest.distance < 1
                  ? `${(nearest.distance * 1000).toFixed(0)} m`
                  : `${nearest.distance.toFixed(1)} km`}
              </div>
              <button
                className="btn btn-danger"
                onClick={() =>
                  window.open(
                    buildMapsUrl(userLat, userLng, nearest.lat, nearest.lng),
                    "_blank"
                  )
                }
              >
                🚨 Navigate Now
              </button>
            </div>
          </div>

          {isOutsideDehradun && (
            <div className="warning-banner">
              ⚠️ <b>Remote location detected.</b> Hospital data is focused on
              Dehradun & nearby areas. Distances shown may be long.
            </div>
          )}

          {/* Controls */}
          <div className="controls">
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Search hospitals by name or area…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <label className="filter-toggle">
              <input
                type="checkbox"
                checked={filterEmergency}
                onChange={(e) => setFilterEmergency(e.target.checked)}
              />
              <span>Emergency only</span>
            </label>
            <button
              className="btn btn-secondary"
              onClick={() => {
                setStatus("idle");
                setShowMap(false);
                setSortedHospitals([]);
                setNearest(null);
                setUserLat(null);
                setUserLng(null);
              }}
            >
              🔄 Reset
            </button>
          </div>

          {/* Map / List toggle */}
          {showMap && userLat && (
            <div className="map-container">
              <MapView
                userLat={userLat}
                userLng={userLng}
                hospitals={sortedHospitals}
                nearest={nearest}
              />
            </div>
          )}

          {/* Hospital Cards */}
          <div className="cards-grid">
            {displayedHospitals.length === 0 ? (
              <div className="no-results">No hospitals match your filter.</div>
            ) : (
              displayedHospitals.map((h, i) => (
                <HospitalCard
                  key={h.id}
                  hospital={h}
                  userLat={userLat}
                  userLng={userLng}
                  isNearest={nearest && h.id === nearest.id}
                  index={i}
                />
              ))
            )}
          </div>

          <p className="coords-info">
            📍 Your coordinates: {userLat.toFixed(6)}, {userLng.toFixed(6)}
          </p>
        </main>
      )}

      <footer className="footer">
        <p>MediRoute © 2025 · Data for Uttarakhand, India · Always call <strong>112</strong> in life-threatening emergencies</p>
      </footer>
    </div>
  );
}

ReactDOM.render(<App />, document.getElementById("root"));
