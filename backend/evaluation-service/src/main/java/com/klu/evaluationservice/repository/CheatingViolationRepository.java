package com.klu.evaluationservice.repository;

import com.klu.evaluationservice.model.CheatingViolation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CheatingViolationRepository extends JpaRepository<CheatingViolation, Long> {
    List<CheatingViolation> findBySessionId(Long sessionId);
    List<CheatingViolation> findByUsername(String username);
}
