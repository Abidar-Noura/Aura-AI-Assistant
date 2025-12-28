import React, { useState } from 'react';
import { Mic, List, Settings, User, Palette, Type, Trash2, Plus, CheckCircle, Circle, ChevronRight } from 'lucide-react';

const AuraNodeApp = () => {
  const [activeTab, setActiveTab] = useState('voice');
  const [themeColor, setThemeColor] = useState('#a855f7'); // اللون الافتراضي
  const [fontFamily, setFontFamily] = useState('Segoe UI'); // الخط الافتراضي
  
  // بيانات المهام (Tasks Data)
  const [tasks, setTasks] = useState([
    { id: 1, title: "Finish AI Presentation", completed: false },
    { id: 2, title: "Review Design System", completed: true },
  ]);

  // دالة إضافة مهمة بسيطة
  const addTask = () => {
    const title = prompt("Enter task title:");
    if (title) setTasks([...tasks, { id: Date.now(), title, completed: false }]);
  };

  // --- مكون صفحة المهام ---
  const TasksPage = () => (
    <div className="page-content" style={{ padding: '20px', width: '100%', fontFamily: fontFamily }}>
      <h2 className="aura-title" style={{ color: themeColor }}>My Tasks</h2>
      <div style={{ marginTop: '20px' }}>
        {tasks.map(task => (
          <div key={task.id} className="task-card" style={{
            background: 'white', padding: '15px', borderRadius: '15px', display: 'flex', 
            alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {task.completed ? <CheckCircle color={themeColor} /> : <Circle color="#ccc" />}
              <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>{task.title}</span>
            </div>
            <Trash2 size={18} color="#ff4444" onClick={() => setTasks(tasks.filter(t => t.id !== task.id))} />
          </div>
        ))}
      </div>
      <button onClick={addTask} style={{
        position: 'absolute', bottom: '100px', right: '30px', background: themeColor,
        color: 'white', border: 'none', width: '50px', height: '50px', borderRadius: '50%', boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
      }}><Plus /></button>
    </div>
  );

  // --- مكون صفحة الإعدادات ---
  const SettingsPage = () => (
    <div className="page-content" style={{ padding: '20px', width: '100%', fontFamily: fontFamily }}>
      <h2 className="aura-title" style={{ color: themeColor }}>Settings</h2>
      
      {/* إعدادات الألوان */}
      <div style={{ background: 'white', padding: '15px', borderRadius: '20px', marginBottom: '20px' }}>
        <p style={{ fontWeight: '600', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Palette size={18} color={themeColor} /> Theme Color
        </p>
        <div style={{ display: 'flex', gap: '10px' }}>
          {['#a855f7', '#ec4899', '#3b82f6', '#10b981', '#f59e0b'].map(color => (
            <div key={color} onClick={() => setThemeColor(color)} style={{
              width: '30px', height: '30px', borderRadius: '50%', background: color, 
              cursor: 'pointer', border: themeColor === color ? '3px solid #000' : 'none'
            }} />
          ))}
        </div>
      </div>

      {/* إعدادات الخطوط */}
      <div style={{ background: 'white', padding: '15px', borderRadius: '20px', marginBottom: '20px' }}>
        <p style={{ fontWeight: '600', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Type size={18} color={themeColor} /> Font Style
        </p>
        <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)} style={{
          width: '100%', padding: '10px', borderRadius: '10px', border: '1px solid #eee'
        }}>
          <option value="Segoe UI">Default (Segoe)</option>
          <option value="Courier New">Classic (Monospace)</option>
          <option value="Georgia">Elegant (Serif)</option>
          <option value="cursive">Fancy (Cursive)</option>
        </select>
      </div>

      <div style={{ background: 'white', padding: '15px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><User size={18} /> Profile Details</div>
         <ChevronRight size={18} color="#ccc" />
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
          <>
            <div style={{marginTop: '40px', textAlign: 'center'}}>
              <h1 className="aura-title" style={{ color: themeColor }}>AURA NODE</h1>
              <p className="system-status">● INTELLIGENT COMPANION</p>
            </div>
            <div className={`mic-section`} style={{marginTop: '80px'}}>
              <div className="pulse" style={{ borderColor: themeColor }}></div>
              <button className="mic-btn" style={{ color: themeColor }}>
                <Mic size={38} />
              </button>
            </div>
            <p style={{marginTop: '40px', color: '#94a3b8'}}>Ready to help</p>
          </>
        )}

        {activeTab === 'tasks' && <TasksPage />}
        {activeTab === 'settings' && <SettingsPage />}
      </div>

      <nav className="bottom-nav">
        <div className={`nav-item ${activeTab === 'voice' ? 'active' : ''}`} 
             style={{ color: activeTab === 'voice' ? themeColor : '#cbd5e1' }}
             onClick={() => setActiveTab('voice')}>
          <Mic size={22} /><span>Voice</span>
        </div>
        <div className={`nav-item ${activeTab === 'tasks' ? 'active' : ''}`} 
             style={{ color: activeTab === 'tasks' ? themeColor : '#cbd5e1' }}
             onClick={() => setActiveTab('tasks')}>
          <List size={22} /><span>Tasks</span>
        </div>
        <div className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`} 
             style={{ color: activeTab === 'settings' ? themeColor : '#cbd5e1' }}
             onClick={() => setActiveTab('settings')}>
          <Settings size={22} /><span>Settings</span>
        </div>
      </nav>
    </div>
  );
};

export default AuraNodeApp;