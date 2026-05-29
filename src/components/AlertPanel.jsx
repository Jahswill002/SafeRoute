import React from 'react';
import { mockAlerts } from '../mockData';
import { formatDistanceToNow } from 'date-fns';
import { ShieldAlert, Clock, AlertTriangle } from 'lucide-react';

const AlertPanel = () => {
  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '600', margin: 0 }}>Live Alerts</h3>
        <span style={{ 
          background: 'rgba(239, 68, 68, 0.15)', 
          color: 'var(--danger)', 
          padding: '4px 12px', 
          borderRadius: '20px',
          fontSize: '0.8rem',
          fontWeight: 'bold'
        }}>{mockAlerts.length} Unresolved</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto', flex: 1, paddingRight: '4px' }}>
        {mockAlerts.map(alert => (
          <AlertItem key={alert.id} alert={alert} />
        ))}
        {mockAlerts.length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '40px' }}>
            <div style={{ marginBottom: '12px', opacity: 0.5 }}><ShieldAlert size={48} /></div>
            <p>No active alerts right now.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const AlertItem = ({ alert }) => {
  const isSOS = alert.type === 'sos';
  const Icon = isSOS ? ShieldAlert : AlertTriangle;
  const color = isSOS ? 'var(--danger)' : 'var(--warning)';
  const bgColor = isSOS ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)';

  return (
    <div style={{ 
      padding: '16px', 
      borderRadius: '12px', 
      background: bgColor,
      borderLeft: `4px solid ${color}`,
      display: 'flex',
      gap: '16px',
      animation: 'slideIn 0.3s ease-out'
    }}>
      <div style={{ 
        background: isSOS ? 'var(--danger)' : 'var(--warning)', 
        width: '40px', 
        height: '40px', 
        borderRadius: '50%', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: isSOS ? '0 0 15px rgba(239, 68, 68, 0.5)' : 'none',
        animation: isSOS ? 'pulseGlow 2s infinite' : 'none'
      }}>
        <Icon size={20} color="white" />
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h4 style={{ fontWeight: '600', fontSize: '1rem', margin: 0, color: 'white' }}>{alert.busName}</h4>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={12} />
            {formatDistanceToNow(new Date(alert.time))} ago
          </span>
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>{alert.message}</p>
        
        {isSOS && (
          <div style={{ marginTop: '12px', display: 'flex', gap: '12px' }}>
            <button style={{ 
              background: 'var(--danger)', 
              color: 'white', 
              border: 'none', 
              padding: '6px 16px', 
              borderRadius: '6px', 
              fontWeight: '600',
              cursor: 'pointer'
            }}>Resolve SOS</button>
            <button style={{ 
              background: 'transparent', 
              color: 'white', 
              border: '1px solid var(--border)', 
              padding: '6px 16px', 
              borderRadius: '6px', 
              fontWeight: '500',
              cursor: 'pointer'
            }}>Contact Matron</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertPanel;
