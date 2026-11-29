import React, { useState } from 'react';
import { submitCode, getCodingByStudent } from '../services/api';
import { useAuth } from '../AuthContext';

const s = {
  wrap: { padding: 32, maxWidth: 860, margin: '0 auto' },
  title: { fontSize: 22, fontWeight: 700, color: '#1a237e', marginBottom: 24 },
  card: { background: '#fff', borderRadius: 8, padding: 24, boxShadow: '0 1px 8px rgba(0,0,0,0.08)', marginBottom: 24 },
  label: { display: 'block', fontSize: 13, color: '#555', marginBottom: 4, marginTop: 12 },
  input: { width: '100%', padding: '9px 12px', border: '1px solid #ccc', borderRadius: 4, fontSize: 14 },
  select: { width: '100%', padding: '9px 12px', border: '1px solid #ccc', borderRadius: 4, fontSize: 14 },
  textarea: { width: '100%', padding: '9px 12px', border: '1px solid #ccc', borderRadius: 4, fontSize: 13, fontFamily: 'monospace', minHeight: 160 },
  tcRow: { display: 'flex', gap: 12, marginBottom: 8 },
  tcInput: { flex: 1, padding: '8px 10px', border: '1px solid #ccc', borderRadius: 4, fontSize: 13 },
  addBtn: { padding: '7px 16px', background: '#e8eaf6', color: '#1a237e', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 13 },
  btn: { marginTop: 16, padding: '10px 28px', background: '#1a237e', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 14, fontWeight: 600 },
  result: { marginTop: 16, padding: 16, background: '#f1f8e9', borderRadius: 6, fontSize: 13, whiteSpace: 'pre-wrap' },
  err: { color: '#c62828', fontSize: 13, marginTop: 8 }
};

export default function CodingSubmission() {
  const { user } = useAuth();
  const [form, setForm] = useState({ examId: '', language: 'PYTHON', code: '' });
  const [testCases, setTestCases] = useState([{ input: '', expectedOutput: '' }]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setResult(null);
    try {
      const res = await submitCode({
        studentUsername: user.username,
        examId: Number(form.examId),
        language: form.language,
        code: form.code,
        testCases
      });
      setResult(res.data);
    } catch (err) {
      setError('Submission failed: ' + (err.response?.data || err.message));
    }
  };

  const updateTC = (i, field, val) => {
    const updated = [...testCases];
    updated[i][field] = val;
    setTestCases(updated);
  };

  return (
    <div style={s.wrap}>
      <div style={s.title}>Coding Submission</div>
      <div style={s.card}>
        <form onSubmit={handleSubmit}>
          <label style={s.label}>Exam ID</label>
          <input style={s.input} value={form.examId} onChange={e => setForm({ ...form, examId: e.target.value })} required />
          <label style={s.label}>Language</label>
          <select style={s.select} value={form.language} onChange={e => setForm({ ...form, language: e.target.value })}>
            <option>PYTHON</option>
            <option>JAVA</option>
            <option>JAVASCRIPT</option>
          </select>
          <label style={s.label}>Code</label>
          <textarea style={s.textarea} value={form.code} onChange={e => setForm({ ...form, code: e.target.value })} placeholder="Write your code here..." required />
          <label style={s.label}>Test Cases</label>
          {testCases.map((tc, i) => (
            <div key={i} style={s.tcRow}>
              <input style={s.tcInput} placeholder="Input" value={tc.input} onChange={e => updateTC(i, 'input', e.target.value)} />
              <input style={s.tcInput} placeholder="Expected Output" value={tc.expectedOutput} onChange={e => updateTC(i, 'expectedOutput', e.target.value)} />
            </div>
          ))}
          <button type="button" style={s.addBtn} onClick={() => setTestCases([...testCases, { input: '', expectedOutput: '' }])}>+ Add Test Case</button>
          <br />
          <button style={s.btn} type="submit">Submit Code</button>
          {error && <div style={s.err}>{error}</div>}
        </form>
        {result && (
          <div style={s.result}>
            <strong>Status: {result.status}</strong>{'\n'}
            <strong>Tests Passed: {result.testsPassed}/{result.totalTests}</strong>{'\n\n'}
            {result.output}
          </div>
        )}
      </div>
    </div>
  );
}
