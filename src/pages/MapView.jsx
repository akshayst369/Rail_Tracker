import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import inspectionsData from '../data/inspections.json';
import defectsData from '../data/defects.json';
import StatusBadge from '../components/StatusBadge';

// Fix Leaflet's default icon path issues
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom icons
const defectIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const inspectionIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export default function MapView() {
  const [routeCoords, setRouteCoords] = useState([]);

  useEffect(() => {
    // Generate a simple route polyline based on inspection coordinates
    const coords = inspectionsData.map(insp => insp.coordinates).filter(Boolean);
    setRouteCoords(coords);
  }, []);

  return (
    <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">GPS Map</h1>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
            <img src="https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png" alt="Inspection" className="h-4" />
            Inspections
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
            <img src="https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png" alt="Defect" className="h-4" />
            Defects
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-dark-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm flex-1 overflow-hidden z-0">
        <MapContainer 
          center={[51.505, -0.09]} 
          zoom={12} 
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {routeCoords.length > 1 && (
            <Polyline positions={routeCoords} color="#3b82f6" weight={3} opacity={0.7} />
          )}

          {inspectionsData.map(insp => (
            insp.coordinates && (
              <Marker key={insp.id} position={insp.coordinates} icon={inspectionIcon}>
                <Popup className="dark:bg-dark-800 dark:text-gray-100">
                  <div className="p-1">
                    <h3 className="font-bold mb-1">{insp.id}</h3>
                    <p className="text-sm">Route: {insp.route}</p>
                    <p className="text-sm">Date: {new Date(insp.date).toLocaleDateString()}</p>
                    <div className="mt-2">
                      <StatusBadge status={insp.status} />
                    </div>
                  </div>
                </Popup>
              </Marker>
            )
          ))}

          {defectsData.map(defect => (
            defect.coordinates && (
              <Marker key={defect.id} position={defect.coordinates} icon={defectIcon}>
                <Popup>
                  <div className="p-1">
                    <h3 className="font-bold text-red-600 mb-1">{defect.id}</h3>
                    <p className="text-sm font-semibold">{defect.type}</p>
                    <p className="text-sm text-gray-600">Location: {defect.location}</p>
                    <p className="text-xs mt-1 max-w-[200px]">{defect.description}</p>
                    <div className="mt-2">
                      <StatusBadge status={defect.severity} type="severity" />
                    </div>
                  </div>
                </Popup>
              </Marker>
            )
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
