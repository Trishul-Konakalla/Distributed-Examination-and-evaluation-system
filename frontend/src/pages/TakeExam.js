import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getSession, submitSession } from '../services/api';
import { useAuth } from '../AuthContext';

const s = {
  wrap: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: '#fff', zIndex: 9999, overflow: 'hidden' },
  header: { background: 'linear-gradient(135deg, #1967d2 0%, #1557b0 100%)', color: '#fff', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' },
  timer: { fontSize: 18, fontWeight: 700, color: '#ffeb3b' },
  warning: { fontSize: 12, color: '#ff6b6b', fontWeight: 600 },
  content: { padding: '20px', height: 'calc(100% - 60px)', overflow: 'auto' },
  question: { background: '#f5f7fa', padding: '20px', borderRadius: '8px', marginBottom: '20px' },
  options: { display: 'flex', flexDirection: 'column', gap: '10px' },
  option: { padding: '12px', border: '2px solid #e0e0e0', borderRadius: '6px', cursor: 'pointer', transition: 'all 0.3s' },
  optionSelected: { borderColor: '#1967d2', background: '#e3f2fd' },
  btn: { padding: '10px 20px', background: '#ff6b6b', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 },
  violation: { position: 'fixed', top: '60px', right: '20px', background: '#ffebee', border: '2px solid #d32f2f', color: '#d32f2f', padding: '12px 16px', borderRadius: '6px', fontSize: 12, fontWeight: 600, zIndex: 10000 }
};

export default function TakeExam() {
  const { examId, sessionId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [answers, setAnswers] = useState({});
  const [violations, setViolations] = useState([]);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const violationCountRef = useRef(0);

  useEffect(() => {
    getSession(sessionId).then(r => {
      setSession(r.data);
      const remaining = new Date(r.data.expiresAt) - new Date();
      setTimeLeft(Math.max(0, Math.floor(remaining / 1000)));
    });

    enterFullScreen();
    setupAntiCheatListeners();

    return () => removeAntiCheatListeners();
  }, [sessionId]);

  useEffect(() => {
    if (timeLeft <= 0 && session) {
      handleSubmit();
      return;
    }
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, session]);

  const enterFullScreen = async () => {
    try {
      await document.documentElement.requestFullscreen();
      setIsFullScreen(true);
    } catch (err) {
      recordViolation('FULLSCREEN_FAILED', 'Could not enter full-screen mode');
    }
  };

  const setupAntiCheatListeners = () => {
    document.addEventListener('copy', preventCopyPaste);
    document.addEventListener('cut', preventCopyPaste);
    document.addEventListener('paste', preventCopyPaste);
    document.addEventListener('contextmenu', preventRightClick);
    document.addEventListener('keydown', preventKeyboardShortcuts);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
  };

  const removeAntiCheatListeners = () => {
    document.removeEventListener('copy', preventCopyPaste);
    document.removeEventListener('cut', preventCopyPaste);
    document.removeEventListener('paste', preventCopyPaste);
    document.removeEventListener('contextmenu', preventRightClick);
    document.removeEventListener('keydown', preventKeyboardShortcuts);
    window.removeEventListener('blur', handleWindowBlur);
    window.removeEventListener('focus', handleWindowFocus);
    document.removeEventListener('fullscreenchange', handleFullscreenChange);
  };

  const preventCopyPaste = (e) => {
    e.preventDefault();
    recordViolation('COPY_PASTE', 'Attempted to copy/paste content');
  };

  const preventRightClick = (e) => {
    e.preventDefault();
    recordViolation('RIGHT_CLICK', 'Right-click attempted');
  };

  const preventKeyboardShortcuts = (e) => {
    const forbiddenKeys = ['F12', 'F11', 'PrintScreen'];
    if (forbiddenKeys.includes(e.key) || (e.ctrlKey && ['C', 'V', 'X', 'S'].includes(e.key.toUpperCase()))) {
      e.preventDefault();
      recordViolation('KEYBOARD_SHORTCUT', `Attempted: ${e.key}`);
    }
  };

  const handleWindowBlur = () => {
    recordViolation('TAB_SWITCH', 'Student switched to another tab/window');
  };

  const handleWindowFocus = () => {
    recordViolation('TAB_SWITCH', 'Student returned to exam tab');
  };

  const handleFullscreenChange = () => {
    if (!document.fullscreenElement) {
      recordViolation('FULLSCREEN_EXIT', 'Student exited full-screen mode');
    }
  };

  const recordViolation = (type, details) => {
    violationCountRef.current++;
    const violation = { type, details, timestamp: new Date().toLocaleTimeString() };
    setViolations(prev => [...prev, violation].slice(-3));

    if (violationCountRef.current >= 5) {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    try {
      await submitSession(sessionId);
      navigate('/exams');
    } catch (err) {
      alert('Error submitting exam');
    }
  };

  if (!session) return <div style={s.wrap}><div style={{ padding: '20px' }}>Loading exam...</div></div>;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isTimeWarning = timeLeft < 300;

  return (
    <div style={s.wrap} onContextMenu={e => e.preventDefault()}>
      <div style={s.header}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Exam in Progress</div>
          <div style={{ fontSize: 12, color: '#e3f2fd' }}>Do not switch tabs or use external tools</div>
        </div>
        <div style={s.timer}>
          {isTimeWarning && <div style={s.warning}>⚠️ Time Running Out</div>}
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
      </div>

      {violations.length > 0 && (
        <div style={s.violation}>
          🚨 {violations.length} violation(s) detected
        </div>
      )}

      <div style={s.content}>
        {session.questions && session.questions.map((q, idx) => (
          <div key={idx} style={s.question}>
            <div style={{ fontWeight: 600, marginBottom: 12, fontSize: 15 }}>Q{idx + 1}: {q.questionText}</div>
            <div style={s.options}>
              {['A', 'B', 'C', 'D'].map(opt => (
                <div
                  key={opt}
                  style={{
                    ...s.option,
                    ...(answers[q.id] === opt ? s.optionSelected : {})
                  }}
                  onClick={() => setAnswers(prev => ({ ...prev, [q.id]: opt }))}
                >
                  <strong>{opt}.</strong> {q[`option${opt}`]}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: '20px', textAlign: 'center', borderTop: '1px solid #e0e0e0' }}>
        <button style={s.btn} onClick={handleSubmit}>Submit Exam</button>
      </div>
    </div>
  );
}
