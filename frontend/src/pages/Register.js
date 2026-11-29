import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/api';

const s = {
  wrap: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '20px' },
  card: { background: '#fff', padding: '48px 40px', borderRadius: '16px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)', width: '100%', maxWidth: 420 },
  header: { textAlign: 'center', marginBottom: 32 },
  icon: { fontSize: 48, marginBottom: 12 },
  title: { fontSize: 28, fontWeight: 800, color: '#1967d2', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#666', fontWeight: 500 },
  form: { display: 'flex', flexDirection: 'column', gap: 16 },
  group: { display: 'flex', flexDirection: 'column' },
  label: { fontSize: 13, fontWeight: 600, color: '#333', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' },
  input: { padding: '12px 14px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: 14, fontFamily: 'inherit', background: '#f8f9fa' },
  select: { padding: '12px 14px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: 14, fontFamily: 'inherit', background: '#f8f9fa' },
  btn: { padding: '12px 16px', background: 'linear-gradient(135deg, #1967d2 0%, #1557b0 100%)', color: '#fff', border: 'none', borderRadius: '8px', fontSize: 15, fontWeight: 700, cursor: 'pointer', marginTop: 8 },
  err: { color: '#d32f2f', fontSize: 13, marginBottom: 12, textAlign: 'center', background: '#ffebee', padding: '10px 12px', borderRadius: '6px', fontWeight: 500 },
  footer: { textAlign: 'center', marginTop: 24, paddingTop: 24, borderTop: '1px solid #e0e0e0' },
  link: { color: '#1967d2', textDecoration: 'none', fontSize: 13, fontWeight: 600, cursor: 'pointer' }
};

export default function Register() {
  const [form, setForm] = useState({ username: '', password: '', role: 'STUDENT' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.wrap}>
      <div style={s.card}>
        <div style={s.header}>
          <div style={s.icon}>✍️</div>
          <div style={s.title}>Create Account</div>
          <div style={s.subtitle}>Join EduAssess Global</div>
        </div>
        {error && <div style={s.err}>⚠️ {error}</div>}
        <form onSubmit={handleSubmit} style={s.form}>
          <div style={s.group}>
            <label style={s.label}>Username</label>
            <input 
              style={s.input} 
              value={form.username} 
              onChange={e => setForm({ ...form, username: e.target.value })} 
              placeholder="Choose a username"
              required 
            />
          </div>
          <div style={s.group}>
            <label style={s.label}>Password</label>
            <input 
              style={s.input} 
              type="password" 
              value={form.password} 
              onChange={e => setForm({ ...form, password: e.target.value })} 
              placeholder="Create a strong password"
              required 
            />
          </div>
          <div style={s.group}>
            <label style={s.label}>Role</label>
            <select 
              style={s.select} 
              value={form.role} 
              onChange={e => setForm({ ...form, role: e.target.value })}
            >
              <option value="STUDENT">Student</option>
              <option value="ADMIN">Administrator</option>
            </select>
          </div>
          <button style={s.btn} type="submit" disabled={loading}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>
        <div style={s.footer}>
          <span style={{ color: '#666', fontSize: 13 }}>Already have an account? </span>
          <Link to="/login" style={s.link}>Login here</Link>
        </div>
      </div>
    </div>
  );
}
