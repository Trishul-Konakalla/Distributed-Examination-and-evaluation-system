package com.klu.evaluationservice.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.klu.evaluationservice.client.SubmissionClient;
import com.klu.evaluationservice.dto.SubmissionDTO;
import com.klu.evaluationservice.model.Evaluation;
import com.klu.evaluationservice.repository.EvaluationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class EvaluationService {

    @Autowired
    private EvaluationRepository evaluationRepository;

    @Autowired
    private SubmissionClient submissionClient; // Feign inter-service call

    private final ObjectMapper objectMapper = new ObjectMapper();

    // ─── Basic CRUD ──────────────────────────────────

    public List<Evaluation> getAllEvaluations() {
        return evaluationRepository.findAll();
    }

    public Optional<Evaluation> getEvaluationById(Long id) {
        return evaluationRepository.findById(id);
    }

    public Optional<Evaluation> getBySubmissionId(Long submissionId) {
        return evaluationRepository.findBySubmissionId(submissionId);
    }

    public List<Evaluation> getByStudent(String username) {
        return evaluationRepository.findByStudentUsername(username);
    }

    public List<Evaluation> getByExam(Long examId) {
        return evaluationRepository.findByExamId(examId);
    }

    public Evaluation createManualEvaluation(Evaluation evaluation) {
        return evaluationRepository.save(evaluation);
    }

    public Optional<Evaluation> updateEvaluation(Long id, Evaluation updated) {
        return evaluationRepository.findById(id).map(existing -> {
            existing.setScoreObtained(updated.getScoreObtained());
            existing.setTotalMarks(updated.getTotalMarks());
            existing.setStatus(updated.getStatus());
            existing.setFeedback(updated.getFeedback());
            return evaluationRepository.save(existing);
        });
    }

    public boolean deleteEvaluation(Long id) {
        if (!evaluationRepository.existsById(id)) return false;
        evaluationRepository.deleteById(id);
        return true;
    }

    // ─── Auto-Evaluate (Inter-Service) ───────────────

    /**
     * AUTO-EVALUATE: Fetches the submission from submission-service via Feign,
     * then evaluates answers against the correct answers map provided.
     *
     * HOW IT WORKS:
     * 1. Call submission-service via Feign to get submission details
     * 2. Parse answersJson from submission: {"questionId":"chosenAnswer"}
     * 3. Compare with correctAnswers map provided: {"questionId":"correctAnswer"}
     * 4. Calculate score, determine PASSED/FAILED, save Evaluation
     *
     * @param submissionId The submission to evaluate
     * @param correctAnswers Map of questionId -> correct answer letter (A/B/C/D)
     * @param totalMarks Total marks for the exam
     * @param passingMarks Minimum marks to pass
     */
    public Evaluation autoEvaluate(Long submissionId,
                                    Map<String, String> correctAnswers,
                                    int totalMarks,
                                    int passingMarks) {
        // Step 1: Fetch submission from submission-service (inter-service call via Feign)
        SubmissionDTO submission = submissionClient.getSubmissionById(submissionId);

        // Step 2: Parse student answers from JSON string
        Map<String, String> studentAnswers;
        try {
            studentAnswers = objectMapper.readValue(
                    submission.getAnswersJson(),
                    new TypeReference<Map<String, String>>() {}
            );
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse answers JSON: " + e.getMessage());
        }

        // Step 3: Calculate score
        int score = 0;
        for (Map.Entry<String, String> entry : correctAnswers.entrySet()) {
            String questionId = entry.getKey();
            String correct = entry.getValue();
            String studentAnswer = studentAnswers.get(questionId);
            if (correct != null && correct.equalsIgnoreCase(studentAnswer)) {
                score++;
            }
        }

        // Step 4: Determine pass/fail
        String status = score >= passingMarks ? "PASSED" : "FAILED";
        String feedback = "Score: " + score + "/" + totalMarks + " — " + status +
                ". Answered " + studentAnswers.size() + " out of " + correctAnswers.size() + " questions.";

        // Step 5: Save and return evaluation
        Evaluation evaluation = new Evaluation();
        evaluation.setSubmissionId(submissionId);
        evaluation.setExamId(submission.getExamId());
        evaluation.setStudentUsername(submission.getStudentUsername());
        evaluation.setScoreObtained(score);
        evaluation.setTotalMarks(totalMarks);
        evaluation.setStatus(status);
        evaluation.setFeedback(feedback);

        return evaluationRepository.save(evaluation);
    }
}
