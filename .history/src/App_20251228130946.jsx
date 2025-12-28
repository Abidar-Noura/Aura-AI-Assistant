import React, { useState } from 'react';
import Voice from './pages/Voice';
import Tasks from './pages/Tasks';
// import Settings from './pages/Settings'; // زيدي هاد السطر ملي تصاوبي ملف Settings.jsx
import './App.css';
import { Mic, List, Settings as SettingsIcon } from 'lucide-react';

function App() {
  // هاد الـ State هو اللي كيخلينا نتحكمو شكون الصفحة اللي باينة دابا
  const [activeTab, setActiveTab] = useState('voice');

  return (
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column', height: '100vh', position: 'relative' }}>
      
      {/* هاد الجزء هو اللي كيعرض الصفحة اللي اختاريتي */}
      <div className="content-area" style={{ flex: 1, overflowY: 'auto' }}>
        {activeTab === 'voice' && <Voice />}
        {activeTab === 'tasks' && <Tasks />}
        {/* {activeTab === 'settings' && <Settings />} */}
      </div>

      {/* هاد الشريط هو اللي غايبقا لتحت ديما باش تنقلي بيناتهم */}
      <nav className="bottom-nav" style={{ 
        height: '80px', 
        background: 'rgba(255,255,255,0.8)', 
        backdropFilter: 'blur(10px)',
        display: 'flex', 
        justifyContent: 'space-around', 
        alignItems: 'center', 
        borderTop: '1px solid #eee' 
      }}>
        <button 
          onClick={() => setActiveTab('voice')} 
          style={{ background: 'none', border: 'none', color: activeTab === 'voice' ? '#a855f7' : '#ccc', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <Mic size={activeTab === 'voice' ? 30 : 24} />
          <span style={{ fontSize: '10px' }}>Voice</span>
        </button>

        <button 
          onClick={() => setActiveTab('tasks')} 
          style={{ background: 'none', border: 'none', color: activeTab === 'tasks' ? '#a855f7' : '#ccc', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <List size={activeTab === 'tasks' ? 30 : 24} />
          <span style={{ fontSize: '10px' }}>Tasks</span>
        </button>

        <button 
          onClick={() => setActiveTab('settings')} 
          style={{ background: 'none', border: 'none', color: activeTab === 'settings' ? '#a855f7' : '#ccc', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <SettingsIcon size={activeTab === 'settings' ? 30 : 24} />
          <span style={{ fontSize: '10px' }}>Settings</span>
        </button>
      </nav>
    </div>
  );
}

export default App;