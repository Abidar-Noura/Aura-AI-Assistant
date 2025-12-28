import React, { useState, useEffect } from 'react';
import { Mic, List, Settings, Palette, Type, Lock, Trash2, Plus, ChevronRight, CheckCircle } from 'lucide-react';

const AuraFinalApp = () => {
  const [activeTab, setActiveTab] = useState('voice');
  const [themeColor, setThemeColor] = useState('#a855f7');
  const [font, setFont] = useState('sans-serif');
  const [isListening, setIsListening] = useState(false);
  
  // 1. إدارة المهام (Tasks State)
  const [tasks, setTasks] = useState([
    { id: 1, title: "Welcome to Aura AI", completed: true },
    { id: 2, title: "Try adding a task by voice", completed: false }
  ]);

  // 2. دالة نطق امرأة (Noursine Voice)
  const speak = (text) => {
    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    utter.voice = voices.find(v => v.name.includes('Google US English') || v.name.includes('Zira')) || voices[0];
    utter.lang = 'en-US';
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
  };

  // 3. دالة التعرف على الصوت وإضافة المهمة
  const startVoiceCommand = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("Your browser doesn't support Voice.");

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      speak("I am listening, what is your task?");
    };

    recognition.onresult = (event) => {
      const command = event.results[0][0].transcript;
      setIsListening(false);
      
      // إضافة المهمة للقائمة
      const newTask = { id: Date.now(), title: command, completed: false };
      setTasks(prev => [newTask, ...prev]);
      
      speak(`Ok, I added ${command} to your tasks.`);
      setActiveTab('tasks'); // كيدينا لصفحة المهام باش نشوفوها تزدات
    };

    recognition.onerror = () => setIsListening(false);
    recognition.start();
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', fontFamily: font, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      
      {/* Background Blobs */}
      <div style={blobContainerStyle}>
        <div style={{...blobStyle, background: themeColor, top: '-10%', left: '-10%', animation: 'float 8s infinite alternate'}} />
        <div style={{...blobStyle, background: themeColor, bottom: '10%', right: '-10%', opacity: 0.3, animation: 'float 10s infinite alternate-reverse'}} />
      </div>

      <div style={{ flex: 1, zIndex: 2, display: 'flex', flexDirection: 'column', padding: '20px', overflowY: 'auto' }}>
        
        {/* صفحة الصوت */}
        {activeTab === 'voice' && (
          <div style={centerContent}>
            <h1 style={{color: themeColor, letterSpacing: '2px', fontWeight: '800'}}>AURA AI</h1>
            <div onClick={startVoiceCommand} style={{
              ...micWrapper, 
              boxShadow: isListening ? `0 0 50px ${themeColor}` : '0 10px 30px rgba(0,0,0,0.1)',
              transform: isListening ? 'scale(1.1)' : 'scale(1)',
              borderColor: isListening ? themeColor : '#eee'
            }}>
              <Mic size={40} color={isListening ? 'white' : themeColor} />
              {isListening && <div style={{...pulseRing, border: `2px solid ${themeColor}`}} />}
            </div>
            <p style={{color: '#888', marginTop: '20px'}}>{isListening ? 'Listening...' : 'Tap to add task by voice'}</p>
          </div>
        )}

        {/* صفحة المهام - عامرة دابا */}
        {activeTab === 'tasks' && (
          <div style={{marginTop: '20px'}}>
            <h2 style={{color: themeColor}}>My Tasks</h2>
            {tasks.map(task => (
              <div key={task.id} style={taskCardStyle}>
                <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                  <CheckCircle size={20} color={task.completed ? themeColor : '#eee'} />
                  <span style={{textDecoration: task.completed ? 'line-through' : 'none', color: '#444'}}>{task.title}</span>
                </div>
                <Trash2 size={16} color="#ff4444" onClick={() => setTasks(tasks.filter(t => t.id !== task.id))} style={{cursor:'pointer'}}/>
              </div>
            ))}
            <button onClick={() => {const t = prompt("Task name:"); if(t) setTasks([{id:Date.now(), title:t, completed:false}, ...tasks])}} 
              style={{...addBtn, background: themeColor}}><Plus color="white"/></button>
          </div>
        )}

        {/* صفحة الإعدادات */}
        {activeTab === 'settings' && (
          <div style={{marginTop: '20px'}}>
            <h2 style={{color: themeColor}}>Settings</h2>
            <div style={cardStyle}>
              <p style={labelStyle}><Palette size={16}/> Appearance</p>
              <div style={{display: 'flex', gap: '10px'}}>
                {['#a855f7', '#ec4899', '#3b82f6', '#10b981'].map(c => (
                  <div key={c} onClick={() => setThemeColor(c)} style={{width: '30px', height: '30px', borderRadius: '50%', background: c, cursor: 'pointer', border: themeColor === c ? '3px solid white' : 'none'}} />
                ))}
              </div>
            </div>
            <div style={cardStyle}>
              <p style={labelStyle}><Type size={16}/> Font Style</p>
              <select onChange={(e) => setFont(e.target.value)} style={inputStyle}>
                <option value="sans-serif">Modern</option>
                <option value="serif">Elegant</option>
                <option value="monospace">Technical</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav style={navStyle}>
        {[{ id: 'voice', icon: <Mic size={20}/>, label: 'Voice' }, { id: 'tasks', icon: <List size={20}/>, label: 'Tasks' }, { id: 'settings', icon: <Settings size={20}/>, label: 'Settings' }].map(t => (
          <div key={t.id} onClick={() => setActiveTab(t.id)} style={{...navItem, color: activeTab === t.id ? themeColor : '#ccc'}}>
            {t.icon}<span style={{fontSize: '10px'}}>{t.label}</span>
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

// Styles
const blobContainerStyle = { position: 'absolute', width: '100%', height: '100%', zIndex: 0 };
const blobStyle = { position: 'absolute', width: '250px', height: '250px', borderRadius: '50%', filter: 'blur(60px)', opacity: 0.2 };
const centerContent = { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' };
const micWrapper = { width: '100px', height: '100px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: '0.4s', position: 'relative', border: '2px solid #eee' };
const pulseRing = { position: 'absolute', width: '100px', height: '100px', borderRadius: '50%', animation: 'pulse 2s infinite' };
const navStyle = { height: '70px', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', display: 'flex', justifyContent: 'space-around', alignItems: 'center', borderTop: '1px solid #eee', zIndex: 10 };
const navItem = { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer' };
const taskCardStyle = { background: 'white', padding: '15px', borderRadius: '12px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' };
const addBtn = { position: 'absolute', bottom: '90px', right: '20px', width: '50px', height: '50px', borderRadius: '50%', border: 'none', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.2)', cursor: 'pointer' };
const cardStyle = { background: 'white', padding: '15px', borderRadius: '15px', marginBottom: '10px' };
const labelStyle = { fontSize: '12px', fontWeight: 'bold', color: '#666', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '5px' };
const inputStyle = { width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #eee' };

export default AuraFinalApp;