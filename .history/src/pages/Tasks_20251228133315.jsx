import React, { useState } from 'react';
import { Plus, CheckCircle, Circle, Trash2 } from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design system review", completed: false },
    { id: 2, title: "AI Voice Integration", completed: true }
  ]);

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ color: '#a855f7', textAlign: 'center' }}>My Tasks</h1>
      {tasks.map(task => (
        <div key={task.id} 
             onClick={() => setTasks(tasks.map(t => t.id === task.id ? {...t, completed: !t.completed} : t))}
             style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '15px', background: '#f9f9f9', borderRadius: '12px', marginBottom: '10px', cursor: 'pointer', border: task.completed ? '1px solid #a855f7' : '1px solid transparent' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {task.completed ? <CheckCircle color="#a855f7" /> : <Circle color="#ccc" />}
            <span style={{ textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? '#aaa' : '#333' }}>{task.title}</span>
          </div>
          <Trash2 size={18} color="red" onClick={(e) => { e.stopPropagation(); setTasks(tasks.filter(t => t.id !== task.id)); }} />
        </div>
      ))}
    </div>
  );
};
export default Tasks;
