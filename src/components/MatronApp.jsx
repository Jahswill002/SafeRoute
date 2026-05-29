import React, { useState } from 'react';
import { LogOut, ShieldAlert, CheckCircle2, Circle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const mockManifest = [
  { id: 1, name: 'Aisha K.', stop: 'Allen Avenue', status: 'awaiting' },
  { id: 2, name: 'David N.', stop: 'Allen Avenue', status: 'awaiting' },
  { id: 3, name: 'Blessing M.', stop: 'Toyin Street', status: 'awaiting' },
  { id: 4, name: 'Samuel O.', stop: 'Toyin Street', status: 'awaiting' },
  { id: 5, name: 'Chidinma O.', stop: 'Opebi Road', status: 'awaiting' },
];

const MatronApp = ({ setAuthRole }) => {
  const navigate = useNavigate();
  const [students, setStudents] = useState(mockManifest);

  const toggleStatus = (id) => {
    setStudents(prev => prev.map(s => {
      if (s.id === id) {
        return { ...s, status: s.status === 'awaiting' ? 'boarded' : 'awaiting' };
      }
      return s;
    }));
  };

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
            <h2 style={{ margin: 0, fontSize: '1.2rem', color: 'white' }}>Bus 12 Manifest</h2>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Ikeja Route</span>
          </div>
          <button onClick={handleLogout} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <LogOut size={24} />
          </button>
        </header>

        {/* Student List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {students.map(student => (
              <div 
                key={student.id} 
                onClick={() => toggleStatus(student.id)}
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '16px',
                  background: student.status === 'boarded' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${student.status === 'boarded' ? 'var(--success)' : 'var(--glass-border)'}`,
                  borderRadius: '12px',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'white' }}>{student.name}</h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Stop: {student.stop}</span>
                </div>
                <div>
                  {student.status === 'boarded' ? (
                    <CheckCircle2 size={28} color="var(--success)" />
                  ) : (
                    <Circle size={28} color="var(--text-muted)" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SOS Footer */}
        <div style={{ padding: '20px', background: 'var(--bg-card)', borderTop: '1px solid var(--glass-border)' }}>
          <button style={{
            width: '100%',
            padding: '16px',
            background: 'var(--danger)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '12px',
            cursor: 'pointer',
            boxShadow: '0 0 20px rgba(239, 68, 68, 0.4)'
          }}>
            <ShieldAlert size={24} />
            TRIGGER SOS
          </button>
        </div>

      </div>
    </div>
  );
};

export default MatronApp;
