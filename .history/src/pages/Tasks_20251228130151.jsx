import React, { useState } from 'react';
import { Plus, CheckCircle, Circle, Trash2 } from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design system review", completed: false },
    { id: 2, title: "AI Voice Integration", completed: true }
  ]);

  // دالة وحدة كتحكم ف كلشي
  const handleTaskClick = (id) => {
    const updatedTasks = tasks.map(t => {
      if (t.id === id) {
        return { ...t, completed: !t.completed };
      }
      return t;
    });
    setTasks(updatedTasks);
  };

  return (
    <div style={{ padding: '20px', minHeight: '100vh', background: '#f8fafc' }}>
      <h1 style={{ textAlign: 'center', color: '#a855f7' }}>My Tasks</h1>

      <div style={{ maxWidth: '400px', margin: '0 auto' }}>
        {tasks.map((task) => (
          <div 
            key={task.id}
            // جربي هاد الكليكة دابا
            onClick={() => handleTaskClick(task.id)}
            style={{
              background: 'white',
              padding: '15px',
              borderRadius: '12px',
              marginBottom: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
              border: task.completed ? '2px solid #a855f7' : '1px solid #eee',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              userSelect: 'none' // كيمنع اختيار النص بالخطأ ملي كتكليكي بزاف
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {task.completed ? (
                <CheckCircle size={24} color="#a855f7" />
              ) : (
                <Circle size={24} color="#ccc" />
              )}
              <span style={{ 
                textDecoration: task.completed ? 'line-through' : 'none',
                color: task.completed ? '#a1a1aa' : '#1e293b',
                fontSize: '16px',
                fontWeight: '500'
              }}>
                {task.title}
              </span>
            </div>

            <button 
              onClick={(e) => {
                e.stopPropagation(); // باش ما يتشطبش ملي نبغيو نمسحوه
                setTasks(tasks.filter(t => t.id !== task.id));
              }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '5px' }}
            >
              <Trash2 size={18} color="#ef4444" />
            </button>
          </div>
        ))}
      </div>

      <button 
        onClick={() => {
          const val = prompt("Enter task:");
          if(val) setTasks([{id: Date.now(), title: val, completed: false}, ...tasks]);
        }}
        style={{
          position: 'fixed', bottom: '100px', right: '30px',
          width: '55px', height: '55px', borderRadius: '50%',
          backgroundColor: '#a855f7', color: 'white', border: 'none',
          cursor: 'pointer', boxShadow: '0 4px 12px rgba(168,85,247,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}
      >
        <Plus size={28} />
      </button>
    </div>
  );
};

export default Tasks;