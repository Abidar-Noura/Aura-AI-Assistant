import React, { useState } from 'react';
import Voice from './pages/Voice';
import Tasks from './pages/Tasks';
import './App.css';
import { Mic, List, Settings as SettingsIcon } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('voice');

  return (
    <div className="app-container" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100vh', 
      background: '#fff',
      overflow: 'hidden' 
    }}>
      
      {/* عرض الصفحة المختارة فقط */}
      <div className="main-content" style={{ flex: 1, overflowY: 'auto' }}>
        {activeTab === 'voice' && <Voice />}
        {activeTab === 'tasks' && <Tasks />}
        {activeTab === 'settings' && (
          <div style={{ padding: '20px', textAlign: 'center' }}>
            <h2 style={{ color: '#a855f7' }}>Settings</h2>
            <p style={{ color: '#999' }}>Settings page is being updated...</p>
          </div>
        )}
      </div>

      {/* Navigation Bar - بار وحدة نقية */}
      <nav className="bottom-nav" style={{ 
        height: '75px', 
        display: 'flex', 
        justifyContent: 'space-around', 
        alignItems: 'center', 
        borderTop: '1px solid #f0f0f0',
        background: '#fff'
      }}>
        <button onClick={() => setActiveTab('voice')} style={navBtnStyle(activeTab === 'voice')}>
          <Mic size={24} />
          <span style={{ fontSize: '10px' }}>Voice</span>
        </button>

        <button onClick={() => setActiveTab('tasks')} style={navBtnStyle(activeTab === 'tasks')}>
          <List size={24} />
          <span style={{ fontSize: '10px' }}>Tasks</span>
        </button>

        <button onClick={() => setActiveTab('settings')} style={navBtnStyle(activeTab === 'settings')}>
          <SettingsIcon size={24} />
          <span style={{ fontSize: '10px' }}>Settings</span>
        </button>
      </nav>
    </div>
  );
}

// ستايل الأزرار باش يكون الكود نقي
const navBtnStyle = (isActive) => ({
  background: 'none',
  border: 'none',
  color: isActive ? '#a855f7' : '#ccc',
  cursor: 'pointer',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '4px',
  transition: '0.3s'
});

export default App;