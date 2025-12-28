import React, { useState } from 'react';
import { Plus, CheckCircle, Circle, Trash2 } from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Test Task 1", completed: false },
    { id: 2, title: "Test Task 2", completed: true }
  ]);

  const handleTaskClick = (task) => {
    // هاد السطر غيأكد لينا واش الكليك خدام
    console.log("Clicked task:", task.id); 
    
    setTasks(prev => prev.map(t => 
      t.id === task.id ? { ...t, completed: !t.completed } : t
    ));
  };

  return (
    <div style={{ padding: '20px', background: '#fff', minHeight: '100vh' }}>
      <h1>My Tasks</h1>
      {tasks.map(task => (
        <div 
          key={task.id} 
          onClick={() => handleTaskClick(task)}
          style={{
            padding: '20px',
            margin: '10px 0',
            border: '2px solid' + (task.completed ? '#a855f7' : '#eee'),
            borderRadius: '10px',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'space-between',
            background: task.completed ? '#f3e8ff' : '#fff'
          }}
        >
          <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
            {task.title} {task.completed ? "(DONE)" : ""}
          </span>
          <Trash2 color="red" size={20} />
        </div>
      ))}
    </div>
  );
};

export default Tasks;