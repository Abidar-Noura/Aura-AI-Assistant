import React, { useState } from 'react';
import { PhoneCall, Mic, Trash2, CheckCircle, Bell } from 'lucide-react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Morning workout routine", time: "06:00 AM", completed: false },
    { id: 2, text: "Team meeting preparation", time: "09:30 AM", completed: false }
  ]);
  
  const robotName = "نورسين";

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-info">
          <h1>Smart To-Do</h1>
          <p>Sunday, December 28</p>
        </div>
        <button className="menu-btn">☰</button>
      </header>

      <div className="progress-card">
        <div className="progress-text">
          <span>Today's Progress</span>
          <span>{tasks.filter(t => t.completed).length}/{tasks.length}</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '25%' }}></div>
        </div>
      </div>

      <section className="tasks-section">
        <h2>Tasks</h2>
        <div className="tasks-list">
          {tasks.map(task => (
            <div key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
              <div className="task-main">
                <div className="check-ring"></div>
                <div className="task-content">
                  <h3>{task.text}</h3>
                  <div className="time-badge">
                    <span className="clock-icon">🕒</span> {task.time}
                  </div>
                </div>
              </div>
              <div className="task-actions">
                <button className="icon-btn purple"><Bell size={18} /></button>
                <button className="icon-btn gray"><Trash2 size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="ai-controls">
         <button className="add-task-btn" onClick={() => speak("أنا نورسين، كيف أساعدك؟")}>
           <span>+ Add Task</span>
         </button>
      </div>
    </div>
  );
}

export default App;