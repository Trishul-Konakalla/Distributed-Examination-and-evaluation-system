import React, { useEffect, useState } from 'react';
import { getAllSubmissions, autoEvaluate, getQuestions } from '../../services/api';

const s = {
  wrap: { padding: 32 },
  title: { fontSize: 22, fontWeight: 700, color: '#1a237e', marginBottom: 24 },
  card: { background: '#fff', borderRadius: 8, padding: 24, boxShadow: '0 1px 8px rgba(0,0,0,0.08)' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { background: '#1a237e', color: '#fff', padding: '10px 14px', textAlign: 'left', fontSize: 13 },
  td: { padding: '10px 14px', fontSize: 13, borderBottom: '1px solid #f0f0f0' },
  evalBtn: { padding: '5px 14px', background: '#43a047', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 12 },
  ok: { color: '#2e7d32', fontSize: 12 },
  err: { color: '#c62828', fontSize: 12 }
};

export default function Submissions() {
  const [submissions, setSubmissions] = useState([]);
  const [status, setStatus] = useState({});

  useEffect(() => { getAllSubmissions().then(r => setSubmissions(r.data)); }, []);

  const handleEvaluate = async (sub) => {
    setStatus(p => ({ ...p, [sub.id]: 'loading' }));
    try {
      const qRes = await getQuestions(sub.examId);
      const correctAnswers = {};
      qRes.data.forEach(q => { correctAnswers[String(q.id)] = q.correctAnswer; });
      const totalMarks = qRes.data.reduce((sum, q) => sum + (q.marks || 1), 0);
      const passingMarks = Math.ceil(totalMarks * 0.5);
      await autoEvaluate({ submissionId: sub.id, correctAnswers, totalMarks, passingMarks });
      setStatus(p => ({ ...p, [sub.id]: 'done' }));
    } catch {
      setStatus(p => ({ ...p, [sub.id]: 'error' }));
    }
  };

  return (
    <div style={s.wrap}>
      <div style={s.title}>All Submissions</div>
      <div style={s.card}>
        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.th}>ID</th>
              <th style={s.th}>Student</th>
              <th style={s.th}>Exam ID</th>
              <th style={s.th}>Submitted At</th>
              <th style={s.th}>Evaluate</th>
            </tr>
          </thead>
          <tbody>
            {submissions.map(sub => (
              <tr key={sub.id}>
                <td style={s.td}>{sub.id}</td>
                <td style={s.td}>{sub.studentUsername}</td>
                <td style={s.td}>{sub.examId}</td>
                <td style={s.td}>{new Date(sub.submittedAt).toLocaleString()}</td>
                <td style={s.td}>
                  {status[sub.id] === 'done' ? <span style={s.ok}>✅ Evaluated</span>
                    : status[sub.id] === 'error' ? <span style={s.err}>❌ Failed</span>
                    : status[sub.id] === 'loading' ? <span>...</span>
                    : <button style={s.evalBtn} onClick={() => handleEvaluate(sub)}>Auto Evaluate</button>}
                </td>
              </tr>
            ))}
            {submissions.length === 0 && <tr><td style={s.td} colSpan={5}>No submissions yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
