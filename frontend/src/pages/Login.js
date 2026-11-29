import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api';
import { useAuth } from '../AuthContext';

const s = {
  wrap: { 
    minHeight: '100vh', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
    padding: '20px',
    position: 'relative',
    overflow: 'hidden'
  },
  wrapBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.1,
    backgroundImage: 'radial-gradient(circle at 20% 50%, #fff 0%, transparent 50%), radial-gradient(circle at 80% 80%, #fff 0%, transparent 50%)',
    pointerEvents: 'none'
  },
  card: { 
    background: '#fff', 
    padding: '48px 40px', 
    borderRadius: '20px', 
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)', 
    width: '100%', 
    maxWidth: 420,
    position: 'relative',
    zIndex: 1,
    border: '1px solid rgba(255,255,255,0.2)',
    backdropFilter: 'blur(10px)'
  },
  header: { textAlign: 'center', marginBottom: 32 },
  icon: { fontSize: 56, marginBottom: 16, display: 'block', animation: 'bounce 2s infinite' },
  title: { fontSize: 28, fontWeight: 800, color: '#1967d2', marginBottom: 8, letterSpacing: '-0.5px' },
  subtitle: { fontSize: 14, color: '#666', fontWeight: 500 },
  form: { display: 'flex', flexDirection: 'column', gap: 16 },
  group: { display: 'flex', flexDirection: 'column' },
  label: { fontSize: 13, fontWeight: 700, color: '#333', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' },
  input: { 
    padding: '12px 14px', 
    border: '2px solid #e0e0e0', 
    borderRadius: '12px', 
    fontSize: 14, 
    fontFamily: 'inherit', 
    background: '#f8f9fa',
    transition: 'all 0.3s'
  },
  inputFocus: { borderColor: '#667eea', background: '#fff', boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)' },
  btn: { 
    padding: '12px 16px', 
    background: 'linear-gradient(135deg, #1967d2 0%, #1557b0 100%)', 
    color: '#fff', 
    border: 'none', 
    borderRadius: '12px', 
    fontSize: 15, 
    fontWeight: 700, 
    cursor: 'pointer', 
    marginTop: 8,
    transition: 'all 0.3s',
    boxShadow: '0 4px 12px rgba(25, 103, 210, 0.3)'
  },
  btnHover: { transform: 'translateY(-2px)', boxShadow: '0 8px 20px rgba(25, 103, 210, 0.4)' },
  btnDisabled: { opacity: 0.6, cursor: 'not-allowed' },
  err: { 
    color: '#d32f2f', 
    fontSize: 13, 
    marginBottom: 12, 
    textAlign: 'center', 
    background: '#ffebee', 
    padding: '12px 14px', 
    borderRadius: '12px', 
    fontWeight: 600,
    border: '1px solid #ffcdd2',
    animation: 'slideInDown 0.3s ease'
  },
  footer: { textAlign: 'center', marginTop: 24, paddingTop: 24, borderTop: '1px solid #e0e0e0' },
  link: { color: '#1967d2', textDecoration: 'none', fontSize: 13, fontWeight: 700, cursor: 'pointer', transition: 'all 0.3s' },
  linkHover: { color: '#1557b0', textDecoration: 'underline' }
};

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [btnHover, setBtnHover] = useState(false);
  const [linkHover, setLinkHover] = useState(false);
  const [inputFocus, setInputFocus] = useState({});
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await login(form);
      loginUser(res.data);
      navigate(res.data.role === 'ADMIN' ? '/admin/exams' : '/exams');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.wrap}>
      <div style={s.wrapBg} />
      <div style={s.card}>
        <div style={s.header}>
          <div style={s.icon}>📚</div>
          <div style={s.title}>EduAssess Global</div>
          <div style={s.subtitle}>Online Examination Platform</div>
        </div>
        {error && <div style={s.err}>⚠️ {error}</div>}
        <form onSubmit={handleSubmit} style={s.form}>
          <div style={s.group}>
            <label style={s.label}>Username</label>
            <input 
              style={{...s.input, ...(inputFocus.username ? s.inputFocus : {})}}
              value={form.username} 
              onChange={e => setForm({ ...form, username: e.target.value })} 
              onFocus={() => setInputFocus({...inputFocus, username: true})}
              onBlur={() => setInputFocus({...inputFocus, username: false})}
              placeholder="Enter your username"
              required 
            />
          </div>
          <div style={s.group}>
            <label style={s.label}>Password</label>
            <input 
              style={{...s.input, ...(inputFocus.password ? s.inputFocus : {})}}
              type="password" 
              value={form.password} 
              onChange={e => setForm({ ...form, password: e.target.value })} 
              onFocus={() => setInputFocus({...inputFocus, password: true})}
              onBlur={() => setInputFocus({...inputFocus, password: false})}
              placeholder="Enter your password"
              required 
            />
          </div>
          <button 
            style={{...s.btn, ...(btnHover ? s.btnHover : {}), ...(loading ? s.btnDisabled : {})}}
            type="submit" 
            disabled={loading}
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
          >
            {loading ? '⏳ Logging in...' : '🔓 Login'}
          </button>
        </form>
        <div style={s.footer}>
          <span style={{ color: '#666', fontSize: 13 }}>Don't have an account? </span>
          <Link 
            to="/register" 
            style={{...s.link, ...(linkHover ? s.linkHover : {})}}
            onMouseEnter={() => setLinkHover(true)}
            onMouseLeave={() => setLinkHover(false)}
          >
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
}
