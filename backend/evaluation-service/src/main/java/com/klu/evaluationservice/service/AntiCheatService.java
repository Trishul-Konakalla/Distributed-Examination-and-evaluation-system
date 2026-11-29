package com.klu.evaluationservice.service;

import com.klu.evaluationservice.model.CheatingViolation;
import com.klu.evaluationservice.repository.CheatingViolationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class AntiCheatService {

    @Autowired
    private CheatingViolationRepository violationRepository;

    public void recordViolation(Long sessionId, String username, String violationType, String details) {
        CheatingViolation violation = new CheatingViolation();
        violation.setSessionId(sessionId);
        violation.setUsername(username);
        violation.setViolationType(violationType);
        violation.setDetails(details);
        violation.setTimestamp(LocalDateTime.now());
        violation.setSeverity(calculateSeverity(violationType));
        violationRepository.save(violation);
    }

    public List<CheatingViolation> getViolationsBySession(Long sessionId) {
        return violationRepository.findBySessionId(sessionId);
    }

    public List<CheatingViolation> getViolationsByStudent(String username) {
        return violationRepository.findByUsername(username);
    }

    public boolean isStudentFlagged(String username) {
        List<CheatingViolation> violations = violationRepository.findByUsername(username);
        return violations.stream().filter(v -> "CRITICAL".equals(v.getSeverity())).count() >= 3;
    }

    private String calculateSeverity(String violationType) {
        return switch (violationType) {
            case "TAB_SWITCH" -> "HIGH";
            case "COPY_PASTE" -> "CRITICAL";
            case "RIGHT_CLICK" -> "MEDIUM";
            case "WINDOW_BLUR" -> "HIGH";
            case "SCREEN_SHARE" -> "CRITICAL";
            case "EXTERNAL_TOOL" -> "CRITICAL";
            default -> "LOW";
        };
    }
}
