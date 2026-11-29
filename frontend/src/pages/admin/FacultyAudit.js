import React, { useEffect, useState } from 'react';
import { useAuth } from '../../AuthContext';
import { getViolations, getFlaggedStudents, getAuditLogs } from '../../services/api';
import { ToastContainer, useToast } from '../../components/Toast';

const s = {
  wrap: { padding: '0', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: 'calc(100vh - 64px)' },
  header: { padding: '40px 32px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff' },
  headerContent: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 32, fontWeight: 800, marginBottom: 8 },
  headerSubtitle: { fontSize: 14, color: '#e3f2fd' },
  container: { padding: '40px 32px', maxWidth: '1400px', margin: '0 auto' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20, marginBottom: 40 },
  statCard: { background: '#fff', borderRadius: '16px', padding: '28px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)', transition: 'all 0.3s' },
  statCardHover: { transform: 'translateY(-8px)', boxShadow: '0 16px 48px rgba(0,0,0,0.2)' },
  statIcon: { fontSize: 32, marginBottom: 12 },
  statValue: { fontSize: 36, fontWeight: 800, marginBottom: 4 },
  statLabel: { fontSize: 13, color: '#999', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' },
  section: { background: '#fff', borderRadius: '16px', padding: '32px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)', marginBottom: 32 },
  sectionTitle: { fontSize: 22, fontWeight: 800, color: '#1967d2', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff', padding: '16px', textAlign: 'left', fontSize: 13, fontWeight: 700, cursor: 'pointer', userSelect: 'none' },
  td: { padding: '16px', borderBottom: '1px solid #f0f0f0', fontSize: 14 },
  critical: { color: '#d32f2f', fontWeight: 700, background: '#ffebee', padding: '6px 12px', borderRadius: '6px', display: 'inline-block' },
  high: { color: '#f57c00', fontWeight: 700, background: '#fff3e0', padding: '6px 12px', borderRadius: '6px', display: 'inline-block' },
  medium: { color: '#1967d2', fontWeight: 700, background: '#e3f2fd', padding: '6px 12px', borderRadius: '6px', display: 'inline-block' },
  low: { color: '#2e7d32', fontWeight: 700, background: '#e8f5e9', padding: '6px 12px', borderRadius: '6px', display: 'inline-block' },
  empty: { textAlign: 'center', padding: '40px', color: '#999' },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  loading: { textAlign: 'center', padding: '40px', color: '#999' },
  btn: { padding: '8px 16px', background: '#fff', color: '#667eea', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: 14, fontWeight: 700, transition: 'all 0.3s' }
};

export default function FacultyAudit() {
  const { user } = useAuth();
  const [hoveredStat, setHoveredStat] = useState(null);
  const [violations, setViolations] = useState([]);
  const [flaggedStudents, setFlaggedStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortVBy, setSortVBy] = useState('timestamp');
  const [sortVAsc, setSortVAsc] = useState(false);
  const [sortFBy, setSortFBy] = useState('violations');
  const [sortFAsc, setSortFAsc] = useState(false);
  const { toasts, addToast, removeToast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [vRes, fRes] = await Promise.all([
        getViolations().catch(() => ({ data: [] })),
        getFlaggedStudents().catch(() => ({ data: [] }))
      ]);
      setViolations(vRes.data || []);
      setFlaggedStudents(fRes.data || []);
      addToast('Audit data loaded successfully', 'success');
    } catch (err) {
      console.error('Error loading audit data:', err);
      setViolations([]);
      setFlaggedStudents([]);
      addToast('Failed to load audit data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSortViolations = (field) => {
    if (sortVBy === field) {
      setSortVAsc(!sortVAsc);
    } else {
      setSortVBy(field);
      setSortVAsc(false);
    }
  };

  const handleSortFlagged = (field) => {
    if (sortFBy === field) {
      setSortFAsc(!sortFAsc);
    } else {
      setSortFBy(field);
      setSortFAsc(false);
    }
  };

  const getSortedViolations = () => {
    const sorted = [...violations];
    sorted.sort((a, b) => {
      let aVal = a[sortVBy];
      let bVal = b[sortVBy];
      if (sortVBy === 'timestamp') {
        aVal = new Date(aVal).getTime();
        bVal = new Date(bVal).getTime();
      }
      return sortVAsc ? aVal - bVal : bVal - aVal;
    });
    return sorted;
  };

  const getSortedFlagged = () => {
    const sorted = [...flaggedStudents];
    sorted.sort((a, b) => {
      let aVal = a[sortFBy];
      let bVal = b[sortFBy];
      return sortFAsc ? aVal - bVal : bVal - aVal;
    });
    return sorted;
  };

  const getSeverityStyle = (severity) => {
    switch(severity) {
      case 'CRITICAL': return s.critical;
      case 'HIGH': return s.high;
      case 'MEDIUM': return s.medium;
      case 'LOW': return s.low;
      default: return s.medium;
    }
  };

  const stats = {
    totalViolations: violations.length,
    criticalViolations: violations.filter(v => v.severity === 'CRITICAL').length,
    flaggedStudents: flaggedStudents.length
  };

  if (loading) return (
    <div style={s.wrap}>
      <div style={s.header}>
        <div style={s.headerContent}>
          <div style={s.headerTitle}>🔒 Faculty Security & Audit Dashboard</div>
        </div>
      </div>
      <div style={s.container}>
        <div style={s.loading}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>⏳</div>
          <p>Loading audit data...</p>
        </div>
      </div>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );

  return (
    <div style={s.wrap}>
      <div style={s.header}>
        <div style={s.headerContent}>
          <div>
            <div style={s.headerTitle}>🔒 Faculty Security & Audit Dashboard</div>
            <div style={s.headerSubtitle}>Monitor exam integrity and student behavior in real-time</div>
          </div>
          <button style={s.btn} onClick={loadData}>🔄 Refresh</button>
        </div>
      </div>

      <div style={s.container}>
        <div style={s.statsGrid}>
          <div 
            style={{...s.statCard, ...(hoveredStat === 0 ? s.statCardHover : {})}}
            onMouseEnter={() => setHoveredStat(0)}
            onMouseLeave={() => setHoveredStat(null)}
          >
            <div style={s.statIcon}>📊</div>
            <div style={s.statValue}>{stats.totalViolations}</div>
            <div style={s.statLabel}>Total Violations</div>
          </div>

          <div 
            style={{...s.statCard, ...(hoveredStat === 1 ? s.statCardHover : {})}}
            onMouseEnter={() => setHoveredStat(1)}
            onMouseLeave={() => setHoveredStat(null)}
          >
            <div style={{...s.statIcon, color: '#d32f2f'}}>🚨</div>
            <div style={{...s.statValue, color: '#d32f2f'}}>{stats.criticalViolations}</div>
            <div style={s.statLabel}>Critical Violations</div>
          </div>

          <div 
            style={{...s.statCard, ...(hoveredStat === 2 ? s.statCardHover : {})}}
            onMouseEnter={() => setHoveredStat(2)}
            onMouseLeave={() => setHoveredStat(null)}
          >
            <div style={{...s.statIcon, color: '#f57c00'}}>⛔</div>
            <div style={{...s.statValue, color: '#f57c00'}}>{stats.flaggedStudents}</div>
            <div style={s.statLabel}>Flagged Students</div>
          </div>
        </div>

        {violations.length > 0 ? (
          <div style={s.section}>
            <div style={s.sectionTitle}>
              <span>📋</span>
              Recent Violations ({violations.length})
            </div>
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={s.th} onClick={() => handleSortViolations('studentUsername')}>Student {sortVBy === 'studentUsername' && (sortVAsc ? '↑' : '↓')}</th>
                  <th style={s.th} onClick={() => handleSortViolations('violationType')}>Violation Type {sortVBy === 'violationType' && (sortVAsc ? '↑' : '↓')}</th>
                  <th style={s.th} onClick={() => handleSortViolations('timestamp')}>Time {sortVBy === 'timestamp' && (sortVAsc ? '↑' : '↓')}</th>
                  <th style={s.th} onClick={() => handleSortViolations('severity')}>Severity {sortVBy === 'severity' && (sortVAsc ? '↑' : '↓')}</th>
                </tr>
              </thead>
              <tbody>
                {getSortedViolations().map((v, idx) => (
                  <tr key={idx}>
                    <td style={s.td}><strong>{v.studentUsername}</strong></td>
                    <td style={s.td}>{v.violationType}</td>
                    <td style={s.td}>{new Date(v.timestamp).toLocaleString()}</td>
                    <td style={s.td}>
                      <span style={getSeverityStyle(v.severity)}>
                        {v.severity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={s.section}>
            <div style={s.empty}>
              <div style={s.emptyIcon}>✅</div>
              <p>No violations detected. All exams are proceeding normally.</p>
            </div>
          </div>
        )}

        {flaggedStudents.length > 0 && (
          <div style={s.section}>
            <div style={s.sectionTitle}>
              <span>⛔</span>
              Flagged Students ({flaggedStudents.length})
            </div>
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={s.th} onClick={() => handleSortFlagged('username')}>Username {sortFBy === 'username' && (sortFAsc ? '↑' : '↓')}</th>
                  <th style={s.th} onClick={() => handleSortFlagged('violations')}>Total Violations {sortFBy === 'violations' && (sortFAsc ? '↑' : '↓')}</th>
                  <th style={s.th} onClick={() => handleSortFlagged('lastViolationTime')}>Last Violation {sortFBy === 'lastViolationTime' && (sortFAsc ? '↑' : '↓')}</th>
                  <th style={s.th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {getSortedFlagged().map((student, idx) => (
                  <tr key={idx}>
                    <td style={s.td}><strong>{student.username}</strong></td>
                    <td style={s.td}>{student.violations}</td>
                    <td style={s.td}>{new Date(student.lastViolationTime).toLocaleString()}</td>
                    <td style={s.td}>
                      <span style={s.critical}>🚩 FLAGGED</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
