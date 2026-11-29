package com.klu.examservice.service;

import com.klu.examservice.model.Exam;
import com.klu.examservice.model.ExamSession;
import com.klu.examservice.repository.ExamRepository;
import com.klu.examservice.repository.ExamSessionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ExamSessionService {

    @Autowired
    private ExamSessionRepository sessionRepository;

    @Autowired
    private ExamRepository examRepository;

    public ExamSession startSession(Long examId, String username) {
        // Prevent duplicate active sessions
        Optional<ExamSession> existing = sessionRepository
                .findByExamIdAndStudentUsernameAndStatus(examId, username, "STARTED");
        if (existing.isPresent()) {
            return existing.get();
        }

        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new RuntimeException("Exam not found: " + examId));

        ExamSession session = new ExamSession();
        session.setExamId(examId);
        session.setStudentUsername(username);
        session.setExpiresAt(LocalDateTime.now().plusMinutes(exam.getDurationMinutes()));
        return sessionRepository.save(session);
    }

    public ExamSession getSessionStatus(Long sessionId) {
        ExamSession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found: " + sessionId));

        // Auto-expire if time is up
        if ("STARTED".equals(session.getStatus()) &&
                LocalDateTime.now().isAfter(session.getExpiresAt())) {
            session.setStatus("EXPIRED");
            sessionRepository.save(session);
        }
        return session;
    }

    public ExamSession submitSession(Long sessionId) {
        ExamSession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found: " + sessionId));

        if ("EXPIRED".equals(session.getStatus())) {
            throw new RuntimeException("Session has expired. Submission not allowed.");
        }
        if ("SUBMITTED".equals(session.getStatus())) {
            throw new RuntimeException("Session already submitted.");
        }

        session.setStatus("SUBMITTED");
        session.setSubmittedAt(LocalDateTime.now());
        return sessionRepository.save(session);
    }

    public List<ExamSession> getSessionsByStudent(String username) {
        return sessionRepository.findByStudentUsername(username);
    }

    public List<ExamSession> getSessionsByExam(Long examId) {
        return sessionRepository.findByExamId(examId);
    }
}
