import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default leaflet icons in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, 13);
    }
  }, [center, map]);
  return null;
}

export default function Map({ center = [51.505, -0.09], pickup, dropoff, driver, className = "rounded-2xl shadow-2xl border border-white/5" }) {
  return (
    <div className={`w-full h-full min-h-[400px] overflow-hidden z-0 relative bg-[#e5e5e5] ${className}`}>
      <MapContainer center={center} zoom={14} style={{ height: '100%', width: '100%' }} zoomControl={false}>
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        <MapUpdater center={center} />
        {pickup && <Marker position={pickup}><Popup>Pickup Location</Popup></Marker>}
        {dropoff && <Marker position={dropoff}><Popup>Dropoff Location</Popup></Marker>}
        {driver && <Marker position={driver}><Popup>Driver Location</Popup></Marker>}
      </MapContainer>
    </div>
  );
}
