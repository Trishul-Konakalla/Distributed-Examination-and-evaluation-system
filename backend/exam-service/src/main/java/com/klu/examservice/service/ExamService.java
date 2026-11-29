package com.klu.examservice.service;

import com.klu.examservice.model.Exam;
import com.klu.examservice.model.Question;
import com.klu.examservice.repository.ExamRepository;
import com.klu.examservice.repository.QuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class ExamService {

    @Autowired
    private ExamRepository examRepository;

    @Autowired
    private QuestionRepository questionRepository;

    // ─── EXAM CRUD ───────────────────────────────────

    public List<Exam> getAllExams() {
        return examRepository.findAll();
    }

    public Optional<Exam> getExamById(Long id) {
        return examRepository.findById(id);
    }

    public Exam createExam(Exam exam) {
        return examRepository.save(exam);
    }

    public Optional<Exam> updateExam(Long id, Exam updated) {
        return examRepository.findById(id).map(existing -> {
            existing.setTitle(updated.getTitle());
            existing.setSubject(updated.getSubject());
            existing.setDurationMinutes(updated.getDurationMinutes());
            existing.setTotalMarks(updated.getTotalMarks());
            return examRepository.save(existing);
        });
    }

    @Transactional
    public boolean deleteExam(Long id) {
        if (!examRepository.existsById(id)) return false;
        // Also remove all questions belonging to this exam
        questionRepository.deleteByExamId(id);
        examRepository.deleteById(id);
        return true;
    }

    // ─── QUESTION CRUD ───────────────────────────────

    public List<Question> getQuestionsByExam(Long examId) {
        return questionRepository.findByExamId(examId);
    }

    public Optional<Question> getQuestionById(Long id) {
        return questionRepository.findById(id);
    }

    public Question addQuestion(Question question) {
        return questionRepository.save(question);
    }

    public Optional<Question> updateQuestion(Long id, Question updated) {
        return questionRepository.findById(id).map(existing -> {
            existing.setQuestionText(updated.getQuestionText());
            existing.setOptionA(updated.getOptionA());
            existing.setOptionB(updated.getOptionB());
            existing.setOptionC(updated.getOptionC());
            existing.setOptionD(updated.getOptionD());
            existing.setCorrectAnswer(updated.getCorrectAnswer());
            existing.setMarks(updated.getMarks());
            return questionRepository.save(existing);
        });
    }

    public boolean deleteQuestion(Long id) {
        if (!questionRepository.existsById(id)) return false;
        questionRepository.deleteById(id);
        return true;
    }
}
