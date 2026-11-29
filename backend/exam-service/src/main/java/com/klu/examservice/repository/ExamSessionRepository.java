package com.klu.examservice.repository;

import com.klu.examservice.model.ExamSession;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ExamSessionRepository extends JpaRepository<ExamSession, Long> {
    Optional<ExamSession> findByExamIdAndStudentUsernameAndStatus(Long examId, String username, String status);
    List<ExamSession> findByStudentUsername(String username);
    List<ExamSession> findByExamId(Long examId);
}
