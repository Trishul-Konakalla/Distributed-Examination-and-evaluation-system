import React, { useEffect, useState } from 'react';
import { getPlatformSummary, getExamAnalytics, getExams } from '../../services/api';

const s = {
  wrap: { padding: 32 },
  title: { fontSize: 22, fontWeight: 700, color: '#1a237e', marginBottom: 24 },
  statsRow: { display: 'flex', gap: 16, marginBottom: 32, flexWrap: 'wrap' },
  stat: { background: '#fff', borderRadius: 8, padding: '20px 28px', boxShadow: '0 1px 8px rgba(0,0,0,0.08)', minWidth: 140, textAlign: 'center' },
  statNum: { fontSize: 32, fontWeight: 700, color: '#1a237e' },
  statLabel: { fontSize: 13, color: '#666', marginTop: 4 },
  section: { fontSize: 16, fontWeight: 700, color: '#333', marginBottom: 12 },
  card: { background: '#fff', borderRadius: 8, padding: 24, boxShadow: '0 1px 8px rgba(0,0,0,0.08)', marginBottom: 24 },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { background: '#1a237e', color: '#fff', padding: '10px 14px', textAlign: 'left', fontSize: 13 },
  td: { padding: '10px 14px', fontSize: 13, borderBottom: '1px solid #f0f0f0' },
  btn: { padding: '6px 14px', background: '#e8eaf6', color: '#1a237e', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 12 }
};

export default function Analytics() {
  const [summary, setSummary] = useState(null);
  const [exams, setExams] = useState([]);
  const [examAnalytics, setExamAnalytics] = useState({});

  useEffect(() => {
    getPlatformSummary().then(r => setSummary(r.data));
    getExams().then(r => setExams(r.data));
  }, []);

  const loadExamAnalytics = async (examId) => {
    if (!examAnalytics[examId]) {
      const res = await getExamAnalytics(examId);
      setExamAnalytics(p => ({ ...p, [examId]: res.data }));
    }
  };

  return (
    <div style={s.wrap}>
      <div style={s.title}>Platform Analytics</div>
      {summary && (
        <>
          <div style={s.statsRow}>
            <div style={s.stat}><div style={s.statNum}>{summary.totalExams}</div><div style={s.statLabel}>Total Exams</div></div>
            <div style={s.stat}><div style={s.statNum}>{summary.totalSubmissions}</div><div style={s.statLabel}>Submissions</div></div>
            <div style={s.stat}><div style={{ ...s.statNum, color: '#2e7d32' }}>{summary.totalPassed}</div><div style={s.statLabel}>Passed</div></div>
            <div style={s.stat}><div style={{ ...s.statNum, color: '#c62828' }}>{summary.totalFailed}</div><div style={s.statLabel}>Failed</div></div>
            <div style={s.stat}><div style={s.statNum}>{summary.overallPassRate}%</div><div style={s.statLabel}>Pass Rate</div></div>
            <div style={s.stat}><div style={s.statNum}>{summary.uniqueStudents}</div><div style={s.statLabel}>Students</div></div>
          </div>
        </>
      )}
      <div style={s.card}>
        <div style={s.section}>Exam-wise Analytics</div>
        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.th}>Exam</th>
              <th style={s.th}>Submissions</th>
              <th style={s.th}>Passed</th>
              <th style={s.th}>Failed</th>
              <th style={s.th}>Avg Score</th>
              <th style={s.th}>Pass Rate</th>
              <th style={s.th}>High/Low</th>
              <th style={s.th}></th>
            </tr>
          </thead>
          <tbody>
            {exams.map(exam => {
              const ea = examAnalytics[exam.id];
              return (
                <tr key={exam.id}>
                  <td style={s.td}>{exam.title}</td>
                  <td style={s.td}>{ea?.totalSubmissions || '-'}</td>
                  <td style={s.td}>{ea?.passed || '-'}</td>
                  <td style={s.td}>{ea?.failed || '-'}</td>
                  <td style={s.td}>{ea?.averageScore || '-'}</td>
                  <td style={s.td}>{ea?.passRate || '-'}%</td>
                  <td style={s.td}>{ea ? `${ea.highestScore}/${ea.lowestScore}` : '-'}</td>
                  <td style={s.td}>
                    {ea ? '✅' : <button style={s.btn} onClick={() => loadExamAnalytics(exam.id)}>Load</button>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
