import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { logout } from '../services/api';
import { useNotifications } from '../services/notificationService';

const s = {
  nav: { 
    background: 'linear-gradient(90deg, #1967d2 0%, #1557b0 100%)', 
    padding: '0 32px', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    height: 64, 
    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(255,255,255,0.1)'
  },
  brand: { 
    color: '#fff', 
    fontWeight: 800, 
    fontSize: 22, 
    textDecoration: 'none', 
    display: 'flex', 
    alignItems: 'center', 
    gap: 8,
    transition: 'all 0.3s',
    letterSpacing: '-0.5px'
  },
  brandHover: {
    transform: 'scale(1.05)',
    textShadow: '0 0 20px rgba(255,255,255,0.3)'
  },
  icon: { fontSize: 28 },
  links: { 
    display: 'flex', 
    gap: 32, 
    alignItems: 'center',
    flexWrap: 'wrap'
  },
  link: { 
    color: '#e3f2fd', 
    textDecoration: 'none', 
    fontSize: 14, 
    fontWeight: 500, 
    transition: 'all 0.3s', 
    cursor: 'pointer', 
    position: 'relative',
    padding: '6px 0',
    borderBottom: '2px solid transparent'
  },
  linkHover: { 
    color: '#fff',
    borderBottomColor: '#fff'
  },
  notificationBadge: { 
    position: 'absolute', 
    top: '-8px', 
    right: '-12px', 
    background: 'linear-gradient(135deg, #ff6b6b 0%, #ff5252 100%)', 
    color: '#fff', 
    borderRadius: '50%', 
    width: '22px', 
    height: '22px', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    fontSize: '11px', 
    fontWeight: 700,
    boxShadow: '0 2px 8px rgba(255, 107, 107, 0.4)',
    animation: 'pulse 2s infinite'
  },
  btn: { 
    background: 'linear-gradient(135deg, #ff6b6b 0%, #ff5252 100%)', 
    color: '#fff', 
    border: 'none', 
    padding: '8px 18px', 
    borderRadius: '8px', 
    cursor: 'pointer', 
    fontSize: 14, 
    fontWeight: 600, 
    transition: 'all 0.3s',
    boxShadow: '0 4px 12px rgba(255, 107, 107, 0.3)'
  },
  btnHover: { 
    background: 'linear-gradient(135deg, #ff5252 0%, #ff3838 100%)',
    transform: 'translateY(-2px)', 
    boxShadow: '0 8px 20px rgba(255, 107, 107, 0.4)'
  },
  user: { 
    color: '#e3f2fd', 
    fontSize: 13, 
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  }
};

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [brandHover, setBrandHover] = useState(false);
  const [hoverLogout, setHoverLogout] = useState(false);
  const { unreadCount } = useNotifications();

  const handleLogout = async () => {
    const rt = localStorage.getItem('refreshToken');
    if (rt) await logout(rt).catch(() => {});
    logoutUser();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav style={s.nav}>
      <Link 
        to="/" 
        style={{...s.brand, ...(brandHover ? s.brandHover : {})}}
        onMouseEnter={() => setBrandHover(true)}
        onMouseLeave={() => setBrandHover(false)}
      >
        <span style={s.icon}>📚</span>
        EduAssess Global
      </Link>
      <div style={s.links}>
        {user.role === 'STUDENT' && <>
          <Link to="/exams" style={s.link} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#e3f2fd'}>📝 Exams</Link>
          <Link to="/dashboard" style={s.link} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#e3f2fd'}>📊 Dashboard</Link>
          <Link to="/coding" style={s.link} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#e3f2fd'}>💻 Coding</Link>
        </>}
        {user.role === 'ADMIN' && <>
          <Link to="/admin/exams" style={s.link} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#e3f2fd'}>📋 Manage Exams</Link>
          <Link to="/admin/question-bank" style={s.link} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#e3f2fd'}>🏦 Question Bank</Link>
          <Link to="/admin/submissions" style={s.link} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#e3f2fd'}>✅ Submissions</Link>
          <Link to="/admin/analytics" style={s.link} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#e3f2fd'}>📈 Analytics</Link>
          <Link to="/admin/audit" style={s.link} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#e3f2fd'}>🔒 Security Audit</Link>
        </>}
        <Link to="/notifications" style={{...s.link, position: 'relative'}} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#e3f2fd'}>
          🔔 Notifications
          {unreadCount > 0 && <span style={s.notificationBadge}>{unreadCount}</span>}
        </Link>
        <span style={s.user}>👤 {user.username}</span>
        <button 
          style={{...s.btn, ...(hoverLogout ? s.btnHover : {})}} 
          onClick={handleLogout}
          onMouseEnter={() => setHoverLogout(true)}
          onMouseLeave={() => setHoverLogout(false)}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
