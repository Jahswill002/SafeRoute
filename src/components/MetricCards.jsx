import React from 'react';
import { overallMetrics } from '../mockData';
import { Bus, Users, ShieldAlert, CheckCircle2 } from 'lucide-react';

const MetricCards = () => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '24px' }}>
      <Card 
        title="Active Fleet" 
        value={`${overallMetrics.activeBuses} / ${overallMetrics.totalBuses}`} 
        subtitle="Buses currently en route"
        icon={<Bus size={24} color="var(--primary)" />}
        trend="+2 this morning"
      />
      <Card 
        title="Students In Transit" 
        value={overallMetrics.studentsInTransit} 
        subtitle="Monitored in real-time"
        icon={<Users size={24} color="#8b5cf6" />}
      />
      <Card 
        title="Students Arrived" 
        value={overallMetrics.studentsArrived} 
        subtitle="Safely at school"
        icon={<CheckCircle2 size={24} color="var(--success)" />}
      />
      <Card 
        title="Active SOS Alerts" 
        value={overallMetrics.sosAlerts} 
        subtitle="Requires immediate attention"
        icon={<ShieldAlert size={24} color="var(--danger)" />}
        isAlert={overallMetrics.sosAlerts > 0}
      />
    </div>
  );
};

const Card = ({ title, value, subtitle, icon, trend, isAlert }) => (
  <div className="glass-panel" style={{ 
    padding: '24px', 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '12px',
    border: isAlert ? '1px solid var(--danger)' : '1px solid var(--glass-border)',
    boxShadow: isAlert ? '0 0 20px rgba(239, 68, 68, 0.2)' : '0 4px 30px rgba(0, 0, 0, 0.1)'
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '500' }}>{title}</span>
      <div style={{ 
        background: 'rgba(255, 255, 255, 0.05)', 
        padding: '8px', 
        borderRadius: '10px' 
      }}>
        {icon}
      </div>
    </div>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
      <h3 style={{ fontSize: '2rem', fontWeight: '700', margin: 0, color: isAlert ? 'var(--danger)' : 'white' }}>{value}</h3>
      {trend && <span style={{ color: 'var(--success)', fontSize: '0.85rem', fontWeight: '600' }}>{trend}</span>}
    </div>
    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{subtitle}</span>
  </div>
);

export default MetricCards;
