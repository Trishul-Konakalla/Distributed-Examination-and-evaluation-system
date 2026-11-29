import React, { useEffect, useState } from 'react';
import { getExams, createExam, deleteExam, getQuestions, addQuestion, deleteQuestion } from '../../services/api';
import { ToastContainer, useToast } from '../../components/Toast';

const s = {
  wrap: { padding: '0', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: 'calc(100vh - 64px)' },
  header: { padding: '40px 32px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff' },
  headerContent: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 32, fontWeight: 800, marginBottom: 8 },
  headerSubtitle: { fontSize: 14, color: '#e3f2fd' },
  container: { padding: '40px 32px', maxWidth: '1400px', margin: '0 auto' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginBottom: 32 },
  section: { background: '#fff', borderRadius: '16px', padding: '32px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' },
  sectionTitle: { fontSize: 20, fontWeight: 800, color: '#1967d2', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 },
  form: { display: 'flex', flexDirection: 'column', gap: 16 },
  formGroup: { display: 'flex', flexDirection: 'column' },
  label: { fontSize: 13, fontWeight: 700, color: '#333', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' },
  input: { padding: '12px 14px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: 14, fontFamily: 'inherit', background: '#f8f9fa', transition: 'all 0.3s' },
  select: { padding: '12px 14px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: 14, fontFamily: 'inherit', background: '#f8f9fa' },
  btn: { padding: '12px 20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: 14, fontWeight: 700, transition: 'all 0.3s' },
  btnHover: { transform: 'translateY(-2px)', boxShadow: '0 8px 16px rgba(102, 126, 234, 0.4)' },
  btnDelete: { padding: '8px 16px', background: '#ff6b6b', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: 12, fontWeight: 600, transition: 'all 0.3s' },
  btnSmall: { padding: '8px 12px', background: '#667eea', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: 12, fontWeight: 600 },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: 20 },
  th: { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff', padding: '14px', textAlign: 'left', fontSize: 13, fontWeight: 700, cursor: 'pointer', userSelect: 'none' },
  td: { padding: '14px', borderBottom: '1px solid #f0f0f0', fontSize: 14 },
  tdFirst: { fontWeight: 600, color: '#1967d2' },
  empty: { textAlign: 'center', padding: '40px', color: '#999' },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  examCard: { background: '#f8f9fa', padding: '16px', borderRadius: '8px', marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '2px solid transparent', transition: 'all 0.3s', cursor: 'pointer' },
  examCardHover: { borderColor: '#667eea', background: '#f0f4ff' },
  examCardInfo: { flex: 1 },
  examCardTitle: { fontWeight: 700, color: '#1967d2', marginBottom: 4 },
  examCardMeta: { fontSize: 12, color: '#999' },
  examCardActions: { display: 'flex', gap: 8 },
  questionItem: { background: '#f8f9fa', padding: '16px', borderRadius: '8px', marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
  questionText: { flex: 1, fontWeight: 600, color: '#333', marginBottom: 8 },
  questionMeta: { fontSize: 12, color: '#999', marginBottom: 8 },
  questionAnswer: { display: 'inline-block', padding: '4px 12px', background: '#e3f2fd', color: '#1967d2', borderRadius: '4px', fontWeight: 700, fontSize: 12 },
  stats: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 24 },
  statBox: { background: '#f8f9fa', padding: '16px', borderRadius: '8px', textAlign: 'center' },
  statValue: { fontSize: 24, fontWeight: 800, color: '#667eea', marginBottom: 4 },
  statLabel: { fontSize: 12, color: '#999', fontWeight: 600 },
  searchBox: { padding: '10px 14px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: 14, fontFamily: 'inherit', background: '#f8f9fa', marginBottom: 16 },
  toolbar: { display: 'flex', gap: 12, marginBottom: 16 }
};

export default function ManageExams() {
  const [exams, setExams] = useState([]);
  const [form, setForm] = useState({ title: '', subject: '', durationMinutes: '', totalMarks: '' });
  const [selectedExam, setSelectedExam] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [qForm, setQForm] = useState({ questionText: '', optionA: '', optionB: '', optionC: '', optionD: '', correctAnswer: 'A', marks: 1 });
  const [hoveredExam, setHoveredExam] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchExam, setSearchExam] = useState('');
  const [sortQBy, setSortQBy] = useState('id');
  const [sortQAsc, setSortQAsc] = useState(false);
  const { toasts, addToast, removeToast } = useToast();

  const loadExams = async () => {
    try {
      setLoading(true);
      const res = await getExams();
      setExams(res.data || []);
      addToast('Exams loaded successfully', 'success');
    } catch (err) {
      console.error('Error loading exams:', err);
      setExams([]);
      addToast('Failed to load exams', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadExams(); }, []);

  const loadQuestions = async (exam) => {
    try {
      setSelectedExam(exam);
      const res = await getQuestions(exam.id);
      setQuestions(res.data || []);
      addToast('Questions loaded', 'success');
    } catch (err) {
      console.error('Error loading questions:', err);
      setQuestions([]);
      addToast('Failed to load questions', 'error');
    }
  };

  const handleCreateExam = async (e) => {
    e.preventDefault();
    try {
      await createExam({ 
        ...form, 
        durationMinutes: Number(form.durationMinutes), 
        totalMarks: Number(form.totalMarks) 
      });
      setForm({ title: '', subject: '', durationMinutes: '', totalMarks: '' });
      addToast('Exam created successfully', 'success');
      loadExams();
    } catch (err) {
      addToast('Error creating exam', 'error');
    }
  };

  const handleDeleteExam = async (id) => {
    if (window.confirm('Are you sure you want to delete this exam?')) {
      try {
        await deleteExam(id);
        if (selectedExam?.id === id) { setSelectedExam(null); setQuestions([]); }
        addToast('Exam deleted successfully', 'success');
        loadExams();
      } catch (err) {
        addToast('Error deleting exam', 'error');
      }
    }
  };

  const handleAddQuestion = async (e) => {
    e.preventDefault();
    try {
      await addQuestion(selectedExam.id, { ...qForm, marks: Number(qForm.marks) });
      setQForm({ questionText: '', optionA: '', optionB: '', optionC: '', optionD: '', correctAnswer: 'A', marks: 1 });
      addToast('Question added successfully', 'success');
      loadQuestions(selectedExam);
    } catch (err) {
      addToast('Error adding question', 'error');
    }
  };

  const handleDeleteQuestion = async (qId) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      try {
        await deleteQuestion(qId);
        addToast('Question deleted successfully', 'success');
        loadQuestions(selectedExam);
      } catch (err) {
        addToast('Error deleting question', 'error');
      }
    }
  };

  const handleSortQuestions = (field) => {
    if (sortQBy === field) {
      setSortQAsc(!sortQAsc);
    } else {
      setSortQBy(field);
      setSortQAsc(false);
    }
  };

  const getSortedQuestions = () => {
    const sorted = [...questions];
    sorted.sort((a, b) => {
      let aVal = a[sortQBy];
      let bVal = b[sortQBy];
      return sortQAsc ? aVal - bVal : bVal - aVal;
    });
    return sorted;
  };

  const filteredExams = exams.filter(e => 
    e.title.toLowerCase().includes(searchExam.toLowerCase()) ||
    e.subject.toLowerCase().includes(searchExam.toLowerCase())
  );

  return (
    <div style={s.wrap}>
      <div style={s.header}>
        <div style={s.headerContent}>
          <div>
            <div style={s.headerTitle}>📋 Manage Exams</div>
            <div style={s.headerSubtitle}>Create exams and manage questions</div>
          </div>
          <button style={{...s.btn, background: '#fff', color: '#667eea'}} onClick={loadExams}>🔄 Refresh</button>
        </div>
      </div>

      <div style={s.container}>
        <div style={s.grid}>
          <div style={s.section}>
            <div style={s.sectionTitle}>
              <span>➕</span>
              Create New Exam
            </div>
            <form style={s.form} onSubmit={handleCreateExam}>
              <div style={s.formGroup}>
                <label style={s.label}>Exam Title</label>
                <input 
                  style={s.input}
                  placeholder="e.g., Java Fundamentals"
                  value={form.title} 
                  onChange={e => setForm({ ...form, title: e.target.value })} 
                  required 
                />
              </div>
              <div style={s.formGroup}>
                <label style={s.label}>Subject</label>
                <input 
                  style={s.input}
                  placeholder="e.g., Programming"
                  value={form.subject} 
                  onChange={e => setForm({ ...form, subject: e.target.value })} 
                  required 
                />
              </div>
              <div style={s.formGroup}>
                <label style={s.label}>Duration (Minutes)</label>
                <input 
                  style={s.input}
                  type="number"
                  placeholder="e.g., 60"
                  value={form.durationMinutes} 
                  onChange={e => setForm({ ...form, durationMinutes: e.target.value })} 
                  required 
                />
              </div>
              <div style={s.formGroup}>
                <label style={s.label}>Total Marks</label>
                <input 
                  style={s.input}
                  type="number"
                  placeholder="e.g., 100"
                  value={form.totalMarks} 
                  onChange={e => setForm({ ...form, totalMarks: e.target.value })} 
                  required 
                />
              </div>
              <button style={s.btn} type="submit">Create Exam</button>
            </form>

            <div style={{...s.sectionTitle, marginTop: 32}}>
              <span>📚</span>
              All Exams ({filteredExams.length})
            </div>
            <input 
              style={s.searchBox}
              type="text"
              placeholder="🔍 Search exams..."
              value={searchExam}
              onChange={e => setSearchExam(e.target.value)}
            />
            {loading ? (
              <div style={s.empty}>Loading exams...</div>
            ) : filteredExams.length > 0 ? (
              <div>
                {filteredExams.map(exam => (
                  <div 
                    key={exam.id}
                    style={{...s.examCard, ...(hoveredExam === exam.id ? s.examCardHover : {})}}
                    onMouseEnter={() => setHoveredExam(exam.id)}
                    onMouseLeave={() => setHoveredExam(null)}
                  >
                    <div style={s.examCardInfo} onClick={() => loadQuestions(exam)}>
                      <div style={s.examCardTitle}>{exam.title}</div>
                      <div style={s.examCardMeta}>
                        {exam.subject} • {exam.durationMinutes} min • {exam.totalMarks} marks
                      </div>
                    </div>
                    <div style={s.examCardActions}>
                      <button 
                        style={s.btnSmall}
                        onClick={() => loadQuestions(exam)}
                      >
                        Edit
                      </button>
                      <button 
                        style={s.btnDelete}
                        onClick={() => handleDeleteExam(exam.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={s.empty}>
                <div style={s.emptyIcon}>📭</div>
                <p>{searchExam ? 'No exams match your search' : 'No exams created yet'}</p>
              </div>
            )}
          </div>

          {selectedExam && (
            <div style={s.section}>
              <div style={s.sectionTitle}>
                <span>❓</span>
                Questions — {selectedExam.title}
              </div>

              <div style={s.stats}>
                <div style={s.statBox}>
                  <div style={s.statValue}>{questions.length}</div>
                  <div style={s.statLabel}>Total Questions</div>
                </div>
                <div style={s.statBox}>
                  <div style={s.statValue}>{questions.reduce((sum, q) => sum + (q.marks || 1), 0)}</div>
                  <div style={s.statLabel}>Total Marks</div>
                </div>
              </div>

              <div style={{...s.sectionTitle, marginTop: 24}}>
                <span>➕</span>
                Add Question
              </div>
              <form style={s.form} onSubmit={handleAddQuestion}>
                <div style={s.formGroup}>
                  <label style={s.label}>Question Text</label>
                  <input 
                    style={s.input}
                    placeholder="Enter the question"
                    value={qForm.questionText} 
                    onChange={e => setQForm({ ...qForm, questionText: e.target.value })} 
                    required 
                  />
                </div>
                {['A', 'B', 'C', 'D'].map(opt => (
                  <div key={opt} style={s.formGroup}>
                    <label style={s.label}>Option {opt}</label>
                    <input 
                      style={s.input}
                      placeholder={`Enter option ${opt}`}
                      value={qForm[`option${opt}`]} 
                      onChange={e => setQForm({ ...qForm, [`option${opt}`]: e.target.value })} 
                      required={opt === 'A' || opt === 'B'}
                    />
                  </div>
                ))}
                <div style={s.formGroup}>
                  <label style={s.label}>Correct Answer</label>
                  <select style={s.select} value={qForm.correctAnswer} onChange={e => setQForm({ ...qForm, correctAnswer: e.target.value })}>
                    {['A', 'B', 'C', 'D'].map(o => <option key={o} value={o}>Option {o}</option>)}
                  </select>
                </div>
                <div style={s.formGroup}>
                  <label style={s.label}>Marks</label>
                  <input 
                    style={s.input}
                    type="number"
                    placeholder="e.g., 1"
                    value={qForm.marks} 
                    onChange={e => setQForm({ ...qForm, marks: e.target.value })} 
                  />
                </div>
                <button style={s.btn} type="submit">Add Question</button>
              </form>

              <div style={{...s.sectionTitle, marginTop: 24}}>
                <span>📝</span>
                Questions ({questions.length})
              </div>
              {questions.length > 0 ? (
                <div>
                  <table style={s.table}>
                    <thead>
                      <tr>
                        <th style={s.th} onClick={() => handleSortQuestions('marks')}>Marks {sortQBy === 'marks' && (sortQAsc ? '↑' : '↓')}</th>
                        <th style={s.th}>Question</th>
                        <th style={s.th}>Answer</th>
                        <th style={s.th}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {getSortedQuestions().map((q, i) => (
                        <tr key={q.id}>
                          <td style={s.td}><strong>{q.marks || 1}</strong></td>
                          <td style={s.td}>{q.questionText.substring(0, 40)}...</td>
                          <td style={s.td}><span style={s.questionAnswer}>{q.correctAnswer}</span></td>
                          <td style={s.td}>
                            <button 
                              style={s.btnDelete}
                              onClick={() => handleDeleteQuestion(q.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div style={s.empty}>
                  <div style={s.emptyIcon}>❓</div>
                  <p>No questions added yet</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
