{activeTab === 'settings' && (
  <div className="settings-container" style={{ width: '100%', padding: '10px', animation: 'fadeIn 0.5s' }}>
    <h2 style={{ color: themeColor, fontSize: '24px', fontWeight: '800', marginBottom: '20px' }}>Settings</h2>

    {/* قسم الحساب - Account */}
    <div style={sectionLabel}>Account & Profile</div>
    <div style={cardStyle}>
      <div style={rowStyle}>
        <div style={rowLabel}><User size={18} color={themeColor} /> My Profile</div>
        <ChevronRight size={16} color="#ccc" />
      </div>
      <div style={divider}></div>
      <div style={rowStyle}>
        <div style={rowLabel}><Lock size={18} color={themeColor} /> Security & Password</div>
        <ChevronRight size={16} color="#ccc" />
      </div>
    </div>

    {/* قسم المظهر - Appearance */}
    <div style={sectionLabel}>Appearance</div>
    <div style={cardStyle}>
      <p style={subLabel}><Palette size={16} /> Accent Color</p>
      <div style={{ display: 'flex', gap: '12px', margin: '10px 0 20px 0' }}>
        {['#a855f7', '#ec4899', '#3b82f6', '#10b981', '#f59e0b'].map(c => (
          <div key={c} onClick={() => setThemeColor(c)} style={{
            width: '32px', height: '32px', borderRadius: '50%', background: c, 
            cursor: 'pointer', border: themeColor === c ? '3px solid white' : 'none',
            boxShadow: themeColor === c ? `0 0 10px ${c}` : '0 2px 5px rgba(0,0,0,0.1)',
            transition: '0.3s'
          }} />
        ))}
      </div>
      
      <div style={divider}></div>
      
      <p style={subLabel}><Type size={16} /> Typography</p>
      <select value={font} onChange={(e) => setFont(e.target.value)} style={inputStyle}>
        <option value="sans-serif">Modern Sans</option>
        <option value="'Courier New', monospace">Technical Mono</option>
        <option value="'Georgia', serif">Elegant Serif</option>
      </select>
    </div>

    {/* قسم الخصوصية - Privacy */}
    <div style={sectionLabel}>Privacy & System</div>
    <div style={cardStyle}>
       <div style={rowStyle}>
          <div style={rowLabel}>Voice Responses</div>
          <div style={{ width: '40px', height: '20px', background: themeColor, borderRadius: '15px', position: 'relative' }}>
             <div style={{ width: '16px', height: '16px', background: 'white', borderRadius: '50%', position: 'absolute', right: '2px', top: '2px' }}></div>
          </div>
       </div>
    </div>
  </div>
)}
