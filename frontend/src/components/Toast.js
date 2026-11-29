import React, { useEffect } from 'react';

const s = {
  container: { 
    position: 'fixed', 
    top: 20, 
    right: 20, 
    zIndex: 9999,
    pointerEvents: 'none'
  },
  toast: { 
    background: '#fff', 
    padding: '16px 20px', 
    borderRadius: '12px', 
    boxShadow: '0 8px 32px rgba(0,0,0,0.15)', 
    marginBottom: 12, 
    display: 'flex', 
    alignItems: 'center', 
    gap: 12, 
    minWidth: '320px',
    maxWidth: '400px',
    pointerEvents: 'auto',
    border: '1px solid rgba(0,0,0,0.05)',
    position: 'relative',
    overflow: 'hidden',
    opacity: 1,
    transform: 'translateX(0)',
    transition: 'all 0.3s ease-out'
  },
  success: { borderLeft: '4px solid #2e7d32' },
  error: { borderLeft: '4px solid #d32f2f' },
  info: { borderLeft: '4px solid #1967d2' },
  warning: { borderLeft: '4px solid #f57c00' },
  icon: { fontSize: 20, minWidth: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  message: { flex: 1, fontSize: 14, fontWeight: 500, color: '#333', lineHeight: '1.4' },
  close: { 
    background: 'none', 
    border: 'none', 
    cursor: 'pointer', 
    fontSize: 18, 
    color: '#999', 
    padding: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '24px',
    height: '24px',
    borderRadius: '4px',
    transition: 'all 0.2s',
    minWidth: '24px'
  },
  closeHover: {
    background: '#f0f0f0',
    color: '#333'
  },
  progressBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: '3px',
    background: 'linear-gradient(90deg, #667eea, #764ba2)',
    width: '100%'
  }
};

export function Toast({ message, type = 'info', onClose, autoDismiss = true, duration = 3000 }) {
  const [isHovering, setIsHovering] = React.useState(false);
  const [closeHoverBtn, setCloseHoverBtn] = React.useState(false);
  const [progress, setProgress] = React.useState(100);

  useEffect(() => {
    if (!autoDismiss || isHovering) return;

    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, autoDismiss, duration, isHovering]);

  useEffect(() => {
    if (!autoDismiss || isHovering) return;

    const interval = setInterval(() => {
      setProgress(prev => Math.max(0, prev - (100 / (duration / 100))));
    }, 100);

    return () => clearInterval(interval);
  }, [autoDismiss, duration, isHovering]);

  const icons = { 
    success: '✓', 
    error: '✕', 
    info: 'ℹ', 
    warning: '⚠' 
  };
  
  const colors = { 
    success: '#2e7d32', 
    error: '#d32f2f', 
    info: '#1967d2', 
    warning: '#f57c00' 
  };

  return (
    <div 
      style={{...s.toast, ...s[type]}}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <span style={{...s.icon, color: colors[type]}}>{icons[type]}</span>
      <span style={s.message}>{message}</span>
      <button 
        style={{...s.close, ...(closeHoverBtn ? s.closeHover : {})}}
        onClick={onClose}
        onMouseEnter={() => setCloseHoverBtn(true)}
        onMouseLeave={() => setCloseHoverBtn(false)}
        aria-label="Close notification"
      >
        ×
      </button>
      {autoDismiss && !isHovering && (
        <div style={{...s.progressBar, width: `${progress}%`}} />
      )}
    </div>
  );
}

export function ToastContainer({ toasts, removeToast }) {
  return (
    <div style={s.container}>
      {toasts.map(t => (
        <Toast 
          key={t.id} 
          message={t.message} 
          type={t.type} 
          onClose={() => removeToast(t.id)}
          autoDismiss={t.autoDismiss !== false}
          duration={t.duration || 3000}
        />
      ))}
    </div>
  );
}

export function useToast() {
  const [toasts, setToasts] = React.useState([]);

  const addToast = (message, type = 'info', options = {}) => {
    const id = Date.now();
    const toast = { 
      id, 
      message, 
      type,
      autoDismiss: options.autoDismiss !== false,
      duration: options.duration || 3000
    };
    setToasts(prev => [...prev, toast]);
    return id;
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return { toasts, addToast, removeToast };
}
