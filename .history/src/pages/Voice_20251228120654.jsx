import React, { useState } from 'react';
import { Mic, List, Settings, User, Bell, Moon, Shield, ChevronRight } from 'lucide-react';

const VoiceApp = () => {
  const [activeTab, setActiveTab] = useState('voice');
  const [isListening, setIsListening] = useState(false);

  // مكون صفحة الإعدادات (Settings Page)
  const SettingsPage = () => (
    <div className="settings-page" style={{ padding: '20px', zIndex: 1, width: '100%' }}>
      <h2 className="aura-title" style={{ fontSize: '20px', marginBottom: '30px' }}>Settings</h2>
      {[
        { icon: <User size={20}/>, label: "Profile", color: "#a855f7" },
        { icon: <Bell size={20}/>, label: "Notifications", color: "#ec4899" },
        { icon: <Moon size={20}/>, label: "Dark Mode", color: "#3b82f6" },
        { icon: <Shield size={20}/>, label: "Privacy", color: "#10b981" },
      ].map((opt, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'rgba(255,255,255,0.8)', padding: '15px', borderRadius: '15px', 
          marginBottom: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span style={{ color: opt.color }}>{opt.icon}</span>
            <span style={{ fontWeight: '500', color: '#444' }}>{opt.label}</span>
          </div>
          <ChevronRight size={18} color="#ccc" />
        </div>
      ))}
    </div>
  );

  return (
    <div className="voice-page">
      <div className="ai-blobs">
        <div className="blob b1"></div>
        <div className="blob b2"></div>
      </div>

      {/* عرض الصفحة بناءً على الزر المضغوط */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
        {activeTab === 'voice' && (
          <>
            <div style={{marginTop: '40px'}}>
              <h1 className="aura-title">AURA AI</h1>
              <p className="system-status">● SYSTEM ACTIVE</p>
            </div>
            <div className={`mic-section ${isListening ? 'is-listening' : ''}`} style={{marginTop: '80px'}}>
              <div className="pulse"></div>
              <button className="mic-btn" onClick={() => setIsListening(!isListening)}>
                <Mic size={38} />
              </button>
            </div>
            <p style={{marginTop: '40px', color: '#94a3b8'}}>Tap to speak</p>
          </>
        )}

        {activeTab === 'settings' && <SettingsPage />}
        
        {activeTab === 'tasks' && (
          <div style={{padding: '20px'}}>
            <h2 className="aura-title">Tasks</h2>
            <p style={{color: '#888', textAlign: 'center', marginTop: '20px'}}>No tasks yet</p>
          </div>
        )}
      </div>

      {/* الـ Bottom Nav اللي كيخلينا نتحكمو */}
      <nav className="bottom-nav">
        <div className={`nav-item ${activeTab === 'voice' ? 'active' : ''}`} onClick={() => setActiveTab('voice')}>
          <Mic size={22} />
          <span>Voice</span>
        </div>
        <div className={`nav-item ${activeTab === 'tasks' ? 'active' : ''}`} onClick={() => setActiveTab('tasks')}>
          <List size={22} />
          <span>Tasks</span>
        </div>
        <div className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
          <Settings size={22} />
          <span>Settings</span>
        </div>
      </nav>
    </div>
  );
};

export default VoiceApp;