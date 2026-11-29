import React, { useEffect, useState } from 'react';
import { getQuestionBank, addToQuestionBank, deleteFromQuestionBank } from '../../services/api';

const s = {
  wrap: { padding: 32 },
  title: { fontSize: 22, fontWeight: 700, color: '#1a237e', marginBottom: 24 },
  row: { display: 'flex', gap: 24, flexWrap: 'wrap' },
  card: { background: '#fff', borderRadius: 8, padding: 24, boxShadow: '0 1px 8px rgba(0,0,0,0.08)', flex: 1, minWidth: 320 },
  sectionTitle: { fontSize: 15, fontWeight: 700, color: '#333', marginBottom: 16 },
  label: { display: 'block', fontSize: 13, color: '#555', marginBottom: 4, marginTop: 10 },
  input: { width: '100%', padding: '8px 10px', border: '1px solid #ccc', borderRadius: 4, fontSize: 13 },
  select: { width: '100%', padding: '8px 10px', border: '1px solid #ccc', borderRadius: 4, fontSize: 13 },
  btn: { marginTop: 14, padding: '8px 20px', background: '#1a237e', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 13 },
  delBtn: { padding: '4px 12px', background: '#ef5350', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 12 },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: 8 },
  th: { background: '#e8eaf6', padding: '8px 12px', textAlign: 'left', fontSize: 12, color: '#1a237e' },
  td: { padding: '8px 12px', fontSize: 13, borderBottom: '1px solid #f0f0f0' },
  badge: { padding: '2px 8px', borderRadius: 10, fontSize: 11, fontWeight: 600 }
};

const diffColor = { EASY: '#e8f5e9', MEDIUM: '#fff8e1', HARD: '#ffebee' };
const diffText = { EASY: '#2e7d32', MEDIUM: '#f57f17', HARD: '#c62828' };

export default function QuestionBank() {
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState({ subject: '', topic: '', difficulty: 'EASY', questionText: '', optionA: '', optionB: '', optionC: '', optionD: '', correctAnswer: 'A', marks: 1 });

  const load = () => getQuestionBank().then(r => setQuestions(r.data));
  useEffect(() => { load(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    await addToQuestionBank({ ...form, marks: Number(form.marks) });
    setForm({ subject: '', topic: '', difficulty: 'EASY', questionText: '', optionA: '', optionB: '', optionC: '', optionD: '', correctAnswer: 'A', marks: 1 });
    load();
  };

  return (
    <div style={s.wrap}>
      <div style={s.title}>Question Bank</div>
      <div style={s.row}>
        <div style={{ ...s.card, maxWidth: 360 }}>
          <div style={s.sectionTitle}>Add Question</div>
          <form onSubmit={handleAdd}>
            {['subject', 'topic', 'questionText', 'optionA', 'optionB', 'optionC', 'optionD'].map(f => (
              <div key={f}>
                <label style={s.label}>{f}</label>
                <input style={s.input} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} required={['subject','topic','questionText','optionA','optionB'].includes(f)} />
              </div>
            ))}
            <label style={s.label}>Difficulty</label>
            <select style={s.select} value={form.difficulty} onChange={e => setForm({ ...form, difficulty: e.target.value })}>
              {['EASY','MEDIUM','HARD'].map(d => <option key={d}>{d}</option>)}
            </select>
            <label style={s.label}>Correct Answer</label>
            <select style={s.select} value={form.correctAnswer} onChange={e => setForm({ ...form, correctAnswer: e.target.value })}>
              {['A','B','C','D'].map(o => <option key={o}>{o}</option>)}
            </select>
            <label style={s.label}>Marks</label>
            <input style={s.input} type="number" value={form.marks} onChange={e => setForm({ ...form, marks: e.target.value })} />
            <button style={s.btn} type="submit">Add to Bank</button>
          </form>
        </div>
        <div style={s.card}>
          <div style={s.sectionTitle}>All Questions ({questions.length})</div>
          <table style={s.table}>
            <thead>
              <tr>
                <th style={s.th}>Subject</th>
                <th style={s.th}>Topic</th>
                <th style={s.th}>Difficulty</th>
                <th style={s.th}>Question</th>
                <th style={s.th}>Answer</th>
                <th style={s.th}></th>
              </tr>
            </thead>
            <tbody>
              {questions.map(q => (
                <tr key={q.id}>
                  <td style={s.td}>{q.subject}</td>
                  <td style={s.td}>{q.topic}</td>
                  <td style={s.td}>
                    <span style={{ ...s.badge, background: diffColor[q.difficulty], color: diffText[q.difficulty] }}>{q.difficulty}</span>
                  </td>
                  <td style={s.td}>{q.questionText.substring(0, 50)}...</td>
                  <td style={s.td}>{q.correctAnswer}</td>
                  <td style={s.td}><button style={s.delBtn} onClick={() => deleteFromQuestionBank(q.id).then(load)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
