import React from 'react';
import MetricCards from './MetricCards';
import AlertPanel from './AlertPanel';
import MapArea from './MapArea';
import { Search, Bell, User } from 'lucide-react';

const Dashboard = () => {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '24px 32px', overflowY: 'auto' }}>
      
      {/* Top Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: '700', margin: '0 0 4px 0' }}>Morning Dispatch</h1>
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>Greenfield International School • Friday, May 29</p>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', padding: '8px 16px', gap: '8px', borderRadius: '20px' }}>
            <Search size={16} color="var(--text-muted)" />
            <input 
              type="text" 
              placeholder="Search bus, student..." 
              style={{ background: 'transparent', border: 'none', color: 'white', outline: 'none', width: '200px' }}
            />
          </div>
          
          <div style={{ position: 'relative', cursor: 'pointer' }}>
            <Bell size={24} color="var(--text-muted)" />
            <div style={{ position: 'absolute', top: -2, right: -2, width: 10, height: 10, background: 'var(--danger)', borderRadius: '50%' }}></div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={20} color="white" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>Admin User</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Transport Mgr</span>
            </div>
          </div>
        </div>
      </header>

      {/* Metrics Row */}
      <MetricCards />

      {/* Main Content Area */}
      <div style={{ display: 'flex', gap: '24px', flex: 1, minHeight: '400px' }}>
        <div style={{ flex: 2, display: 'flex', flexDirection: 'column' }}>
          <MapArea />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <AlertPanel />
        </div>
      </div>
      
    </div>
  );
};

export default Dashboard;
