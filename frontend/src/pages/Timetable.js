import React, { useEffect, useState } from 'react';
import { getExams } from '../services/api';
import { useAuth } from '../AuthContext';
import { ToastContainer, useToast } from '../components/Toast';

const s = {
  wrap: { padding: '0', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: 'calc(100vh - 64px)' },
  header: { padding: '40px 32px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff' },
  headerContent: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 32, fontWeight: 800, marginBottom: 8 },
  headerSubtitle: { fontSize: 14, color: '#e3f2fd' },
  container: { padding: '40px 32px', maxWidth: '1400px', margin: '0 auto' },
  btn: { padding: '8px 16px', background: '#fff', color: '#667eea', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: 14, fontWeight: 700, transition: 'all 0.3s' },
  tabsContainer: { display: 'flex', gap: 12, marginBottom: 32, flexWrap: 'wrap' },
  tab: { padding: '10px 20px', border: '2px solid #fff', background: 'transparent', color: '#fff', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, transition: 'all 0.3s' },
  tabActive: { background: '#fff', color: '#667eea' },
  section: { background: '#fff', borderRadius: '16px', padding: '32px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)', marginBottom: 32 },
  sectionTitle: { fontSize: 22, fontWeight: 800, color: '#1967d2', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 },
  card: { background: '#f8f9fa', borderRadius: '12px', padding: '20px', border: '2px solid #e0e0e0', transition: 'all 0.3s' },
  cardUpcoming: { borderLeft: '4px solid #f57c00', background: '#fff3e0' },
  cardOngoing: { borderLeft: '4px solid #2e7d32', background: '#e8f5e9' },
  cardCompleted: { borderLeft: '4px solid #1967d2', background: '#e3f2fd' },
  cardTitle: { fontSize: 18, fontWeight: 800, color: '#1967d2', marginBottom: 12 },
  cardMeta: { display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16, fontSize: 14 },
  metaItem: { display: 'flex', alignItems: 'center', gap: 8, color: '#666' },
  metaLabel: { fontWeight: 600, color: '#333' },
  badge: { display: 'inline-block', padding: '4px 12px', borderRadius: '20px', fontSize: 12, fontWeight: 600, marginBottom: 12 },
  badgeUpcoming: { background: '#fff3e0', color: '#f57c00' },
  badgeOngoing: { background: '#e8f5e9', color: '#2e7d32' },
  badgeCompleted: { background: '#e3f2fd', color: '#1967d2' },
  timer: { fontSize: 16, fontWeight: 800, color: '#d32f2f', marginBottom: 12, padding: '8px 12px', background: '#ffebee', borderRadius: '6px', textAlign: 'center' },
  score: { fontSize: 16, fontWeight: 800, color: '#2e7d32', marginBottom: 12, padding: '8px 12px', background: '#e8f5e9', borderRadius: '6px', textAlign: 'center' },
  btnGroup: { display: 'flex', gap: 8, marginTop: 16 },
  btnSmall: { flex: 1, padding: '8px 12px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: 12, fontWeight: 600, transition: 'all 0.3s' },
  btnSmallHover: { transform: 'translateY(-2px)', boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)' },
  empty: { textAlign: 'center', padding: '40px', color: '#999' },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  loading: { textAlign: 'center', padding: '40px', color: '#999' },
  loadingIcon: { fontSize: 48, marginBottom: 12 },
  progressBar: { width: '100%', height: '6px', background: '#e0e0e0', borderRadius: '3px', overflow: 'hidden', marginBottom: 12 },
  progressFill: { height: '100%', background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)', transition: 'width 0.3s' },
  stats: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginBottom: 24 },
  statBox: { background: '#f8f9fa', padding: '16px', borderRadius: '8px', textAlign: 'center' },
  statValue: { fontSize: 24, fontWeight: 800, color: '#667eea', marginBottom: 4 },
  statLabel: { fontSize: 12, color: '#999', fontWeight: 600 }
};

