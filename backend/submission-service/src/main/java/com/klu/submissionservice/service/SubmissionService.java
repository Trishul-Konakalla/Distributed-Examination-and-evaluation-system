package com.klu.submissionservice.service;

import com.klu.submissionservice.model.Submission;
import com.klu.submissionservice.repository.SubmissionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SubmissionService {

    @Autowired
    private SubmissionRepository submissionRepository;

    public List<Submission> getAllSubmissions() {
        return submissionRepository.findAll();
    }

    public Optional<Submission> getSubmissionById(Long id) {
        return submissionRepository.findById(id);
    }

    public List<Submission> getSubmissionsByStudent(String username) {
        return submissionRepository.findByStudentUsername(username);
    }

    public List<Submission> getSubmissionsByExam(Long examId) {
        return submissionRepository.findByExamId(examId);
    }

    public Submission createSubmission(Submission submission) {
        return submissionRepository.save(submission);
    }

    public Optional<Submission> updateSubmission(Long id, Submission updated) {
        return submissionRepository.findById(id).map(existing -> {
            existing.setExamId(updated.getExamId());
            existing.setStudentUsername(updated.getStudentUsername());
            existing.setAnswersJson(updated.getAnswersJson());
            return submissionRepository.save(existing);
        });
    }

    public boolean deleteSubmission(Long id) {
        if (!submissionRepository.existsById(id)) return false;
        submissionRepository.deleteById(id);
        return true;
    }
}
