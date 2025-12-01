package com.rv.springsecuritywithreactandjwtauthentication.service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Optional;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.rv.springsecuritywithreactandjwtauthentication.dto.RegisterRequest;
import com.rv.springsecuritywithreactandjwtauthentication.model.PasswordResetToken;
import com.rv.springsecuritywithreactandjwtauthentication.model.Role;
import com.rv.springsecuritywithreactandjwtauthentication.model.User;
import com.rv.springsecuritywithreactandjwtauthentication.repository.PasswordResetTokenRepository;
import com.rv.springsecuritywithreactandjwtauthentication.repository.RoleRepository;
import com.rv.springsecuritywithreactandjwtauthentication.repository.UserRepository;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordResetTokenRepository tokenRepository;

    public UserService(UserRepository userRepository,
                       RoleRepository roleRepository,
                       PasswordResetTokenRepository tokenRepository) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.tokenRepository = tokenRepository;
    }

    @Transactional
    public User registerNewUser(RegisterRequest userRegistrationDto) {
        if (userRepository.findByUsername(userRegistrationDto.username()).isPresent()) {
            throw new IllegalArgumentException("Username already taken");
        }
        if (userRepository.findByEmail(userRegistrationDto.email()).isPresent()) {
            throw new IllegalArgumentException("Email already registered");
        }
        User user = User.getInstance()
        				.firstName(userRegistrationDto.firstName())
        				.lastName(userRegistrationDto.lastName())
                        .username(userRegistrationDto.username())
                        .password(userRegistrationDto.password())
                        .email(userRegistrationDto.email())
                        .build();

        Role userRole = roleRepository.findByName("ROLE_USER").orElseGet(() -> {
            Role r = new Role(); r.setName("ROLE_USER"); return roleRepository.save(r);
        });
        user.getRoles().add(userRole);

        return userRepository.save(user);
    }

    public Optional<User> findByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    public Optional<User> findById(Long id) {
        return userRepository.findById(id);
    }

    @Transactional
    public User updateUser(Long id, String email, String rawPassword) {
        User user = userRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Not found"));
        if (email != null && !email.isBlank()) user.setEmail(email);
        if (rawPassword != null && !rawPassword.isBlank()) user.changePassword(rawPassword);
        return userRepository.save(user);
    }

    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }

    // Forgot password flow
    @Transactional
    public String createPasswordResetTokenForUser(User user, int validMinutes) {
        String token = UUID.randomUUID().toString();
        PasswordResetToken prt = new PasswordResetToken();
        prt.setUser(user);
        prt.setToken(token);
        prt.setExpiry(Instant.now().plus(validMinutes, ChronoUnit.MINUTES));
        prt.setUsed(false);
        tokenRepository.save(prt);
        return token;
    }

    @Transactional
    public void resetPassword(String token, String newRawPassword) {
        PasswordResetToken prt = tokenRepository.findByToken(token)
                .orElseThrow(() -> new IllegalArgumentException("Invalid token"));
        if (prt.isUsed() || prt.getExpiry().isBefore(Instant.now())) {
            throw new IllegalArgumentException("Token expired or already used");
        }
        User user = prt.getUser();
        user.changePassword(newRawPassword);
        prt.setUsed(true);
        userRepository.save(user);
        tokenRepository.save(prt);
    }
}