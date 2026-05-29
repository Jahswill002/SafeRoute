import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import MatronApp from './components/MatronApp';
import ParentApp from './components/ParentApp';

function App() {
  const [authRole, setAuthRole] = useState(null); // 'admin', 'matron', 'parent', or null

  return (
    <Router>
      <Routes>
        <Route path="/" element={
          authRole ? <Navigate to={`/${authRole}`} replace /> : <Login setAuthRole={setAuthRole} />
        } />
        
        <Route path="/admin" element={
          authRole === 'admin' ? (
            <div className="app-container">
              <Sidebar setAuthRole={setAuthRole} />
              <Dashboard />
            </div>
          ) : <Navigate to="/" replace />
        } />

        <Route path="/matron" element={
          authRole === 'matron' ? <MatronApp setAuthRole={setAuthRole} /> : <Navigate to="/" replace />
        } />

        <Route path="/parent" element={
          authRole === 'parent' ? <ParentApp setAuthRole={setAuthRole} /> : <Navigate to="/" replace />
        } />
        
        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
