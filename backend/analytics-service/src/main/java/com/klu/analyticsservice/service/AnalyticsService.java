package com.klu.analyticsservice.service;

import com.klu.analyticsservice.client.EvaluationClient;
import com.klu.analyticsservice.client.ExamClient;
import com.klu.analyticsservice.dto.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    @Autowired
    private EvaluationClient evaluationClient;

    @Autowired
    private ExamClient examClient;

    public StudentDashboardDTO getStudentDashboard(String username) {
        List<EvaluationDTO> evals = evaluationClient.getByStudent(username);
        long passed = evals.stream().filter(e -> "PASSED".equals(e.getStatus())).count();
        long failed = evals.stream().filter(e -> "FAILED".equals(e.getStatus())).count();
        double avg = evals.stream()
                .filter(e -> e.getScoreObtained() != null && e.getTotalMarks() != null && e.getTotalMarks() > 0)
                .mapToDouble(e -> (double) e.getScoreObtained() / e.getTotalMarks() * 100)
                .average().orElse(0.0);
        List<EvaluationDTO> recent = evals.stream()
                .sorted((a, b) -> Long.compare(b.getId(), a.getId()))
                .limit(5).collect(Collectors.toList());
        return new StudentDashboardDTO(username, evals.size(), passed, failed,
                Math.round(avg * 100.0) / 100.0, recent);
    }

    public ExamAnalyticsDTO getExamAnalytics(Long examId) {
        List<EvaluationDTO> evals = evaluationClient.getByExam(examId);
        ExamDTO exam = examClient.getExamById(examId);

        long passed = evals.stream().filter(e -> "PASSED".equals(e.getStatus())).count();
        long failed = evals.stream().filter(e -> "FAILED".equals(e.getStatus())).count();
        double avg = evals.stream()
                .filter(e -> e.getScoreObtained() != null)
                .mapToInt(EvaluationDTO::getScoreObtained)
                .average().orElse(0.0);
        int highest = evals.stream()
                .filter(e -> e.getScoreObtained() != null)
                .mapToInt(EvaluationDTO::getScoreObtained)
                .max().orElse(0);
        int lowest = evals.stream()
                .filter(e -> e.getScoreObtained() != null)
                .mapToInt(EvaluationDTO::getScoreObtained)
                .min().orElse(0);
        double passRate = evals.isEmpty() ? 0.0 : (double) passed / evals.size() * 100;

        return new ExamAnalyticsDTO(examId, exam.getTitle(), evals.size(),
                passed, failed, Math.round(avg * 100.0) / 100.0,
                Math.round(passRate * 100.0) / 100.0, highest, lowest);
    }

    public Map<String, Object> getPlatformSummary() {
        List<EvaluationDTO> allEvals = evaluationClient.getAllEvaluations();
        List<ExamDTO> allExams = examClient.getAllExams();

        long totalPassed = allEvals.stream().filter(e -> "PASSED".equals(e.getStatus())).count();
        long totalFailed = allEvals.stream().filter(e -> "FAILED".equals(e.getStatus())).count();
        double overallAvg = allEvals.stream()
                .filter(e -> e.getScoreObtained() != null && e.getTotalMarks() != null && e.getTotalMarks() > 0)
                .mapToDouble(e -> (double) e.getScoreObtained() / e.getTotalMarks() * 100)
                .average().orElse(0.0);

        long uniqueStudents = allEvals.stream()
                .map(EvaluationDTO::getStudentUsername)
                .distinct().count();

        return Map.of(
                "totalExams", allExams.size(),
                "totalSubmissions", allEvals.size(),
                "totalPassed", totalPassed,
                "totalFailed", totalFailed,
                "overallPassRate", Math.round(overallAvg * 100.0) / 100.0,
                "uniqueStudents", uniqueStudents
        );
    }
}
