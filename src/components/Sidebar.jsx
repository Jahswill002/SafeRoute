import React from 'react';
import { Home, Bus, Users, ShieldAlert, Settings, LogOut } from 'lucide-react';
import '../index.css';

import { useNavigate } from 'react-router-dom';

const Sidebar = ({ setAuthRole }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setAuthRole(null);
    navigate('/');
  };
  return (
    <div className="glass-panel" style={{ width: '250px', margin: '16px', display: 'flex', flexDirection: 'column', padding: '24px 0' }}>
      <div style={{ padding: '0 24px', marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ background: 'var(--primary)', width: '32px', height: '32px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ShieldAlert size={20} color="white" />
        </div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'white', letterSpacing: '0.5px' }}>SafeRoute <span style={{ color: 'var(--primary)' }}>NG</span></h2>
      </div>

      <nav style={{ flex: 1 }}>
        <ul style={{ listStyle: 'none', padding: '0' }}>
          <NavItem icon={<Home size={20} />} text="Dashboard" active />
          <NavItem icon={<Bus size={20} />} text="Fleet Tracking" />
          <NavItem icon={<Users size={20} />} text="Students" />
          <NavItem icon={<ShieldAlert size={20} />} text="SOS Alerts" badge="1" />
        </ul>
      </nav>

      <div style={{ padding: '0 24px', borderTop: '1px solid var(--glass-border)', paddingTop: '24px' }}>
        <ul style={{ listStyle: 'none', padding: '0' }}>
          <NavItem icon={<Settings size={20} />} text="Settings" />
          <NavItem icon={<LogOut size={20} />} text="Logout" onClick={handleLogout} />
        </ul>
      </div>
    </div>
  );
};

const NavItem = ({ icon, text, active, badge, onClick }) => (
  <li 
    onClick={onClick}
    style={{ 
    padding: '12px 24px', 
    display: 'flex', 
    alignItems: 'center', 
    gap: '16px', 
    cursor: 'pointer',
    color: active ? 'white' : 'var(--text-muted)',
    background: active ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
    borderRight: active ? '3px solid var(--primary)' : '3px solid transparent',
    transition: 'all 0.2s'
  }}>
    {icon}
    <span style={{ fontWeight: active ? '600' : '400', flex: 1 }}>{text}</span>
    {badge && (
      <span style={{ 
        background: 'var(--danger)', 
        color: 'white', 
        fontSize: '0.75rem', 
        padding: '2px 8px', 
        borderRadius: '12px',
        fontWeight: 'bold',
        animation: 'pulseGlow 2s infinite'
      }}>
        {badge}
      </span>
    )}
  </li>
);

export default Sidebar;
