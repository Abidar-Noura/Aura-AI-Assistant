import React from 'react';
import { User, Bell, Shield, Moon, ChevronRight } from 'lucide-react';

const Settings = () => {
  const settingsOptions = [
    { id: 1, name: 'Profile', icon: <User size={20} />, color: '#a855f7' },
    { id: 2, name: 'Notifications', icon: <Bell size={20} />, color: '#3b82f6' },
    { id: 3, name: 'Privacy & Security', icon: <Shield size={20} />, color: '#10b981' },
    { id: 4, name: 'Dark Mode', icon: <Moon size={20} />, color: '#f59e0b' },
  ];

  return (
    <div className="settings-page" style={{ padding: '20px', animation: 'fadeIn 0.3s' }}>
      <h1 className="aura-gradient-text" style={{ textAlign: 'center', marginBottom: '30px' }}>Settings</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {settingsOptions.map((option) => (
          <div 
            key={option.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px',
              background: 'rgba(255, 255, 255, 0.8)',
              borderRadius: '16px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
              cursor: 'pointer',
              border: '1px solid #f0f0f0'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{ 
                background: `${option.color}15`, 
                padding: '10px', 
                borderRadius: '12px', 
                color: option.color 
              }}>
                {option.icon}
              </div>
              <span style={{ fontWeight: '500', color: '#333' }}>{option.name}</span>
            </div>
            <ChevronRight size={18} color="#ccc" />
          </div>
        ))}
      </div>

      <div style={{ marginTop: '40px', textAlign: 'center' }}>
        <button style={{ 
          background: '#ff444415', 
          color: '#ff4444', 
          border: 'none', 
          padding: '12px 30px', 
          borderRadius: '12px',
          fontWeight: '600',
          cursor: 'pointer'
        }}>
          Log Out
        </button>
        <p style={{ color: '#ccc', fontSize: '12px', marginTop: '20px' }}>Aura AI v1.0.2</p>
      </div>
    </div>
  );
};

export default Settings;