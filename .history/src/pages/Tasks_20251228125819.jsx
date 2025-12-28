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
    e.stopPropagation(); // مهم جداً: كيمنع التشطيب ملي كنبغي نمسح
    setTasks(tasks.filter(task => task.id !== id));
  };

  // 3. دالة إضافة مهمة جديدة (NEW)
  const addTask = () => {
    const title = prompt("Write your new task:");
    if (title && title.trim() !== "") {
      const newTask = {
        id: Date.now(),
        title: title,
        completed: false
      };
      setTasks([newTask, ...tasks]);
    }
  };

  return (
    <div className="tasks-page ai-container" style={{ position: 'relative', minHeight: '100vh', paddingBottom: '120px' }}>
      <div className="ai-blobs">
        <div className="blob b1"></div>
        <div className="blob b2"></div>
      </div>

      <div className="tasks-header" style={{ textAlign: 'center', padding: '20px' }}>
        <h1 className="aura-gradient-text" style={{ fontSize: '28px', color: '#a855f7' }}>My Tasks</h1>
      </div>

      <div className="tasks-list" style={{ zIndex: 10, width: '90%', margin: '0 auto', position: 'relative' }}>
        {tasks.map(task => (
          <div 
            key={task.id} 
            className="task-card" 
            onClick={() => toggleTask(task.id)} 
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
              transition: 'all 0.3s ease',
              opacity: task.completed ? 0.6 : 1,
              transform: task.completed ? 'scale(0.98)' : 'scale(1)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {task.completed ? 
                <CheckCircle color="#a855f7" size={22} /> : 
                <Circle color="#ccc" size={22} />
              }
              <span style={{ 
                textDecoration: task.completed ? 'line-through' : 'none', 
                color: task.completed ? '#999' : '#444',
                fontSize: '16px'
              }}>
                {task.title}
              </span>
            </div>
            
            <div onClick={(e) => deleteTask(e, task.id)} style={{ padding: '5px' }}>
               <Trash2 size={18} color="#ff4444" style={{ cursor: 'pointer' }} />
            </div>
          </div>
        ))}
        
        {tasks.length === 0 && (
          <p style={{ textAlign: 'center', color: '#999', marginTop: '50px' }}>No tasks found. Add some!</p>
        )}
      </div>

      {/* زر الزائد ربطناه بدالة addTask */}
      <button 
        className="add-task-btn" 
        onClick={addTask} 
        style={{
          position: 'fixed', bottom: '100px', right: '30px',
          background: '#a855f7', color: 'white', border: 'none',
          width: '60px', height: '60px', borderRadius: '50%',
          boxShadow: '0 10px 20px rgba(168, 85, 247, 0.3)',
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          cursor: 'pointer', zIndex: 100
        }}
      >
        <Plus size={30} />
      </button>
    </div>
  );
};

export default Tasks;