import React, { useState } from 'react';
import { Plus, CheckCircle, Circle, Trash2 } from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design system review", completed: false },
    { id: 2, title: "AI Voice Integration", completed: true }
  ]);

  return (
    <div className="tasks-page ai-container">
      {/* نفس الدوائر ديال الـ AI باش يبقاو الصفحات متشابهين */}
      <div className="ai-blobs">
        <div className="blob b1"></div>
        <div className="blob b2"></div>
      </div>

      <div className="tasks-header">
        <h1 className="aura-gradient-text">My Tasks</h1>
      </div>

      <div className="tasks-list" style={{ zIndex: 10, width: '90%' }}>
        {tasks.map(task => (
          <div key={task.id} className="task-card" style={{
            background: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(10px)',
            padding: '15px',
            borderRadius: '15px',
            marginBottom: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            border: '1px solid rgba(168, 85, 247, 0.1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {task.completed ? <CheckCircle color="#a855f7" /> : <Circle color="#ccc" />}
              <span style={{ textDecoration: task.completed ? 'line-through' : 'none', color: '#444' }}>
                {task.title}
              </span>
            </div>
            <Trash2 size={18} color="#ff4444" />
          </div>
        ))}
      </div>

      <button className="add-task-btn" style={{
        position: 'fixed', bottom: '100px', right: '30px',
        background: '#a855f7', color: 'white', border: 'none',
        width: '60px', height: '60px', borderRadius: '50%',
        boxShadow: '0 10px 20px rgba(168, 85, 247, 0.3)'
      }}>
        <Plus size={30} />
      </button>
    </div>
  );
};

export default Tasks;