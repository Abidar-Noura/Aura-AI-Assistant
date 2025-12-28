import React, { useState } from 'react';
import { Plus, CheckCircle, Circle, Trash2 } from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design system review", completed: false },
    { id: 2, title: "AI Voice Integration", completed: true }
  ]);

  // دالة تغيير الحالة مباشرة
  const handleToggle = (id) => {
    setTasks(prevTasks => {
      return prevTasks.map(t => {
        if (t.id === id) {
          return { ...t, completed: !t.completed };
        }
        return t;
      });
    });
  };

  return (
    <div className="tasks-page ai-container" style={{ minHeight: '100vh', position: 'relative' }}>
      <div className="tasks-header" style={{ padding: '20px', textAlign: 'center' }}>
        <h1 style={{ color: '#a855f7' }}>My Tasks</h1>
      </div>

      <div className="tasks-list" style={{ width: '90%', margin: '0 auto' }}>
        {tasks.map((task) => (
          <div 
            key={task.id}
            // استدعاء الدالة هنا
            onClick={() => handleToggle(task.id)}
            style={{
              background: task.completed ? '#f9f9f9' : 'white',
              padding: '15px',
              borderRadius: '15px',
              marginBottom: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
              cursor: 'pointer',
              border: task.completed ? '1px solid #eee' : '1px solid #a855f722',
              transition: '0.2s'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {/* أيقونة الحالة */}
              {task.completed ? 
                <CheckCircle size={24} color="#a855f7" weight="fill" /> : 
                <Circle size={24} color="#ccc" />
              }
              <span style={{ 
                textDecoration: task.completed ? 'line-through' : 'none',
                color: task.completed ? '#aaa' : '#333',
                fontSize: '16px'
              }}>
                {task.title}
              </span>
            </div>

            <button 
              onClick={(e) => {
                e.stopPropagation(); // منع التشطيب عند المسح
                setTasks(tasks.filter(t => t.id !== task.id));
              }}
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <Trash2 size={18} color="#ff4444" />
            </button>
          </div>
        ))}
      </div>

      <button 
        onClick={() => {
          const val = prompt("New task:");
          if(val) setTasks([{id: Date.now(), title: val, completed: false}, ...tasks]);
        }}
        style={{
          position: 'fixed', bottom: '100px', right: '30px',
          width: '60px', height: '60px', borderRadius: '50%',
          backgroundColor: '#a855f7', color: 'white', border: 'none',
          fontSize: '30px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(168,85,247,0.4)'
        }}
      >
        <Plus />
      </button>
    </div>
  );
};

export default Tasks;