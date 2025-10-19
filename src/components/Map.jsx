/**
 * MAP COMPONENT
 * 
 * Displays an interactive map with location pins.
 * 
 * FEATURES:
 * - Shows all locations as pins on the map
 * - Clicking a pin shows location info
 * - Map is interactive (zoom, pan)
 * - Uses OpenStreetMap (free, no API key needed)
 * 
 * LIBRARIES USED:
 * - Leaflet: Open-source mapping library
 * - React-Leaflet: React components for Leaflet
 */

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
// (Webpack bundles break the default icon paths)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

/**
 * Map Component
 * 
 * @param {Array} locations - Array of location objects with coordinates
 */
const Map = ({ locations }) => {
  // ============================================================================
  // MAP CONFIGURATION
  // ============================================================================
  
  /**
   * Calculate the center point of all locations
   * This ensures the map shows all locations when it loads
   */
  const getMapCenter = () => {
    if (locations.length === 0) {
      return [40.7128, -74.0060]; // Default to New York
    }
    
    // Calculate average latitude and longitude
    const avgLat = locations.reduce((sum, loc) => sum + loc.coordinates.lat, 0) / locations.length;
    const avgLng = locations.reduce((sum, loc) => sum + loc.coordinates.lng, 0) / locations.length;
    
    return [avgLat, avgLng];
  };

  // Map center position
  const mapCenter = getMapCenter();
  
  // Default zoom level (adjust to show all locations)
  const defaultZoom = 12;

  // ============================================================================
  // RENDER
  // ============================================================================

  return (
    <div className="map-container">
      <MapContainer
        center={mapCenter}
        zoom={defaultZoom}
        style={{ height: '100%', width: '100%', borderRadius: '12px' }}
      >
        {/* 
          TILE LAYER - The actual map imagery
          Using OpenStreetMap (free, no API key required)
        */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* 
          MARKERS - One for each location
          Each marker shows a popup with location info
        */}
        {locations.map(location => (
          <Marker
            key={location.id}
            position={[location.coordinates.lat, location.coordinates.lng]}
          >
            {/* POPUP - Shows when user clicks the marker */}
            <Popup>
              <div className="map-popup">
                <h3 className="popup-title">📍 {location.name}</h3>
                <p className="popup-description">{location.description}</p>
                
                {/* Show available sports */}
                <div className="popup-sports">
                  <strong>Available Sports:</strong>
                  <div className="popup-sports-list">
                    {location.sports.map(sport => (
                      <span key={sport.id} className="popup-sport-badge">
                        {sport.icon} {sport.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default Map;
