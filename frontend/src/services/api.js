import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:8080' });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (res) => res,
  async (err) => {
    if (err.response?.status === 401) {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        try {
          const res = await axios.post('http://localhost:8080/api/auth/refresh', { refreshToken });
          localStorage.setItem('token', res.data.token);
          err.config.headers.Authorization = `Bearer ${res.data.token}`;
          return axios(err.config);
        } catch {
          localStorage.clear();
          window.location.href = '/login';
        }
      }
    }
    if (err.response?.status === 403) {
      err.message = 'Access Denied: You do not have permission to perform this action';
    }
    return Promise.reject(err);
  }
);

// Auth
export const login = (data) => API.post('/api/auth/login', data);
export const register = (data) => API.post('/api/auth/register', data);
export const logout = (refreshToken) => API.post('/api/auth/logout', { refreshToken });

// Exams
export const getExams = () => API.get('/api/exams');
export const getExamById = (id) => API.get(`/api/exams/${id}`);
export const createExam = (data) => API.post('/api/exams', data);
export const updateExam = (id, data) => API.put(`/api/exams/${id}`, data);
export const deleteExam = (id) => API.delete(`/api/exams/${id}`);

// Questions
export const getQuestions = (examId) => API.get(`/api/exams/${examId}/questions`);
export const addQuestion = (examId, data) => API.post(`/api/exams/${examId}/questions`, data);
export const deleteQuestion = (qId) => API.delete(`/api/exams/questions/${qId}`);

// Question Bank
export const getQuestionBank = () => API.get('/api/question-bank');
export const getQuestionBankBySubject = (subject) => API.get(`/api/question-bank/subject/${subject}`);
export const addToQuestionBank = (data) => API.post('/api/question-bank', data);
export const deleteFromQuestionBank = (id) => API.delete(`/api/question-bank/${id}`);

// Exam Sessions
export const startSession = (examId) => API.post(`/api/sessions/start?examId=${examId}`);
export const getSession = (sessionId) => API.get(`/api/sessions/${sessionId}`);
export const submitSession = (sessionId) => API.post(`/api/sessions/${sessionId}/submit`);
export const getMySessionHistory = (username) => API.get(`/api/sessions/student/${username}`);

// Submissions
export const submitAnswers = (data) => API.post('/api/submissions', data);
export const getSubmissionsByStudent = (username) => API.get(`/api/submissions/student/${username}`);
export const getAllSubmissions = () => API.get('/api/submissions');

// Evaluations
export const autoEvaluate = (data) => API.post('/api/evaluations/auto-evaluate', data);
export const getEvaluationsByStudent = (username) => API.get(`/api/evaluations/student/${username}`);
export const getAllEvaluations = () => API.get('/api/evaluations');

// Coding Evaluation
export const submitCode = (data) => API.post('/api/coding/evaluate', data);
export const getCodingByStudent = (username) => API.get(`/api/coding/student/${username}`);

// Analytics
export const getStudentDashboard = (username) => API.get(`/api/analytics/dashboard/${username}`);
export const getExamAnalytics = (examId) => API.get(`/api/analytics/exam/${examId}`);
export const getPlatformSummary = () => API.get('/api/analytics/summary');

// Anti-Cheat & Audit
export const getViolations = () => API.get('/api/anti-cheat/violations');
export const getFlaggedStudents = () => API.get('/api/anti-cheat/flagged-students');
export const getAuditLogs = () => API.get('/api/audit/logs');
export const getStudentViolations = (username) => API.get(`/api/anti-cheat/violations/student/${username}`);
