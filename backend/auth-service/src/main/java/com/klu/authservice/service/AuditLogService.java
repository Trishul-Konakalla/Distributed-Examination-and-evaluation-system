package com.klu.authservice.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.klu.authservice.model.AuditLog;
import com.klu.authservice.repository.AuditLogRepository;

@Service
public class AuditLogService {

    @Autowired
    private AuditLogRepository auditLogRepository;

    public void logActivity(String username, String action, String details, String ipAddress) {
        AuditLog log = new AuditLog();
        log.setUsername(username);
        log.setAction(action);
        log.setDetails(details);
        log.setIpAddress(ipAddress);
        log.setTimestamp(LocalDateTime.now());
        auditLogRepository.save(log);
    }

    public List<AuditLog> getActivityByUser(String username) {
        return auditLogRepository.findByUsername(username);
    }

    public List<AuditLog> getActivityByDateRange(LocalDateTime start, LocalDateTime end) {
        return auditLogRepository.findByTimestampBetween(start, end);
    }

    public List<AuditLog> getRecentActivity(int limit) {
        List<AuditLog> allActivity = auditLogRepository.findRecentActivity();
        // Return only the first 'limit' records
        return allActivity.size() > limit ? allActivity.subList(0, limit) : allActivity;
    }
}
