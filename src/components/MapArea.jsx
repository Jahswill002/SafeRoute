import React, { useEffect, useState } from 'react';
import { mockBuses } from '../mockData';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

const customBusIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/3448/3448339.png', // A simple bus icon placeholder
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -16],
});

const MapArea = () => {
  const [buses, setBuses] = useState(mockBuses);

  // Simulate real-time movement
  useEffect(() => {
    const interval = setInterval(() => {
      setBuses(prev => prev.map(bus => {
        if (bus.status === 'in_transit') {
          return {
            ...bus,
            location: [
              bus.location[0] + (Math.random() * 0.0005 - 0.00025),
              bus.location[1] + (Math.random() * 0.0005 - 0.00025)
            ]
          };
        }
        return bus;
      }));
    }, 2000); // update every 2 seconds
    return () => clearInterval(interval);
  }, []);

  const center = [6.5244, 3.3792]; // Lagos center

  return (
    <div className="glass-panel" style={{ height: '100%', width: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600' }}>Live Fleet Map</h3>
        <div style={{ display: 'flex', gap: '12px', fontSize: '0.85rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)' }}></div> In Transit</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--warning)' }}></div> Delayed</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--text-muted)' }}></div> Arrived</span>
        </div>
      </div>
      
      <div style={{ flex: 1, position: 'relative' }}>
        <MapContainer center={center} zoom={12} style={{ height: '100%', width: '100%', background: '#1e293b' }}>
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          />
          {buses.map(bus => (
            <Marker key={bus.id} position={bus.location} icon={customBusIcon}>
              <Popup>
                <div style={{ color: '#0f172a' }}>
                  <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: 'bold' }}>{bus.name}</h4>
                  <p style={{ margin: '4px 0', fontSize: '12px' }}><strong>Status:</strong> {bus.status.replace('_', ' ')}</p>
                  <p style={{ margin: '4px 0', fontSize: '12px' }}><strong>ETA:</strong> {bus.eta}</p>
                  <p style={{ margin: '4px 0', fontSize: '12px' }}><strong>Boarded:</strong> {bus.studentsBoarded}/{bus.totalStudents}</p>
                  <p style={{ margin: '4px 0', fontSize: '12px' }}><strong>Matron:</strong> {bus.matron}</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default MapArea;
