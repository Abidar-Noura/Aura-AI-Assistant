import React, { useState } from 'react';
import Voice from './pages/Voice';
import Tasks from './pages/Tasks';
import Settings from './pages/Settings';
import './App.css';
import { Mic, List, Settings as SettingsIcon } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('voice');

  return (
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      <div className="main-content" style={{ flex: 1, overflowY: 'auto' }}>
        {/* هاد الروابط هي اللي كتخلي كل صفحة معزولة على لخرى */}
        {activeTab === 'voice' && <Voice />}
        {activeTab === 'tasks' && <Tasks />}
        {activeTab === 'settings' && <Settings />}
      </div>

      <nav className="bottom-nav" style={{ height: '70px', display: 'flex', justifyContent: 'space-around', alignItems: 'center', borderTop: '1px solid #eee', background: '#fff' }}>
        <button onClick={() => setActiveTab('voice')} style={{ color: activeTab === 'voice' ? '#a855f7' : '#ccc', background: 'none', border: 'none', cursor: 'pointer' }}>
          <Mic size={24} /><br/><span style={{fontSize: '10px'}}>Voice</span>
        </button>
        <button onClick={() => setActiveTab('tasks')} style={{ color: activeTab === 'tasks' ? '#a855f7' : '#ccc', background: 'none', border: 'none', cursor: 'pointer' }}>
          <List size={24} /><br/><span style={{fontSize: '10px'}}>Tasks</span>
        </button>
        <button onClick={() => setActiveTab('settings')} style={{ color: activeTab === 'settings' ? '#a855f7' : '#ccc', background: 'none', border: 'none', cursor: 'pointer' }}>
          <SettingsIcon size={24} /><br/><span style={{fontSize: '10px'}}>Settings</span>
        </button>
      </nav>
    </div>
  );
}
export default App;