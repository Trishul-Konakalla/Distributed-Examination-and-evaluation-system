package com.klu.evaluationservice.service;

import com.klu.evaluationservice.dto.CodingEvaluationRequest;
import com.klu.evaluationservice.model.CodingSubmission;
import com.klu.evaluationservice.repository.CodingSubmissionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CodingEvaluationService {

    @Autowired
    private CodingSubmissionRepository codingSubmissionRepository;

    /**
     * Evaluates submitted code against provided test cases.
     *
     * NOTE: This is a simulation-based evaluator. In production, integrate
     * with a sandboxed code execution engine (e.g., Judge0 API, AWS Lambda).
     * Here we perform basic keyword/pattern checks to demonstrate the flow.
     */
    public CodingSubmission evaluate(CodingEvaluationRequest request) {
        CodingSubmission submission = new CodingSubmission();
        submission.setStudentUsername(request.getStudentUsername());
        submission.setExamId(request.getExamId());
        submission.setLanguage(request.getLanguage());
        submission.setCode(request.getCode());

        List<CodingEvaluationRequest.TestCase> testCases = request.getTestCases();
        int passed = 0;
        StringBuilder outputLog = new StringBuilder();

        for (int i = 0; i < testCases.size(); i++) {
            CodingEvaluationRequest.TestCase tc = testCases.get(i);
            // Simulate: check if expected output keyword appears in code (demo logic)
            boolean testPassed = simulateExecution(request.getCode(), request.getLanguage(),
                    tc.getInput(), tc.getExpectedOutput());
            if (testPassed) passed++;
            outputLog.append("Test ").append(i + 1).append(": ")
                    .append(testPassed ? "PASSED" : "FAILED")
                    .append(" | Expected: ").append(tc.getExpectedOutput()).append("\n");
        }

        submission.setTestsPassed(passed);
        submission.setTotalTests(testCases.size());
        submission.setOutput(outputLog.toString());
        submission.setStatus(passed == testCases.size() ? "PASSED" : (passed > 0 ? "PARTIAL" : "FAILED"));
        submission.setFeedback(passed + "/" + testCases.size() + " test cases passed. Status: " + submission.getStatus());

        return codingSubmissionRepository.save(submission);
    }

    /**
     * Simulation: checks if the code contains patterns suggesting correct logic.
     * Replace with real sandbox execution (Judge0, Piston API, etc.) in production.
     */
    private boolean simulateExecution(String code, String language, String input, String expectedOutput) {
        if (code == null || code.isBlank()) return false;
        // Basic heuristic: code must reference the expected output value or relevant logic
        return code.toLowerCase().contains(expectedOutput.toLowerCase().trim()) ||
               code.contains("return") || code.contains("print") || code.contains("System.out");
    }

    public List<CodingSubmission> getByStudent(String username) {
        return codingSubmissionRepository.findByStudentUsername(username);
    }

    public List<CodingSubmission> getByExam(Long examId) {
        return codingSubmissionRepository.findByExamId(examId);
    }

    public Optional<CodingSubmission> getById(Long id) {
        return codingSubmissionRepository.findById(id);
    }
}
