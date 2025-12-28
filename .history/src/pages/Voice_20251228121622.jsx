import React, { useState, useEffect } from 'react';
import { Mic, List, Settings, User, Palette, Type, Trash2, Plus, CheckCircle, Circle, ChevronRight, Lock, EyeOff } from 'lucide-react';

const AuraNodeApp = () => {
  const [activeTab, setActiveTab] = useState('voice');
  
  // --- States ديال الإعدادات (خدامة بصح) ---
  const [themeColor, setThemeColor] = useState('#a855f7'); 
  const [fontFamily, setFontFamily] = useState('Segoe UI');
  const [isLocked, setIsLocked] = useState(false); // إعداد الخصوصية

  // --- نظام المهام ---
  const [tasks, setTasks] = useState([
    { id: 1, title: "Explore Aura AI Features", completed: false },
  ]);

  const addTask = () => {
    const title = prompt("New Task:");
    if (title) setTasks([...tasks, { id: Date.now(), title, completed: false }]);
  };

  // --- تصحيح محرك الصوت (Voice Logic) ---
  const [isListening, setIsListening] = useState(false);
  const handleVoice = () => {
    setIsListening(true);
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.onresult = (e) => {
        alert("Aura heard: " + e.results[0][0].transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.start();
    } else {
      alert("Voice not supported in this browser.");
      setIsListening(false);
    }
  };

  // --- صفحة الإعدادات المطورة ---
  const SettingsPage = () => (
    <div className="page-content" style={{ padding: '20px', width: '100%', fontFamily: fontFamily }}>
      <h2 className="aura-title" style={{ color: themeColor }}>Settings</h2>
      
      {/* 1. Theme Selection (خدامة) */}
      <div className="settings-card" style={cardStyle}>
        <p style={labelStyle}><Palette size={18} color={themeColor} /> Theme Color</p>
        <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
          {['#a855f7', '#ec4899', '#3b82f6', '#10b981', '#f59e0b'].map(color => (
            <div key={color} onClick={() => setThemeColor(color)} style={{
              width: '32px', height: '32px', borderRadius: '50%', background: color, 
              cursor: 'pointer', border: themeColor === color ? '3px solid white' : 'none',
              boxShadow: themeColor === color ? `0 0 10px ${color}` : 'none'
            }} />
          ))}
        </div>
      </div>

      {/* 2. Font Style (3 أنواع مبدئياً) */}
      <div className="settings-card" style={cardStyle}>
        <p style={labelStyle}><Type size={18} color={themeColor} /> Font Style</p>
        <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)} style={inputStyle}>
          <option value="'Segoe UI', sans-serif">Modern (Default)</option>
          <option value="'Courier New', monospace">Technical (Mono)</option>
          <option value="'Georgia', serif">Elegant (Serif)</option>
        </select>
      </div>

      {/* 3. Account & Privacy (الأقسام الجديدة) */}
      <div className="settings-card" style={cardStyle}>
        <div style={rowStyle}><div style={rowContent}><User size={18} color={themeColor}/> Account Details</div> <ChevronRight size={16}/></div>
        <hr style={{opacity: 0.1, margin: '10px 0'}} />
        <div style={rowStyle} onClick={() => setIsLocked(!isLocked)}>
          <div style={rowContent}><Lock size={18} color={themeColor}/> App Lock</div> 
          <span style={{fontSize: '12px', color: isLocked ? themeColor : '#ccc'}}>{isLocked ? 'ON' : 'OFF'}</span>
        </div>
        <hr style={{opacity: 0.1, margin: '10px 0'}} />
        <div style={rowStyle}><div style={rowContent}><EyeOff size={18} color={themeColor}/> Privacy Policy</div> <ChevronRight size={16}/></div>
      </div>
    </div>
  );

  return (
    <div className="voice-page" style={{ fontFamily: fontFamily }}>
      <div className="ai-blobs">
        <div className="blob b1" style={{ background: themeColor }}></div>
        <div className="blob b2" style={{ background: themeColor }}></div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', overflowY: 'auto' }}>
        {activeTab === 'voice' && (
          <div style={{textAlign: 'center', marginTop: '60px'}}>
             <h1 className="aura-title" style={{ color: themeColor }}>AURA NODE</h1>
             <div className={`mic-section ${isListening ? 'is-listening' : ''}`} style={{margin: '60px 0'}}>
                <div className="pulse" style={{ borderColor: themeColor }}></div>
                <button className="mic-btn" onClick={handleVoice} style={{ color: themeColor }}>
                  <Mic size={40} />
                </button>
             </div>
             <p style={{color: '#94a3b8'}}>{isListening ? "Listening..." : "Tap to speak"}</p>
          </div>
        )}

        {activeTab === 'tasks' && (
            <div style={{padding: '20px', width: '100%'}}>
               <h2 className="aura-title" style={{ color: themeColor }}>Tasks</h2>
               {tasks.map(t => (
                 <div key={t.id} style={taskStyle}>
                   <div style={{display:'flex', gap:'10px'}}>
                    {t.completed ? <CheckCircle size={20} color={themeColor}/> : <Circle size={20} color="#ccc"/>}
                    {t.title}
                   </div>
                   <Trash2 size={16} color="#ff4444" onClick={() => setTasks(tasks.filter(x => x.id !== t.id))}/>
                 </div>
               ))}
               <button onClick={addTask} style={{...addBtnStyle, background: themeColor}}><Plus/></button>
            </div>
        )}

        {activeTab === 'settings' && <SettingsPage />}
      </div>

      <nav className="bottom-nav">
        {[
          { id: 'voice', icon: <Mic size={22}/>, label: 'Voice' },
          { id: 'tasks', icon: <List size={22}/>, label: 'Tasks' },
          { id: 'settings', icon: <Settings size={22}/>, label: 'Settings' }
        ].map(tab => (
          <div key={tab.id} 
               className={`nav-item ${activeTab === tab.id ? 'active' : ''}`} 
               style={{ color: activeTab === tab.id ? themeColor : '#cbd5e1' }}
               onClick={() => setActiveTab(tab.id)}>
            {tab.icon}<span>{tab.label}</span>
          </div>
        ))}
      </nav>
    </div>
  );
};

// --- Styles (CSS-in-JS لضمان التنظيم) ---
const cardStyle = { background: 'white', padding: '15px', borderRadius: '20px', marginBottom: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' };
const labelStyle = { fontWeight: '600', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' };
const inputStyle = { width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid #f0f0f0', outline: 'none' };
const rowStyle = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' };
const rowContent = { display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', fontWeight: '500' };
const taskStyle = { background: 'white', padding: '15px', borderRadius: '15px', display: 'flex', justifyContent: 'space-between', marginBottom: '10px' };
const addBtnStyle = { position: 'absolute', bottom: '100px', right: '20px', width: '50px', height: '50px', borderRadius: '50%', border: 'none', color: 'white', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' };

export default AuraNodeApp;