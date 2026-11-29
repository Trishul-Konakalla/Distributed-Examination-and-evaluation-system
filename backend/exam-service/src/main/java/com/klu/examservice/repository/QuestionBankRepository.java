package com.klu.examservice.repository;

import com.klu.examservice.model.QuestionBank;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuestionBankRepository extends JpaRepository<QuestionBank, Long> {
    List<QuestionBank> findBySubject(String subject);
    List<QuestionBank> findBySubjectAndDifficulty(String subject, String difficulty);
    List<QuestionBank> findByTopic(String topic);
}
