import React, { useState } from 'react';
import { Plus, Circle } from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design system review", desc: "Review component library", priority: "high" },
    { id: 2, title: "Client presentation", desc: "Quarterly report", priority: "medium" }
  ]);

  return (
    <div className="tasks-page" style={{ padding: '20px', textAlign: 'left' }}>
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ color: '#581c87', fontSize: '28px', margin: '0' }}>My Tasks</h1>
        <p style={{ color: '#a1a1aa', fontSize: '14px' }}>You have {tasks.length} active tasks</p>
      </header>

      <div className="task-list">
        {tasks.map(task => (
          <div key={task.id} className="task-card" style={{
            background: 'white', padding: '15px', borderRadius: '20px', 
            marginBottom: '15px', display: 'flex', gap: '15px', alignItems: 'flex-start',
            boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
          }}>
            <Circle size={22} color="#e2e8f0" style={{ marginTop: '3px' }} />
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 5px 0', fontSize: '16px', color: '#1e293b' }}>{task.title}</h3>
              <p style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#64748b' }}>{task.desc}</p>
              <span style={{ 
                fontSize: '10px', padding: '4px 12px', borderRadius: '20px',
                background: task.priority === 'high' ? '#fee2e2' : '#f3e8ff',
                color: task.priority === 'high' ? '#ef4444' : '#a855f7',
                fontWeight: 'bold', textTransform: 'uppercase'
              }}>
                {task.priority}
              </span>
            </div>
          </div>
        ))}
      </div>

      <button className="add-btn" style={{
        position: 'absolute', bottom: '100px', right: '20px',
        width: '50px', height: '50px', borderRadius: '50%',
        background: 'linear-gradient(135deg, #a855f7, #d946ef)',
        border: 'none', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 10px 20px rgba(168, 85, 247, 0.3)', cursor: 'pointer'
      }}>
        <Plus size={24} />
      </button>
    </div>
  );
};

export default Tasks;