import React from 'react';
import axios from 'axios';

// Notification types
export const NOTIFICATION_TYPES = {
  EXAM_SCHEDULED: 'EXAM_SCHEDULED',
  EXAM_STARTED: 'EXAM_STARTED',
  EXAM_ENDING_SOON: 'EXAM_ENDING_SOON',
  EXAM_ENDED: 'EXAM_ENDED',
  EXAM_COMPLETED: 'EXAM_COMPLETED',
  EXAM_FAILED: 'EXAM_FAILED',
  EXAM_PASSED: 'EXAM_PASSED',
  SYSTEM_ALERT: 'SYSTEM_ALERT',
  VIOLATION_DETECTED: 'VIOLATION_DETECTED'
};

// Notification storage key
const NOTIFICATIONS_STORAGE_KEY = 'exam_notifications';
const NOTIFICATION_PREFERENCES_KEY = 'notification_preferences';
const NOTIFICATION_THROTTLE_KEY = 'notification_throttle';

// Default preferences
const DEFAULT_PREFERENCES = {
  browser: true,
  sound: true,
  desktop: true,
  email: false,
  throttle: true,
  throttleTime: 5000 // 5 seconds
};

class NotificationService {
  constructor() {
    this.notifications = this.loadNotifications();
    this.preferences = this.loadPreferences();
    this.listeners = [];
    this.throttledNotifications = new Map();
    this.requestPermission();
  }

  // Load notifications from localStorage
  loadNotifications() {
    try {
      const stored = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (err) {
      console.error('Error loading notifications:', err);
      return [];
    }
  }

  // Load preferences from localStorage
  loadPreferences() {
    try {
      const stored = localStorage.getItem(NOTIFICATION_PREFERENCES_KEY);
      return stored ? JSON.parse(stored) : DEFAULT_PREFERENCES;
    } catch (err) {
      console.error('Error loading preferences:', err);
      return DEFAULT_PREFERENCES;
    }
  }

  // Save notifications to localStorage
  saveNotifications() {
    try {
      localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(this.notifications));
      this.notifyListeners();
    } catch (err) {
      console.error('Error saving notifications:', err);
    }
  }

  // Save preferences to localStorage
  savePreferences() {
    try {
      localStorage.setItem(NOTIFICATION_PREFERENCES_KEY, JSON.stringify(this.preferences));
    } catch (err) {
      console.error('Error saving preferences:', err);
    }
  }

  // Check if notification should be throttled
  shouldThrottle(type) {
    if (!this.preferences.throttle) return false;

    const key = `${NOTIFICATION_THROTTLE_KEY}_${type}`;
    const lastTime = this.throttledNotifications.get(key);
    const now = Date.now();

    if (lastTime && now - lastTime < this.preferences.throttleTime) {
      return true;
    }

    this.throttledNotifications.set(key, now);
    return false;
  }

