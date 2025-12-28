import React, { useState } from 'react';
import { Mic, List, Settings, Palette, Type, Lock, Trash2, Plus, ChevronRight } from 'lucide-react';

const AuraFinalApp = () => {
  const [activeTab, setActiveTab] = useState('voice');
  const [themeColor, setThemeColor] = useState('#a855f7');
  const [font, setFont] = useState('sans-serif');
  const [isListening, setIsListening] = useState(false);

  // 1. Logic dial l'Animation (Interactivity)
  const toggleListening = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // simulate voice response
      setTimeout(() => setIsListening(false), 3000);
    }
  };

  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', 
      fontFamily: font, overflow: 'hidden', display: 'flex', flexDirection: 'column'
    }}>
      
      {/* Background Blobs (Moving) */}
      <div style={blobContainerStyle}>
        <div style={{...blobStyle, background: themeColor, top: '-10%', left: '-10%', animation: 'float 8s infinite alternate'}} />
        <div style={{...blobStyle, background: themeColor, bottom: '10%', right: '-10%', opacity: 0.3, animation: 'float 10s infinite alternate-reverse'}} />
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, zIndex: 2, display: 'flex', flexDirection: 'column', padding: '20px' }}>
        
        {activeTab === 'voice' && (
          <div style={centerContent}>
            <h1 style={{color: themeColor, letterSpacing: '2px', fontWeight: '800'}}>AURA AI</h1>
            <div onClick={toggleListening} style={{
              ...micWrapper, 
              boxShadow: isListening ? `0 0 50px ${themeColor}` : '0 10px 30px rgba(0,0,0,0.1)',
              transform: isListening ? 'scale(1.1)' : 'scale(1)',
              borderColor: isListening ? themeColor : '#eee'
            }}>
              <Mic size={40} color={isListening ? 'white' : themeColor} />
              {isListening && <div style={{...pulseRing, border: `2px solid ${themeColor}`}} />}
            </div>
            <p style={{color: '#888', marginTop: '20px'}}>{isListening ? 'Listening to you...' : 'Tap to start'}</p>
          </div>
        )}

        {activeTab === 'settings' && (
          <div style={{marginTop: '20px'}}>
            <h2 style={{color: themeColor}}>Settings</h2>
            
            {/* Theme Picker */}
            <div style={cardStyle}>
              <p style={labelStyle}><Palette size={16}/> Appearance</p>
              <div style={{display: 'flex', gap: '10px'}}>
                {['#a855f7', '#ec4899', '#3b82f6', '#10b981'].map(c => (
                  <div key={c} onClick={() => setThemeColor(c)} style={{
                    width: '30px', height: '30px', borderRadius: '50%', background: c, 
                    cursor: 'pointer', border: themeColor === c ? '3px solid white' : 'none',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                  }} />
                ))}
              </div>
            </div>

            {/* Font Picker */}
            <div style={cardStyle}>
              <p style={labelStyle}><Type size={16}/> Font Style</p>
              <select onChange={(e) => setFont(e.target.value)} style={inputStyle}>
                <option value="sans-serif">Modern</option>
                <option value="serif">Elegant</option>
                <option value="monospace">Technical</option>
              </select>
            </div>

            {/* Privacy Section */}
            <div style={cardStyle}>
               <div style={rowStyle}><div style={rowLabel}><Lock size={16}/> Privacy Lock</div> <ChevronRight size={16}/></div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation (Sticky at bottom) */}
      <nav style={navStyle}>
        {[
          { id: 'voice', icon: <Mic size={20}/>, label: 'Voice' },
          { id: 'tasks', icon: <List size={20}/>, label: 'Tasks' },
          { id: 'settings', icon: <Settings size={20}/>, label: 'Settings' }
        ].map(t => (
          <div key={t.id} onClick={() => setActiveTab(t.id)} style={{
            ...navItem, color: activeTab === t.id ? themeColor : '#ccc',
            borderBottom: activeTab === t.id ? `3px solid ${themeColor}` : 'none'
          }}>
            {t.icon}
            <span style={{fontSize: '10px'}}>{t.label}</span>
          </div>
        ))}
      </nav>

      <style>{`
        @keyframes float { from { transform: translate(0,0); } to { transform: translate(20px, 30px); } }
        @keyframes pulse { 0% { transform: scale(1); opacity: 1; } 100% { transform: scale(2); opacity: 0; } }
      `}</style>
    </div>
  );
};

// Styles Objects
const blobContainerStyle = { position: 'absolute', width: '100%', height: '100%', zIndex: 0 };
const blobStyle = { position: 'absolute', width: '250px', height: '250px', borderRadius: '50%', filter: 'blur(60px)', opacity: 0.2 };
const centerContent = { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' };
const micWrapper = { 
  width: '100px', height: '100px', borderRadius: '50%', background: 'white', 
  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
  transition: '0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)', position: 'relative', border: '2px solid #eee'
};
const pulseRing = { position: 'absolute', width: '100px', height: '100px', borderRadius: '50%', animation: 'pulse 2s infinite' };
const navStyle = { height: '70px', background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', display: 'flex', justifyContent: 'space-around', alignItems: 'center', borderTop: '1px solid #eee', zIndex: 10 };
const navItem = { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer', padding: '10px', transition: '0.3s' };
const cardStyle = { background: 'white', padding: '15px', borderRadius: '15px', marginBottom: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' };
const labelStyle = { fontSize: '12px', fontWeight: 'bold', color: '#666', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '5px' };
const inputStyle = { width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #eee' };
const rowStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center' };
const rowLabel = { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' };

export default AuraFinalApp;