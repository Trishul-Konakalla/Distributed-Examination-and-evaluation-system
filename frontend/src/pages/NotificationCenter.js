import React, { useState } from 'react';
import { useNotifications } from '../services/notificationService';

const s = {
  wrap: { padding: '0', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: 'calc(100vh - 64px)' },
  header: { padding: '40px 32px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff' },
  headerContent: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 32, fontWeight: 800, marginBottom: 8 },
  headerSubtitle: { fontSize: 14, color: '#e3f2fd' },
  container: { padding: '40px 32px', maxWidth: '1200px', margin: '0 auto' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 300px', gap: 32, marginBottom: 32 },
  section: { background: '#fff', borderRadius: '16px', padding: '32px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' },
  sectionTitle: { fontSize: 22, fontWeight: 800, color: '#1967d2', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 },
  filterBar: { display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' },
  filterBtn: { padding: '8px 16px', border: '2px solid #e0e0e0', background: '#f8f9fa', color: '#333', borderRadius: '6px', cursor: 'pointer', fontSize: 12, fontWeight: 600, transition: 'all 0.3s' },
  filterBtnActive: { background: '#667eea', color: '#fff', borderColor: '#667eea' },
  notificationItem: { background: '#f8f9fa', padding: '16px', borderRadius: '8px', marginBottom: 12, borderLeft: '4px solid #667eea', transition: 'all 0.3s', cursor: 'pointer' },
  notificationItemUnread: { background: '#f0f4ff', borderLeft: '4px solid #667eea' },
  notificationItemRead: { background: '#f8f9fa', borderLeft: '4px solid #ccc' },
  notificationTitle: { fontSize: 14, fontWeight: 700, color: '#1967d2', marginBottom: 4 },
  notificationMessage: { fontSize: 13, color: '#666', marginBottom: 8 },
  notificationTime: { fontSize: 11, color: '#999', marginBottom: 8 },
  notificationActions: { display: 'flex', gap: 8 },
  actionBtn: { padding: '4px 12px', background: '#667eea', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: 11, fontWeight: 600, transition: 'all 0.3s' },
  actionBtnDelete: { background: '#ff6b6b' },
  empty: { textAlign: 'center', padding: '40px', color: '#999' },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  sidebar: { display: 'flex', flexDirection: 'column', gap: 24 },
  sidebarSection: { background: '#fff', borderRadius: '16px', padding: '20px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' },
  sidebarTitle: { fontSize: 16, fontWeight: 800, color: '#1967d2', marginBottom: 16 },
  stat: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, padding: '8px 0', borderBottom: '1px solid #f0f0f0' },
  statLabel: { fontSize: 13, color: '#666', fontWeight: 600 },
  statValue: { fontSize: 18, fontWeight: 800, color: '#667eea' },
  toggle: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12, padding: '8px 0' },
  toggleLabel: { fontSize: 13, color: '#666', fontWeight: 600, flex: 1 },
  toggleSwitch: { width: '40px', height: '24px', background: '#ccc', borderRadius: '12px', cursor: 'pointer', position: 'relative', transition: 'all 0.3s' },
  toggleSwitchActive: { background: '#667eea' },
  toggleDot: { width: '20px', height: '20px', background: '#fff', borderRadius: '50%', position: 'absolute', top: '2px', left: '2px', transition: 'all 0.3s' },
  toggleDotActive: { left: '18px' },
  btn: { width: '100%', padding: '10px 16px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: 13, fontWeight: 700, transition: 'all 0.3s', marginBottom: 8 },
  btnSecondary: { background: '#f8f9fa', color: '#667eea', border: '2px solid #667eea' },
  badge: { display: 'inline-block', padding: '2px 8px', background: '#667eea', color: '#fff', borderRadius: '12px', fontSize: 11, fontWeight: 700 }
};