export default function Timetable() {
  const { user } = useAuth();
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [timers, setTimers] = useState({});
  const { toasts, addToast, removeToast } = useToast();

  useEffect(() => {
    loadExams();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimers(prev => ({ ...prev }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const loadExams = async (isManualRefresh = false) => {
    try {
      setLoading(true);
      const res = await getExams();
      setExams(res.data || []);
      // Only show toast on manual refresh, not on initial load
      if (isManualRefresh) {
        addToast('Timetable refreshed', 'success', { duration: 2000 });
      }
    } catch (err) {
      console.error('Error loading exams:', err);
      setExams([]);
      addToast('Failed to load timetable', 'error', { duration: 3000 });
    } finally {
      setLoading(false);
    }
  };

  const getExamStatus = (exam) => {
    // Validate exam has required date fields
    if (!exam.startTime || !exam.endTime) return 'upcoming';

    const now = new Date();
    // Handle both string and Date formats
    const startTime = typeof exam.startTime === 'string' ? new Date(exam.startTime) : exam.startTime;
    const endTime = typeof exam.endTime === 'string' ? new Date(exam.endTime) : exam.endTime;

    // Check if dates are valid
    if (!startTime || !endTime || isNaN(startTime.getTime()) || isNaN(endTime.getTime())) {
      return 'upcoming'; // Default to upcoming if dates are invalid
    }

    if (now < startTime) return 'upcoming';
    if (now >= startTime && now < endTime) return 'ongoing';
    return 'completed';
  };

  const getTimeRemaining = (endTime) => {
    const now = new Date();
    const end = typeof endTime === 'string' ? new Date(endTime) : endTime;
    const diff = end - now;

    if (diff <= 0) return 'Ended';

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  const getTimeUntilStart = (startTime) => {
    const now = new Date();
    const start = typeof startTime === 'string' ? new Date(startTime) : startTime;
    const diff = start - now;

    if (diff <= 0) return 'Starting now';

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (hours > 0) return `Starts in ${hours}h ${minutes}m`;
    return `Starts in ${minutes}m`;
  };

  const getProgressPercentage = (exam) => {
    const start = typeof exam.startTime === 'string' ? new Date(exam.startTime) : exam.startTime;
    const end = typeof exam.endTime === 'string' ? new Date(exam.endTime) : exam.endTime;
    const now = new Date();

    const total = end - start;
    const elapsed = now - start;
    const percentage = Math.min(100, Math.max(0, (elapsed / total) * 100));

    return percentage;
  };

  const categorizeExams = () => {
    const upcoming = [];
    const ongoing = [];
    const completed = [];

    exams.forEach(exam => {
      const status = getExamStatus(exam);
      if (status === 'upcoming') upcoming.push(exam);
      else if (status === 'ongoing') ongoing.push(exam);
      else completed.push(exam);
    });

    return { upcoming, ongoing, completed };
  };

  const { upcoming, ongoing, completed } = categorizeExams();

  const renderExamCard = (exam, status) => {
    const isOngoing = status === 'ongoing';
    const isCompleted = status === 'completed';
    const isUpcoming = status === 'upcoming';

    return (
      <div key={exam.id} style={{...s.card, ...(isUpcoming ? s.cardUpcoming : isOngoing ? s.cardOngoing : s.cardCompleted)}}>
        <div style={{...s.badge, ...(isUpcoming ? s.badgeUpcoming : isOngoing ? s.badgeOngoing : s.badgeCompleted)}}>
          {isUpcoming ? '🔜 Upcoming' : isOngoing ? '⏱️ Ongoing' : '✅ Completed'}
        </div>
        <div style={s.cardTitle}>{exam.title}</div>
        <div style={s.cardMeta}>
          <div style={s.metaItem}>
            <span>📖</span>
            <span><span style={s.metaLabel}>Subject:</span> {exam.subject}</span>
          </div>
          <div style={s.metaItem}>
            <span>⏱️</span>
            <span><span style={s.metaLabel}>Duration:</span> {exam.durationMinutes} min</span>
          </div>
          <div style={s.metaItem}>
            <span>⭐</span>
            <span><span style={s.metaLabel}>Total Marks:</span> {exam.totalMarks}</span>
          </div>
        </div>

        {isUpcoming && (
          <>
            <div style={{...s.metaItem, fontSize: 13, color: '#f57c00', fontWeight: 600}}>
              📅 {new Date(exam.startTime).toLocaleString()}
            </div>
            <div style={{...s.metaItem, fontSize: 13, color: '#f57c00', fontWeight: 600}}>
              ⏰ {getTimeUntilStart(exam.startTime)}
            </div>
          </>
        )}

        {isOngoing && (
          <>
            <div style={s.timer}>⏳ {getTimeRemaining(exam.endTime)}</div>
            <div style={s.progressBar}>
              <div style={{...s.progressFill, width: `${getProgressPercentage(exam)}%`}} />
            </div>
            <div style={{...s.metaItem, fontSize: 12, color: '#666'}}>
              Progress: {Math.round(getProgressPercentage(exam))}%
            </div>
          </>
        )}

        {isCompleted && exam.score !== undefined && (
          <>
            <div style={s.score}>
              Score: {exam.score}/{exam.totalMarks} ({Math.round((exam.score / exam.totalMarks) * 100)}%)
            </div>
            <div style={{...s.metaItem, fontSize: 12, color: '#666'}}>
              Completed: {new Date(exam.endTime).toLocaleString()}
            </div>
          </>
        )}

        <div style={s.btnGroup}>
          {isUpcoming && (
            <button style={s.btnSmall}>
              View Details
            </button>
          )}
          {isOngoing && (
            <button style={s.btnSmall}>
              Continue Exam
            </button>
          )}
          {isCompleted && (
            <>
              <button style={s.btnSmall}>
                View Results
              </button>
              <button style={s.btnSmall}>
                Retake
              </button>
            </>
          )}
        </div>
      </div>
    );
  };

  if (loading) return (
    <div style={s.wrap}>
      <div style={s.header}>
        <div style={s.headerContent}>
          <div style={s.headerTitle}>📅 Exam Timetable</div>
        </div>
      </div>
      <div style={s.container}>
        <div style={s.loading}>
          <div style={s.loadingIcon}>⏳</div>
          <p>Loading timetable...</p>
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
            <div style={s.headerTitle}>📅 Exam Timetable</div>
            <div style={s.headerSubtitle}>Manage your exam schedule</div>
          </div>
          <button style={s.btn} onClick={() => loadExams(true)}>🔄 Refresh</button>
        </div>
      </div>

      <div style={s.container}>
        <div style={s.stats}>
          <div style={s.statBox}>
            <div style={s.statValue}>{upcoming.length}</div>
            <div style={s.statLabel}>Upcoming</div>
          </div>
          <div style={s.statBox}>
            <div style={s.statValue}>{ongoing.length}</div>
            <div style={s.statLabel}>Ongoing</div>
          </div>
          <div style={s.statBox}>
            <div style={s.statValue}>{completed.length}</div>
            <div style={s.statLabel}>Completed</div>
          </div>
        </div>

        <div style={s.tabsContainer}>
          <button 
            style={{...s.tab, ...(activeTab === 'upcoming' ? s.tabActive : {})}}
            onClick={() => setActiveTab('upcoming')}
          >
            🔜 Upcoming ({upcoming.length})
          </button>
          <button 
            style={{...s.tab, ...(activeTab === 'ongoing' ? s.tabActive : {})}}
            onClick={() => setActiveTab('ongoing')}
          >
            ⏱️ Ongoing ({ongoing.length})
          </button>
          <button 
            style={{...s.tab, ...(activeTab === 'completed' ? s.tabActive : {})}}
            onClick={() => setActiveTab('completed')}
          >
            ✅ Completed ({completed.length})
          </button>
        </div>

        {activeTab === 'upcoming' && (
          <div style={s.section}>
            <div style={s.sectionTitle}>
              <span>🔜</span>
              Upcoming Exams
            </div>
            {upcoming.length > 0 ? (
              <div style={s.grid}>
                {upcoming.map(exam => renderExamCard(exam, 'upcoming'))}
              </div>
            ) : (
              <div style={s.empty}>
                <div style={s.emptyIcon}>📭</div>
                <p>No upcoming exams scheduled</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'ongoing' && (
          <div style={s.section}>
            <div style={s.sectionTitle}>
              <span>⏱️</span>
              Ongoing Exams
            </div>
            {ongoing.length > 0 ? (
              <div style={s.grid}>
                {ongoing.map(exam => renderExamCard(exam, 'ongoing'))}
              </div>
            ) : (
              <div style={s.empty}>
                <div style={s.emptyIcon}>😴</div>
                <p>No exams currently in progress</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'completed' && (
          <div style={s.section}>
            <div style={s.sectionTitle}>
              <span>✅</span>
              Completed Exams
            </div>
            {completed.length > 0 ? (
              <div style={s.grid}>
                {completed.map(exam => renderExamCard(exam, 'completed'))}
              </div>
            ) : (
              <div style={s.empty}>
                <div style={s.emptyIcon}>📭</div>
                <p>No completed exams yet</p>
              </div>
            )}
          </div>
        )}
      </div>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
