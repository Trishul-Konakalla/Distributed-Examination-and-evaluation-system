package com.klu.evaluationservice.repository;

import com.klu.evaluationservice.model.Evaluation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EvaluationRepository extends JpaRepository<Evaluation, Long> {
    List<Evaluation> findByStudentUsername(String studentUsername);
    List<Evaluation> findByExamId(Long examId);
    Optional<Evaluation> findBySubmissionId(Long submissionId);
}