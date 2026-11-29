package com.klu.authservice.service;

import java.time.LocalDateTime;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.klu.authservice.model.RefreshToken;
import com.klu.authservice.repository.RefreshTokenRepository;

@Service
public class RefreshTokenService {

    private static final long REFRESH_EXPIRY_DAYS = 7;

    @Autowired
    private RefreshTokenRepository refreshTokenRepository;

    @Transactional
    public RefreshToken createRefreshToken(String username) {
        // Revoke any existing tokens for this user
        refreshTokenRepository.deleteByUsername(username);

        RefreshToken token = new RefreshToken();
        token.setToken(UUID.randomUUID().toString());
        token.setUsername(username);
        token.setExpiresAt(LocalDateTime.now().plusDays(REFRESH_EXPIRY_DAYS));
        token.setRevoked(false);
        return refreshTokenRepository.save(token);
    }

    public RefreshToken validateRefreshToken(String token) {
        RefreshToken rt = refreshTokenRepository.findByToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid refresh token."));
        if (rt.isRevoked()) {
			throw new RuntimeException("Refresh token has been revoked.");
		}
        if (LocalDateTime.now().isAfter(rt.getExpiresAt())) {
            rt.setRevoked(true);
            refreshTokenRepository.save(rt);
            throw new RuntimeException("Refresh token has expired. Please login again.");
        }
        return rt;
    }

    @Transactional
    public void revokeToken(String token) {
        refreshTokenRepository.findByToken(token).ifPresent(rt -> {
            rt.setRevoked(true);
            refreshTokenRepository.save(rt);
        });
    }
}
