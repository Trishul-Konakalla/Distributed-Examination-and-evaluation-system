import React, { useEffect, useState } from 'react';
import { getStudentDashboard } from '../services/api';
import { useAuth } from '../AuthContext';
import { ToastContainer, useToast } from '../components/Toast';

const s = {
  wrap: { padding: '0', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: 'calc(100vh - 64px)', position: 'relative' },
  header: { padding: '40px 32px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' },
  headerContent: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1400px', margin: '0 auto' },
  headerLeft: { flex: 1 },
  headerTitle: { fontSize: 36, fontWeight: 800, marginBottom: 8, letterSpacing: '-0.5px' },
  headerSubtitle: { fontSize: 15, color: 'rgba(255,255,255,0.9)', fontWeight: 500 },
  btn: { padding: '10px 20px', background: 'rgba(255,255,255,0.2)', color: '#fff', border: '2px solid rgba(255,255,255,0.3)', borderRadius: '8px', cursor: 'pointer', fontSize: 14, fontWeight: 700, transition: 'all 0.3s', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', gap: '8px' },
  btnHover: { background: 'rgba(255,255,255,0.3)', borderColor: 'rgba(255,255,255,0.5)', transform: 'translateY(-2px)' },
  container: { padding: '40px 32px', maxWidth: '1400px', margin: '0 auto' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20, marginBottom: 40 },
  statCard: { background: '#fff', borderRadius: '16px', padding: '28px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)', transition: 'all 0.3s', border: '1px solid rgba(0,0,0,0.05)', position: 'relative', overflow: 'hidden' },
  statCardHover: { transform: 'translateY(-8px)', boxShadow: '0 16px 48px rgba(0,0,0,0.15)' },
  statIcon: { fontSize: 32, marginBottom: 12, display: 'block' },
  statValue: { fontSize: 36, fontWeight: 800, marginBottom: 4, letterSpacing: '-1px' },
  statLabel: { fontSize: 13, color: '#999', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' },
  section: { background: '#fff', borderRadius: '16px', padding: '32px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)', marginBottom: 32, border: '1px solid rgba(0,0,0,0.05)' },
  sectionTitle: { fontSize: 22, fontWeight: 800, color: '#1967d2', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '14px' },
  th: { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff', padding: '16px', textAlign: 'left', fontSize: 13, fontWeight: 700, cursor: 'pointer', userSelect: 'none', transition: 'all 0.2s' },
  thHover: { background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)' },
  td: { padding: '16px', borderBottom: '1px solid #f0f0f0', fontSize: 14 },
  tdFirst: { fontWeight: 600, color: '#1967d2' },
  passed: { color: '#2e7d32', fontWeight: 700, background: '#e8f5e9', padding: '6px 12px', borderRadius: '6px', display: 'inline-block' },
  failed: { color: '#d32f2f', fontWeight: 700, background: '#ffebee', padding: '6px 12px', borderRadius: '6px', display: 'inline-block' },
  empty: { textAlign: 'center', padding: '60px 20px', color: '#999' },
  emptyIcon: { fontSize: 64, marginBottom: 16, display: 'block' },
  emptyText: { fontSize: 18, fontWeight: 600, marginBottom: 8 },
  emptySubtext: { fontSize: 14, color: '#999' },
  loading: { textAlign: 'center', padding: '60px 20px', color: '#999' },
  loadingIcon: { fontSize: 48, marginBottom: 16, display: 'block', animation: 'rotate 1s linear infinite' }
};

export default function StudentDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hoveredStat, setHoveredStat] = useState(null);
  const [sortBy, setSortBy] = useState('examId');
  const [sortAsc, setSortAsc] = useState(false);
  const [hoveredTh, setHoveredTh] = useState(null);
  const { toasts, addToast, removeToast } = useToast();
  const [btnHover, setBtnHover] = useState(false);

  useEffect(() => {
    loadDashboard();
  }, [user.username]);

  const loadDashboard = async (isManualRefresh = false) => {
    try {
      setLoading(true);
      const res = await getStudentDashboard(user.username);
      setData(res.data);
      if (isManualRefresh) {
        addToast('Dashboard refreshed', 'success', { duration: 2000 });
      }
    } catch (err) {
      console.error('Error loading dashboard:', err);
      setData(null);
      addToast('Failed to load dashboard', 'error', { duration: 3000 });
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortBy(field);
      setSortAsc(false);
    }
  };

  const getSortedResults = () => {
    if (!data?.recentResults) return [];
    const sorted = [...data.recentResults];
    sorted.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      if (sortBy === 'percentage') {
        aVal = (a.scoreObtained / a.totalMarks) * 100;
        bVal = (b.scoreObtained / b.totalMarks) * 100;
      }
      return sortAsc ? aVal - bVal : bVal - aVal;
    });
    return sorted;
  };

  if (loading) return (
    <div style={s.wrap}>
      <div style={s.header}>
        <div style={s.headerContent}>
          <div style={s.headerLeft}>
            <div style={s.headerTitle}>📊 My Dashboard</div>
          </div>
        </div>
      </div>
      <div style={s.container}>
        <div style={s.loading}>
          <div style={s.loadingIcon}>⏳</div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );

  if (!data) return (
    <div style={s.wrap}>
      <div style={s.header}>
        <div style={s.headerContent}>
          <div style={s.headerLeft}>
            <div style={s.headerTitle}>📊 My Dashboard</div>
          </div>
          <button style={{...s.btn, ...(btnHover ? s.btnHover : {})}} onClick={() => loadDashboard(true)} onMouseEnter={() => setBtnHover(true)} onMouseLeave={() => setBtnHover(false)}>
            🔄 Refresh
          </button>
        </div>
      </div>
      <div style={s.container}>
        <div style={s.section}>
          <div style={s.empty}>
            <div style={s.emptyIcon}>📭</div>
            <div style={s.emptyText}>No exam data available yet</div>
            <div style={s.emptySubtext}>Start taking exams to see your performance!</div>
          </div>
        </div>
      </div>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );

  const stats = [
    { label: 'Exams Taken', value: data.totalExamsTaken || 0, icon: '📝', color: '#667eea' },
    { label: 'Passed', value: data.totalPassed || 0, icon: '✅', color: '#2e7d32' },
    { label: 'Failed', value: data.totalFailed || 0, icon: '❌', color: '#d32f2f' },
    { label: 'Avg Score', value: `${data.averageScore || 0}%`, icon: '⭐', color: '#f57c00' }
  ];

  return (
    <div style={s.wrap}>
      <div style={s.header}>
        <div style={s.headerContent}>
          <div style={s.headerLeft}>
            <div style={s.headerTitle}>📊 My Dashboard</div>
            <div style={s.headerSubtitle}>Welcome back, {user.username}! Here's your performance overview.</div>
          </div>
          <button style={{...s.btn, ...(btnHover ? s.btnHover : {})}} onClick={() => loadDashboard(true)} onMouseEnter={() => setBtnHover(true)} onMouseLeave={() => setBtnHover(false)}>
            🔄 Refresh
          </button>
        </div>
      </div>

      <div style={s.container}>
        <div style={s.statsGrid}>
          {stats.map((stat, idx) => (
            <div key={idx} style={{...s.statCard, ...(hoveredStat === idx ? s.statCardHover : {})}} onMouseEnter={() => setHoveredStat(idx)} onMouseLeave={() => setHoveredStat(null)}>
              <div style={s.statIcon}>{stat.icon}</div>
              <div style={{...s.statValue, color: stat.color}}>{stat.value}</div>
              <div style={s.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>

        {data.recentResults && data.recentResults.length > 0 && (
          <div style={s.section}>
            <div style={s.sectionTitle}>
              <span>📋</span>
              Recent Results
            </div>
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={{...s.th, ...(hoveredTh === 'examId' ? s.thHover : {})}} onClick={() => handleSort('examId')} onMouseEnter={() => setHoveredTh('examId')} onMouseLeave={() => setHoveredTh(null)}>
                    Exam ID {sortBy === 'examId' && (sortAsc ? '↑' : '↓')}
                  </th>
                  <th style={{...s.th, ...(hoveredTh === 'scoreObtained' ? s.thHover : {})}} onClick={() => handleSort('scoreObtained')} onMouseEnter={() => setHoveredTh('scoreObtained')} onMouseLeave={() => setHoveredTh(null)}>
                    Score {sortBy === 'scoreObtained' && (sortAsc ? '↑' : '↓')}
                  </th>
                  <th style={{...s.th, ...(hoveredTh === 'totalMarks' ? s.thHover : {})}} onClick={() => handleSort('totalMarks')} onMouseEnter={() => setHoveredTh('totalMarks')} onMouseLeave={() => setHoveredTh(null)}>
                    Total {sortBy === 'totalMarks' && (sortAsc ? '↑' : '↓')}
                  </th>
                  <th style={{...s.th, ...(hoveredTh === 'percentage' ? s.thHover : {})}} onClick={() => handleSort('percentage')} onMouseEnter={() => setHoveredTh('percentage')} onMouseLeave={() => setHoveredTh(null)}>
                    Percentage {sortBy === 'percentage' && (sortAsc ? '↑' : '↓')}
                  </th>
                  <th style={s.th}>Status</th>
                  <th style={s.th}>Feedback</th>
                </tr>
              </thead>
              <tbody>
                {getSortedResults().map(r => {
                  const percentage = Math.round((r.scoreObtained / r.totalMarks) * 100);
                  return (
                    <tr key={r.id}>
                      <td style={{...s.td, ...s.tdFirst}}>Exam #{r.examId}</td>
                      <td style={s.td}><strong>{r.scoreObtained}</strong></td>
                      <td style={s.td}>{r.totalMarks}</td>
                      <td style={s.td}><strong>{percentage}%</strong></td>
                      <td style={s.td}>
                        <span style={r.status === 'PASSED' ? s.passed : s.failed}>
                          {r.status === 'PASSED' ? '✓ PASSED' : '✗ FAILED'}
                        </span>
                      </td>
                      <td style={s.td}>{r.feedback || '—'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {(!data.recentResults || data.recentResults.length === 0) && (
          <div style={s.section}>
            <div style={s.empty}>
              <div style={s.emptyIcon}>📭</div>
              <div style={s.emptyText}>No exam results yet</div>
              <div style={s.emptySubtext}>Start taking exams to see your performance!</div>
            </div>
          </div>
        )}
      </div>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
