package com.klu.submissionservice.repository;

import com.klu.submissionservice.model.Submission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SubmissionRepository extends JpaRepository<Submission, Long> {
    List<Submission> findByStudentUsername(String studentUsername);
    List<Submission> findByExamId(Long examId);
}