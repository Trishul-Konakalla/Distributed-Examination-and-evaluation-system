import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import ExamList from './pages/ExamList';
import TakeExam from './pages/TakeExam';
import StudentDashboard from './pages/StudentDashboard';
import CodingSubmission from './pages/CodingSubmission';
import NotificationCenter from './pages/NotificationCenter';
import ManageExams from './pages/admin/ManageExams';
import QuestionBank from './pages/admin/QuestionBank';
import Submissions from './pages/admin/Submissions';
import Analytics from './pages/admin/Analytics';
import FacultyAudit from './pages/admin/FacultyAudit';

function ProtectedRoute({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
}

function App() {
  const { user } = useAuth();

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={user ? <Navigate to={user.role === 'ADMIN' ? '/admin/exams' : '/exams'} /> : <Navigate to="/login" />} />
        
        {/* Student Routes */}
        <Route path="/exams" element={<ProtectedRoute role="STUDENT"><ExamList /></ProtectedRoute>} />
        <Route path="/exam/:examId/session/:sessionId" element={<ProtectedRoute role="STUDENT"><TakeExam /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute role="STUDENT"><StudentDashboard /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><NotificationCenter /></ProtectedRoute>} />
        <Route path="/coding" element={<ProtectedRoute role="STUDENT"><CodingSubmission /></ProtectedRoute>} />
        
        {/* Admin Routes */}
        <Route path="/admin/exams" element={<ProtectedRoute role="ADMIN"><ManageExams /></ProtectedRoute>} />
        <Route path="/admin/question-bank" element={<ProtectedRoute role="ADMIN"><QuestionBank /></ProtectedRoute>} />
        <Route path="/admin/submissions" element={<ProtectedRoute role="ADMIN"><Submissions /></ProtectedRoute>} />
        <Route path="/admin/analytics" element={<ProtectedRoute role="ADMIN"><Analytics /></ProtectedRoute>} />
        <Route path="/admin/audit" element={<ProtectedRoute role="ADMIN"><FacultyAudit /></ProtectedRoute>} />
      </Routes>
    </>
  );
}

export default function Root() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  );
}
