import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, User, Bus, Users } from 'lucide-react';

const Login = ({ setAuthRole }) => {
  const navigate = useNavigate();

  const handleLogin = (role) => {
    setAuthRole(role);
    if (role === 'admin') navigate('/admin');
    if (role === 'matron') navigate('/matron');
    if (role === 'parent') navigate('/parent');
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '100vh', 
      width: '100vw',
      background: 'var(--bg-dark)'
    }}>
      
      <div style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ background: 'var(--primary)', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ShieldAlert size={28} color="white" />
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', color: 'white', margin: 0 }}>SafeRoute <span style={{ color: 'var(--primary)' }}>NG</span></h1>
      </div>

      <div className="glass-panel" style={{ padding: '40px', width: '400px', maxWidth: '90%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <h2 style={{ margin: '0 0 20px 0', textAlign: 'center', fontSize: '1.25rem' }}>Select User Role</h2>
        
        <button onClick={() => handleLogin('admin')} className="role-btn">
          <div className="icon-wrap bg-primary"><Settings size={20} /></div>
          <span>School Admin</span>
        </button>

        <button onClick={() => handleLogin('matron')} className="role-btn">
          <div className="icon-wrap bg-warning"><Bus size={20} /></div>
          <span>Bus Matron</span>
        </button>

        <button onClick={() => handleLogin('parent')} className="role-btn">
          <div className="icon-wrap bg-success"><Users size={20} /></div>
          <span>Parent</span>
        </button>
      </div>

      <style>{`
        .role-btn {
          display: flex;
          align-items: center;
          gap: 16px;
          background: rgba(255,255,255,0.05);
          border: 1px solid var(--glass-border);
          padding: 16px;
          border-radius: 12px;
          color: white;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          width: 100%;
        }
        .role-btn:hover {
          background: rgba(255,255,255,0.1);
          transform: translateY(-2px);
        }
        .icon-wrap {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .bg-primary { background: var(--primary); }
        .bg-warning { background: var(--warning); }
        .bg-success { background: var(--success); }
      `}</style>
    </div>
  );
};

// Quick fix for missing icon above
import { Settings } from 'lucide-react';

export default Login;
