import React, { useState } from 'react';
import { Plus, CheckCircle, Circle, Trash2 } from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design system review", completed: false },
    { id: 2, title: "AI Voice Integration", completed: true }
  ]);

  // 1. دالة التشطيب (Toggle)
  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // 2. دالة المسح (Delete)
  const deleteTask = (e, id) => {
    e.stopPropagation(); // باش ما يتشطبش السطر ملي نبغيو غير نمسحوه
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="tasks-page ai-container">
      <div className="ai-blobs">
        <div className="blob b1"></div>
        <div className="blob b2"></div>
      </div>

      <div className="tasks-header">
        <h1 className="aura-gradient-text">My Tasks</h1>
      </div>

      <div className="tasks-list" style={{ zIndex: 10, width: '90%', margin: '0 auto' }}>
        {tasks.map(task => (
          <div 
            key={task.id} 
            className="task-card" 
            onClick={() => toggleTask(task.id)} // كليك هنا باش تشطبي
            style={{
              background: 'rgba(255, 255, 255, 0.8)',
              backdropFilter: 'blur(10px)',
              padding: '15px',
              borderRadius: '15px',
              marginBottom: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              border: '1px solid rgba(168, 85, 247, 0.1)',
              cursor: 'pointer',
              transition: '0.3s',
              opacity: task.completed ? 0.7 : 1 // كيولي باهت شوية ملي كيتشطب
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {/* تبديل الأيقونة تلقائياً */}
              {task.completed ? 
                <CheckCircle color="#a855f7" size={22} /> : 
                <Circle color="#ccc" size={22} />
              }
              <span style={{ 
                textDecoration: task.completed ? 'line-through' : 'none', 
                color: task.completed ? '#999' : '#444' 
              }}>
                {task.title}
              </span>
            </div>
            
            {/* زر المسح خدام دابا */}
            <Trash2 
              size={18} 
              color="#ff4444" 
              onClick={(e) => deleteTask(e, task.id)} 
              style={{ cursor: 'pointer' }}
            />
          </div>
        ))}
      </div>

      <button className="add-task-btn" style={{
        position: 'fixed', bottom: '100px', right: '30px',
        background: '#a855f7', color: 'white', border: 'none',
        width: '60px', height: '60px', borderRadius: '50%',
        boxShadow: '0 10px 20px rgba(168, 85, 247, 0.3)',
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        cursor: 'pointer'
      }}>
        <Plus size={30} />
      </button>
    </div>
  );
};

export default Tasks;