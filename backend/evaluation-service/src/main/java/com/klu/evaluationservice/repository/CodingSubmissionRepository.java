package com.klu.evaluationservice.repository;

import com.klu.evaluationservice.model.CodingSubmission;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CodingSubmissionRepository extends JpaRepository<CodingSubmission, Long> {
    List<CodingSubmission> findByStudentUsername(String username);
    List<CodingSubmission> findByExamId(Long examId);
}
