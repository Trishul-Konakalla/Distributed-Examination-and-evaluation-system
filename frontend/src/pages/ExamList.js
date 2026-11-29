import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getExams, startSession } from '../services/api';
import { useAuth } from '../AuthContext';
import { ToastContainer, useToast } from '../components/Toast';

const s = {
  wrap: { padding: '0', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: 'calc(100vh - 64px)' },
  header: { padding: '40px 32px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff', textAlign: 'center' },
  headerTitle: { fontSize: 36, fontWeight: 800, marginBottom: 8 },
  headerSubtitle: { fontSize: 16, color: '#e3f2fd', fontWeight: 500 },
  container: { padding: '40px 32px', maxWidth: '1400px', margin: '0 auto' },
  toolbar: { display: 'flex', gap: 12, marginBottom: 32, flexWrap: 'wrap', alignItems: 'center' },
  searchBox: { flex: 1, minWidth: '200px', padding: '10px 16px', background: '#fff', border: '2px solid transparent', borderRadius: '8px', fontSize: 14, fontFamily: 'inherit', transition: 'all 0.3s' },
  filterBar: { display: 'flex', gap: 12, marginBottom: 32, flexWrap: 'wrap' },
  filterBtn: { padding: '10px 20px', border: '2px solid #fff', background: 'transparent', color: '#fff', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, transition: 'all 0.3s' },
  filterBtnActive: { background: '#fff', color: '#667eea' },
  btn: { padding: '10px 16px', background: '#fff', color: '#667eea', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, transition: 'all 0.3s', fontSize: 14 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 },
  card: { background: '#fff', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.1)', transition: 'all 0.3s', cursor: 'pointer' },
  cardHover: { transform: 'translateY(-8px)', boxShadow: '0 16px 48px rgba(0,0,0,0.2)' },
  cardImage: { height: '200px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 },
  cardContent: { padding: '24px' },
  cardTitle: { fontSize: 20, fontWeight: 800, color: '#1967d2', marginBottom: 12 },
  cardMeta: { display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 },
  metaItem: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#666' },
  metaLabel: { fontWeight: 600, color: '#333' },
  badge: { display: 'inline-block', padding: '4px 12px', borderRadius: '20px', fontSize: 12, fontWeight: 600, marginBottom: 12 },
  badgeActive: { background: '#e8f5e9', color: '#2e7d32' },
  badgeUpcoming: { background: '#fff3e0', color: '#f57c00' },
  cardBtn: { width: '100%', padding: '12px 16px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: 15, fontWeight: 700, transition: 'all 0.3s' },
  cardBtnHover: { transform: 'translateY(-2px)', boxShadow: '0 8px 16px rgba(102, 126, 234, 0.4)' },
  empty: { textAlign: 'center', padding: '60px 20px', color: '#fff' },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyText: { fontSize: 18, fontWeight: 600 },
  stats: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 32 },
  statCard: { background: 'rgba(255,255,255,0.1)', padding: '20px', borderRadius: '12px', color: '#fff', textAlign: 'center', backdropFilter: 'blur(10px)' },
  statValue: { fontSize: 32, fontWeight: 800, marginBottom: 4 },
  statLabel: { fontSize: 14, fontWeight: 500, color: '#e3f2fd' },
  err: { color: '#d32f2f', fontSize: 12, marginTop: 8, background: '#ffebee', padding: '8px 10px', borderRadius: '4px' }
};

export default function ExamList() {
  const [exams, setExams] = useState([]);
  const [filteredExams, setFilteredExams] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [hoveredCard, setHoveredCard] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toasts, addToast, removeToast } = useToast();

  useEffect(() => {
    loadExams();
  }, []);

  useEffect(() => {
    filterExams();
  }, [exams, filter, search]);

  useEffect(() => {
    const interval = setInterval(() => {
      setFilteredExams(prev => [...prev]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const getExamStatus = (exam) => {
    if (!exam.startTime || !exam.endTime) return 'upcoming';
    const now = new Date();
    const startTime = typeof exam.startTime === 'string' ? new Date(exam.startTime) : exam.startTime;
    const endTime = typeof exam.endTime === 'string' ? new Date(exam.endTime) : exam.endTime;
    if (!startTime || !endTime || isNaN(startTime.getTime()) || isNaN(endTime.getTime())) {
      return 'upcoming';
    }
    if (now < startTime) return 'upcoming';
    if (now >= startTime && now < endTime) return 'active';
    return 'completed';
  };

  const loadExams = async (isManualRefresh = false) => {
    try {
      setLoading(true);
      const res = await getExams();
      setExams(res.data || []);
      if (isManualRefresh) {
        addToast('Exams loaded successfully', 'success', { duration: 2000 });
      }
    } catch (err) {
      console.error('Error loading exams:', err);
      setExams([]);
      addToast('Failed to load exams', 'error', { duration: 3000 });
    } finally {
      setLoading(false);
    }
  };

  const filterExams = () => {
    let result = exams;
    if (filter !== 'all') {
      result = result.filter(e => getExamStatus(e) === filter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(e => e.title.toLowerCase().includes(q) || e.subject.toLowerCase().includes(q));
    }
    setFilteredExams(result);
  };

  const handleStart = async (examId) => {
    try {
      const res = await startSession(examId);
      addToast('Session started successfully', 'success', { duration: 2000 });
      navigate(`/exam/${examId}/session/${res.data.id}`);
    } catch (err) {
      setErrors(prev => ({ ...prev, [examId]: 'Could not start session. Please try again.' }));
      addToast('Failed to start session', 'error', { duration: 3000 });
    }
  };

  const stats = {
    total: exams.length,
    active: exams.filter(e => getExamStatus(e) === 'active').length,
    upcoming: exams.filter(e => getExamStatus(e) === 'upcoming').length
  };

  return (
    <div style={s.wrap}>
      <div style={s.header}>
        <div style={s.headerTitle}>📝 Available Exams</div>
        <div style={s.headerSubtitle}>Choose an exam to test your knowledge</div>
      </div>

      <div style={s.container}>
        <div style={s.stats}>
          <div style={s.statCard}>
            <div style={s.statValue}>{stats.total}</div>
            <div style={s.statLabel}>Total Exams</div>
          </div>
          <div style={s.statCard}>
            <div style={s.statValue}>{stats.active}</div>
            <div style={s.statLabel}>Active Now</div>
          </div>
          <div style={s.statCard}>
            <div style={s.statValue}>{stats.upcoming}</div>
            <div style={s.statLabel}>Coming Soon</div>
          </div>
        </div>

        <div style={s.toolbar}>
          <input style={s.searchBox} type="text" placeholder="🔍 Search exams..." value={search} onChange={e => setSearch(e.target.value)} />
          <button style={s.btn} onClick={() => loadExams(true)}>🔄 Refresh</button>
        </div>

        <div style={s.filterBar}>
          <button style={{...s.filterBtn, ...(filter === 'all' ? s.filterBtnActive : {})}} onClick={() => setFilter('all')}>All Exams</button>
          <button style={{...s.filterBtn, ...(filter === 'active' ? s.filterBtnActive : {})}} onClick={() => setFilter('active')}>Active</button>
          <button style={{...s.filterBtn, ...(filter === 'upcoming' ? s.filterBtnActive : {})}} onClick={() => setFilter('upcoming')}>Upcoming</button>
        </div>

        {loading ? (
          <div style={s.empty}><div style={{fontSize: 48, marginBottom: 12}}>⏳</div><div>Loading exams...</div></div>
        ) : filteredExams.length > 0 ? (
          <div style={s.grid}>
            {filteredExams.map(exam => (
              <div key={exam.id} style={{...s.card, ...(hoveredCard === exam.id ? s.cardHover : {})}} onMouseEnter={() => setHoveredCard(exam.id)} onMouseLeave={() => setHoveredCard(null)}>
                <div style={s.cardImage}>📚</div>
                <div style={s.cardContent}>
                  <div style={{...s.badge, ...(getExamStatus(exam) === 'upcoming' ? s.badgeUpcoming : s.badgeActive)}}>
                    {getExamStatus(exam) === 'upcoming' ? '🔜 Upcoming' : '✅ Active'}
                  </div>
                  <div style={s.cardTitle}>{exam.title}</div>
                  <div style={s.cardMeta}>
                    <div style={s.metaItem}><span>📖</span><span><span style={s.metaLabel}>Subject:</span> {exam.subject}</span></div>
                    <div style={s.metaItem}><span>⏱️</span><span><span style={s.metaLabel}>Duration:</span> {exam.durationMinutes} min</span></div>
                    <div style={s.metaItem}><span>⭐</span><span><span style={s.metaLabel}>Marks:</span> {exam.totalMarks}</span></div>
                  </div>
                  <button style={{...s.cardBtn, ...(hoveredCard === exam.id ? s.cardBtnHover : {})}} onClick={() => handleStart(exam.id)} disabled={getExamStatus(exam) === 'upcoming'}>
                    {getExamStatus(exam) === 'upcoming' ? 'Coming Soon' : 'Start Exam →'}
                  </button>
                  {errors[exam.id] && <div style={s.err}>{errors[exam.id]}</div>}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={s.empty}><div style={{fontSize: 64, marginBottom: 16}}>📭</div><div>{search ? 'No exams match your search' : 'No exams available'}</div></div>
        )}
      </div>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