export default function NotificationCenter() {
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification, clearAll, preferences, updatePreferences } = useNotifications();
  const [filter, setFilter] = useState('all');

  const getFilteredNotifications = () => {
    if (filter === 'all') return notifications;
    if (filter === 'unread') return notifications.filter(n => !n.read);
    return notifications.filter(n => n.type === filter);
  };

  const getNotificationColor = (type) => {
    const colors = {
      EXAM_SCHEDULED: '#f57c00',
      EXAM_STARTED: '#2e7d32',
      EXAM_ENDING_SOON: '#d32f2f',
      EXAM_ENDED: '#1967d2',
      EXAM_COMPLETED: '#1967d2',
      EXAM_FAILED: '#d32f2f',
      EXAM_PASSED: '#2e7d32',
      VIOLATION_DETECTED: '#d32f2f',
      SYSTEM_ALERT: '#f57c00'
    };
    return colors[type] || '#667eea';
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;

    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  const filteredNotifications = getFilteredNotifications();
  const notificationTypes = [...new Set(notifications.map(n => n.type))];

  return (
    <div style={s.wrap}>
      <div style={s.header}>
        <div style={s.headerContent}>
          <div>
            <div style={s.headerTitle}>🔔 Notification Center</div>
            <div style={s.headerSubtitle}>Stay updated with exam notifications</div>
          </div>
        </div>
      </div>

      <div style={s.container}>
        <div style={s.grid}>
          <div>
            <div style={s.section}>
              <div style={s.sectionTitle}>
                <span>📬</span>
                Notifications {unreadCount > 0 && <span style={s.badge}>{unreadCount}</span>}
              </div>

              <div style={s.filterBar}>
                <button 
                  style={{...s.filterBtn, ...(filter === 'all' ? s.filterBtnActive : {})}}
                  onClick={() => setFilter('all')}
                >
                  All ({notifications.length})
                </button>
                <button 
                  style={{...s.filterBtn, ...(filter === 'unread' ? s.filterBtnActive : {})}}
                  onClick={() => setFilter('unread')}
                >
                  Unread ({unreadCount})
                </button>
                {notificationTypes.slice(0, 3).map(type => (
                  <button 
                    key={type}
                    style={{...s.filterBtn, ...(filter === type ? s.filterBtnActive : {})}}
                    onClick={() => setFilter(type)}
                  >
                    {type.replace(/_/g, ' ')}
                  </button>
                ))}
              </div>

              {filteredNotifications.length > 0 ? (
                <div>
                  {filteredNotifications.map(notification => (
                    <div 
                      key={notification.id}
                      style={{
                        ...s.notificationItem,
                        ...(notification.read ? s.notificationItemRead : s.notificationItemUnread),
                        borderLeftColor: getNotificationColor(notification.type)
                      }}
                      onClick={() => !notification.read && markAsRead(notification.id)}
                    >
                      <div style={s.notificationTitle}>{notification.title}</div>
                      <div style={s.notificationMessage}>{notification.message}</div>
                      <div style={s.notificationTime}>{formatTime(notification.timestamp)}</div>
                      <div style={s.notificationActions}>
                        {!notification.read && (
                          <button 
                            style={s.actionBtn}
                            onClick={(e) => {
                              e.stopPropagation();
                              markAsRead(notification.id);
                            }}
                          >
                            Mark as Read
                          </button>
                        )}
                        <button 
                          style={{...s.actionBtn, ...s.actionBtnDelete}}
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNotification(notification.id);
                          }}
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
                  <p>No notifications</p>
                </div>
              )}
            </div>
          </div>

          <div style={s.sidebar}>
            <div style={s.sidebarSection}>
              <div style={s.sidebarTitle}>📊 Statistics</div>
              <div style={s.stat}>
                <span style={s.statLabel}>Total</span>
                <span style={s.statValue}>{notifications.length}</span>
              </div>
              <div style={s.stat}>
                <span style={s.statLabel}>Unread</span>
                <span style={s.statValue}>{unreadCount}</span>
              </div>
              <div style={s.stat}>
                <span style={s.statLabel}>Read</span>
                <span style={s.statValue}>{notifications.length - unreadCount}</span>
              </div>
            </div>

            <div style={s.sidebarSection}>
              <div style={s.sidebarTitle}>⚙️ Preferences</div>
              
              <div style={s.toggle}>
                <span style={s.toggleLabel}>Browser</span>
                <div 
                  style={{...s.toggleSwitch, ...(preferences.browser ? s.toggleSwitchActive : {})}}
                  onClick={() => updatePreferences({ browser: !preferences.browser })}
                >
                  <div style={{...s.toggleDot, ...(preferences.browser ? s.toggleDotActive : {})}} />
                </div>
              </div>

              <div style={s.toggle}>
                <span style={s.toggleLabel}>Sound</span>
                <div 
                  style={{...s.toggleSwitch, ...(preferences.sound ? s.toggleSwitchActive : {})}}
                  onClick={() => updatePreferences({ sound: !preferences.sound })}
                >
                  <div style={{...s.toggleDot, ...(preferences.sound ? s.toggleDotActive : {})}} />
                </div>
              </div>

              <div style={s.toggle}>
                <span style={s.toggleLabel}>Desktop</span>
                <div 
                  style={{...s.toggleSwitch, ...(preferences.desktop ? s.toggleSwitchActive : {})}}
                  onClick={() => updatePreferences({ desktop: !preferences.desktop })}
                >
                  <div style={{...s.toggleDot, ...(preferences.desktop ? s.toggleDotActive : {})}} />
                </div>
              </div>

              <div style={s.toggle}>
                <span style={s.toggleLabel}>Email</span>
                <div 
                  style={{...s.toggleSwitch, ...(preferences.email ? s.toggleSwitchActive : {})}}
                  onClick={() => updatePreferences({ email: !preferences.email })}
                >
                  <div style={{...s.toggleDot, ...(preferences.email ? s.toggleDotActive : {})}} />
                </div>
              </div>
            </div>

            <div style={s.sidebarSection}>
              <button style={s.btn} onClick={markAllAsRead}>
                ✓ Mark All as Read
              </button>
              <button style={{...s.btn, ...s.btnSecondary}} onClick={clearAll}>
                🗑️ Clear All
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
