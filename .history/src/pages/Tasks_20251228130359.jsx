import React, { useState } from 'react';
import { Plus, CheckCircle, Circle, Trash2 } from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design system review", completed: false },
    { id: 2, title: "AI Voice Integration", completed: true }
  ]);

  return (
    <div className="tasks-page" style={{ padding: '20px', minHeight: '100vh', background: '#f8fafc', position: 'relative' }}>
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#a855f7', fontSize: '28px', fontWeight: '800' }}>My Tasks</h1>
      </div>

      <div style={{ maxWidth: '450px', margin: '0 auto', zIndex: 10, position: 'relative' }}>
        {tasks.map(task => (
          <div 
            key={task.id} 
            // هاد السطر هو السر: غير تبركي ف أي بلاصة ف الكارط كيتشطب عليها
            onClick={() => {
              setTasks(tasks.map(t => t.id === task.id ? { ...t, completed: !t.completed } : t));
            }}
            style={{
              background: 'white',
              padding: '18px',
              borderRadius: '16px',
              marginBottom: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
              boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
              border: task.completed ? '2px solid #a855f7' : '2px solid transparent',
              transition: '0.3s all ease',
              opacity: task.completed ? 0.6 : 1,
              transform: task.completed ? 'scale(0.97)' : 'scale(1)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              {/* الأيقونة كتبدل بوحدها */}
              {task.completed ? 
                <CheckCircle size={24} color="#a855f7" /> : 
                <Circle size={24} color="#ccc" />
              }
              <span style={{ 
                fontSize: '16px',
                fontWeight: '500',
                textDecoration: task.completed ? 'line-through' : 'none', 
                color: task.completed ? '#94a3b8' : '#1e293b' 
              }}>
                {task.title}
              </span>
            </div>

            {/* زر المسح */}
            <div 
              onClick={(e) => {
                e.stopPropagation(); // باش ما يتشطبش فاش تبغي تمسحي
                setTasks(tasks.filter(t => t.id !== task.id));
              }}
              style={{ padding: '5px', cursor: 'pointer' }}
            >
              <Trash2 size={18} color="#ef4444" />
            </div>
          </div>
        ))}

        {tasks.length === 0 && (
          <p style={{ textAlign: 'center', color: '#94a3b8', marginTop: '40px' }}>Your list is empty!</p>
        )}
      </div>

      {/* زر إضافة مهمة جديدة */}
      <button 
        onClick={() => {
          const val = prompt("What's your next task?");
          if(val) setTasks([{ id: Date.now(), title: val, completed: false }, ...tasks]);
        }}
        style={{
          position: 'fixed', bottom: '40px', right: '30px',
          width: '60px', height: '60px', borderRadius: '50%',
          background: '#a855f7', color: 'white', border: 'none',
          boxShadow: '0 10px 15px rgba(168, 85, 247, 0.4)',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}
      >
        <Plus size={30} />
      </button>
    </div>
  );
};

export default Tasks;