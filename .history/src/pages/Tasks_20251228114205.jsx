export default function Tasks() { return <div>صفحة المهام</div>; }import React, { useState } from 'react';
import { Plus, CheckCircle, Circle } from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design system review", desc: "Review component library", priority: "high", completed: false },
    { id: 2, title: "Client presentation", desc: "Quarterly report", priority: "high", completed: false },
  ]);

  return (
    <div className="tasks-container">
      <h1>My Tasks</h1>
      <p className="stats">4 active · 1 completed</p>
      <div className="task-list">
        {tasks.map(task => (
          <div key={task.id} className="task-card">
            <Circle className="check-icon" />
            <div className="task-content">
              <h3>{task.title}</h3>
              <p>{task.desc}</p>
              <span className={`badge ${task.priority}`}>{task.priority}</span>
            </div>
          </div>
        ))}
      </div>
      <button className="add-btn"><Plus /> Add Task</button>
    </div>
  );
};

export default Tasks;