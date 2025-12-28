import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mic, List, Settings } from 'lucide-react';

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: <Mic size={24} />, label: 'Voice', path: '/' },
    { icon: <List size={24} />, label: 'Tasks', path: '/tasks' },
    { icon: <Settings size={24} />, label: 'Settings', path: '/settings' },
  ];

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => (
        <button
          key={item.path}
          className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          onClick={() => navigate(item.path)}
        >
          {item.icon}
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default Navigation;