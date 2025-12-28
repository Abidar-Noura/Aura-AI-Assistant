import React from 'react';
import { User, Bell, Shield } from 'lucide-react';

const Settings = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ color: '#a855f7', textAlign: 'center' }}>Settings</h1>
      <div style={{ background: '#fff', borderRadius: '15px', padding: '10px' }}>
        <div style={{ padding: '15px', borderBottom: '1px solid #eee', display: 'flex', gap: '10px' }}><User color="#a855f7"/> Profile</div>
        <div style={{ padding: '15px', borderBottom: '1px solid #eee', display: 'flex', gap: '10px' }}><Bell color="#a855f7"/> Notifications</div>
        <div style={{ padding: '15px', display: 'flex', gap: '10px' }}><Shield color="#a855f7"/> Privacy</div>
      </div>
    </div>
  );
};
export default Settings;