  // Request browser notification permission
  requestPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }

  // Add notification with throttling
  addNotification(data) {
    // Check if notification should be throttled
    if (this.shouldThrottle(data.type)) {
      return null;
    }

    const notification = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      read: false,
      ...data
    };

    this.notifications.unshift(notification);
    
    // Keep only last 50 notifications
    if (this.notifications.length > 50) {
      this.notifications = this.notifications.slice(0, 50);
    }

    this.saveNotifications();

    // Send browser notification if enabled
    if (this.preferences.browser && 'Notification' in window && Notification.permission === 'granted') {
      this.sendBrowserNotification(notification);
    }

    // Play sound if enabled
    if (this.preferences.sound) {
      this.playNotificationSound();
    }

    return notification;
  }

  // Send browser notification
  sendBrowserNotification(notification) {
    const options = {
      icon: '/exam-icon.png',
      badge: '/exam-badge.png',
      tag: notification.type,
      requireInteraction: notification.type === NOTIFICATION_TYPES.EXAM_ENDING_SOON
    };

    if ('Notification' in window) {
      new Notification(notification.title, {
        body: notification.message,
        ...options
      });
    }
  }

  // Play notification sound
  playNotificationSound() {
    try {
      const audio = new Audio('data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQIAAAAAAA==');
      audio.play().catch(err => console.log('Could not play sound:', err));
    } catch (err) {
      console.log('Sound notification not available');
    }
  }

  // Mark notification as read
  markAsRead(notificationId) {
    const notification = this.notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      this.saveNotifications();
    }
  }

  // Mark all as read
  markAllAsRead() {
    this.notifications.forEach(n => n.read = true);
    this.saveNotifications();
  }

  // Delete notification
  deleteNotification(notificationId) {
    this.notifications = this.notifications.filter(n => n.id !== notificationId);
    this.saveNotifications();
  }

  // Clear all notifications
  clearAll() {
    this.notifications = [];
    this.saveNotifications();
  }

  // Get unread count
  getUnreadCount() {
    return this.notifications.filter(n => !n.read).length;
  }

  // Get notifications by type
  getByType(type) {
    return this.notifications.filter(n => n.type === type);
  }

  // Get recent notifications
  getRecent(limit = 10) {
    return this.notifications.slice(0, limit);
  }

  // Update preferences
  updatePreferences(preferences) {
    this.preferences = { ...this.preferences, ...preferences };
    this.savePreferences();
  }

  // Subscribe to changes
  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  // Notify all listeners
  notifyListeners() {
    this.listeners.forEach(listener => listener(this.notifications));
  }

  // Exam-specific notifications
  notifyExamScheduled(examTitle, startTime) {
    return this.addNotification({
      type: NOTIFICATION_TYPES.EXAM_SCHEDULED,
      title: '📅 Exam Scheduled',
      message: `${examTitle} is scheduled for ${new Date(startTime).toLocaleString()}`,
      examTitle,
      startTime
    });
  }

  notifyExamStarting(examTitle) {
    return this.addNotification({
      type: NOTIFICATION_TYPES.EXAM_STARTED,
      title: '🚀 Exam Started',
      message: `${examTitle} has started. Good luck!`,
      examTitle
    });
  }

  notifyExamEndingSoon(examTitle, minutesLeft) {
    return this.addNotification({
      type: NOTIFICATION_TYPES.EXAM_ENDING_SOON,
      title: '⏰ Exam Ending Soon',
      message: `${examTitle} will end in ${minutesLeft} minutes`,
      examTitle,
      minutesLeft
    });
  }

  notifyExamEnded(examTitle) {
    return this.addNotification({
      type: NOTIFICATION_TYPES.EXAM_ENDED,
      title: '⏹️ Exam Ended',
      message: `${examTitle} has ended`,
      examTitle
    });
  }

  notifyExamCompleted(examTitle, score, totalMarks) {
    const percentage = Math.round((score / totalMarks) * 100);
    return this.addNotification({
      type: NOTIFICATION_TYPES.EXAM_COMPLETED,
      title: '✅ Exam Completed',
      message: `${examTitle}: ${score}/${totalMarks} (${percentage}%)`,
      examTitle,
      score,
      totalMarks,
      percentage
    });
  }

  notifyExamPassed(examTitle, score, totalMarks) {
    const percentage = Math.round((score / totalMarks) * 100);
    return this.addNotification({
      type: NOTIFICATION_TYPES.EXAM_PASSED,
      title: '🎉 Exam Passed',
      message: `Congratulations! You passed ${examTitle} with ${percentage}%`,
      examTitle,
      score,
      totalMarks,
      percentage
    });
  }

  notifyExamFailed(examTitle, score, totalMarks) {
    const percentage = Math.round((score / totalMarks) * 100);
    return this.addNotification({
      type: NOTIFICATION_TYPES.EXAM_FAILED,
      title: '❌ Exam Failed',
      message: `You scored ${percentage}% in ${examTitle}. Try again!`,
      examTitle,
      score,
      totalMarks,
      percentage
    });
  }

  notifyViolationDetected(violationType) {
    return this.addNotification({
      type: NOTIFICATION_TYPES.VIOLATION_DETECTED,
      title: '⚠️ Violation Detected',
      message: `${violationType} detected during exam`,
      violationType
    });
  }

  notifySystemAlert(message) {
    return this.addNotification({
      type: NOTIFICATION_TYPES.SYSTEM_ALERT,
      title: '🔔 System Alert',
      message
    });
  }
}

// Export singleton instance
export const notificationService = new NotificationService();

// Export hook for React
export function useNotifications() {
  const [notifications, setNotifications] = React.useState(notificationService.notifications);
  const [unreadCount, setUnreadCount] = React.useState(notificationService.getUnreadCount());

  React.useEffect(() => {
    const unsubscribe = notificationService.subscribe((updatedNotifications) => {
      setNotifications(updatedNotifications);
      setUnreadCount(notificationService.getUnreadCount());
    });

    return unsubscribe;
  }, []);

  return {
    notifications,
    unreadCount,
    addNotification: (data) => notificationService.addNotification(data),
    markAsRead: (id) => notificationService.markAsRead(id),
    markAllAsRead: () => notificationService.markAllAsRead(),
    deleteNotification: (id) => notificationService.deleteNotification(id),
    clearAll: () => notificationService.clearAll(),
    preferences: notificationService.preferences,
    updatePreferences: (prefs) => notificationService.updatePreferences(prefs)
  };
}
