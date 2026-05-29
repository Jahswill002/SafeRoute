import React, { useState, useEffect } from 'react';
import { LogOut, MapPin, PhoneCall, Bus, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const customBusIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/3448/3448339.png',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -16],
});

const ParentApp = ({ setAuthRole }) => {
  const navigate = useNavigate();
  const [busLocation, setBusLocation] = useState([6.6018, 3.3515]);
  
  // Simulate live movement for the parent
  useEffect(() => {
    const interval = setInterval(() => {
      setBusLocation(prev => [
        prev[0] - 0.0001,
        prev[1] + 0.0001
      ]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    setAuthRole(null);
    navigate('/');
  };

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: '480px', background: 'var(--bg-dark)', display: 'flex', flexDirection: 'column', height: '100vh' }}>
        
        {/* Header */}
        <header style={{ padding: '20px', background: 'var(--bg-card)', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.2rem', color: 'white' }}>Aisha K.</h2>
            <span style={{ fontSize: '0.85rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <CheckCircle2 size={14} /> Boarded
            </span>
          </div>
          <button onClick={handleLogout} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <LogOut size={24} />
          </button>
        </header>

        {/* Status Card */}
        <div style={{ padding: '20px' }}>
          <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: 48, height: 48, background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bus size={24} color="white" />
              </div>
              <div>
                <h3 style={{ margin: 0, color: 'white', fontSize: '1.1rem' }}>Bus 12 Approaching</h3>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>ETA: 8 mins to Greenfield School</p>
              </div>
            </div>
          </div>
        </div>

        {/* Live Map */}
        <div style={{ flex: 1, position: 'relative' }}>
          <MapContainer center={busLocation} zoom={14} style={{ height: '100%', width: '100%', background: '#1e293b' }} zoomControl={false}>
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; OSM contributors'
            />
            <Marker position={busLocation} icon={customBusIcon}>
              <Popup>Bus 12 is here</Popup>
            </Marker>
          </MapContainer>
          
          <div style={{ position: 'absolute', top: '16px', left: '50%', transform: 'translateX(-50%)', zIndex: 1000, background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(10px)', padding: '8px 16px', borderRadius: '20px', color: 'white', fontSize: '0.85rem', border: '1px solid var(--primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)', animation: 'pulseGlow 2s infinite' }}></div>
            Live Tracking
          </div>
        </div>

        {/* Contact Footer */}
        <div style={{ padding: '20px', background: 'var(--bg-card)', borderTop: '1px solid var(--glass-border)' }}>
          <button style={{
            width: '100%',
            padding: '16px',
            background: 'rgba(255, 255, 255, 0.05)',
            color: 'white',
            border: '1px solid var(--glass-border)',
            borderRadius: '12px',
            fontSize: '1.1rem',
            fontWeight: '600',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '12px',
            cursor: 'pointer'
          }}>
            <PhoneCall size={20} />
            Contact Bus Matron
          </button>
        </div>

      </div>
    </div>
  );
};

export default ParentApp;
