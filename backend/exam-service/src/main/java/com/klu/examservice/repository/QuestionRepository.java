package com.klu.examservice.repository;

import com.klu.examservice.model.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuestionRepository extends JpaRepository<Question, Long> {

    // Get all questions for a specific exam
    List<Question> findByExamId(Long examId);

    // Count questions for an exam (useful for scoring)
    long countByExamId(Long examId);

    // Delete all questions when an exam is deleted
    void deleteByExamId(Long examId);
}
