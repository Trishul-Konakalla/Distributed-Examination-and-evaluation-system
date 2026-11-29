package com.klu.examservice.service;

import com.klu.examservice.model.QuestionBank;
import com.klu.examservice.repository.QuestionBankRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class QuestionBankService {

    @Autowired
    private QuestionBankRepository questionBankRepository;

    public List<QuestionBank> getAll() {
        return questionBankRepository.findAll();
    }

    public Optional<QuestionBank> getById(Long id) {
        return questionBankRepository.findById(id);
    }

    public List<QuestionBank> getBySubject(String subject) {
        return questionBankRepository.findBySubject(subject);
    }

    public List<QuestionBank> getBySubjectAndDifficulty(String subject, String difficulty) {
        return questionBankRepository.findBySubjectAndDifficulty(subject, difficulty);
    }

    public List<QuestionBank> getByTopic(String topic) {
        return questionBankRepository.findByTopic(topic);
    }

    public QuestionBank create(QuestionBank q) {
        return questionBankRepository.save(q);
    }

    public Optional<QuestionBank> update(Long id, QuestionBank updated) {
        return questionBankRepository.findById(id).map(existing -> {
            existing.setSubject(updated.getSubject());
            existing.setTopic(updated.getTopic());
            existing.setDifficulty(updated.getDifficulty());
            existing.setQuestionText(updated.getQuestionText());
            existing.setOptionA(updated.getOptionA());
            existing.setOptionB(updated.getOptionB());
            existing.setOptionC(updated.getOptionC());
            existing.setOptionD(updated.getOptionD());
            existing.setCorrectAnswer(updated.getCorrectAnswer());
            existing.setMarks(updated.getMarks());
            return questionBankRepository.save(existing);
        });
    }

    public boolean delete(Long id) {
        if (!questionBankRepository.existsById(id)) return false;
        questionBankRepository.deleteById(id);
        return true;
    }
}
