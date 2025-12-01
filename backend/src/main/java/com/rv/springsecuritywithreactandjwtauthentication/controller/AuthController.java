package com.rv.springsecuritywithreactandjwtauthentication.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.rv.springsecuritywithreactandjwtauthentication.config.CustomUserDetails;
import com.rv.springsecuritywithreactandjwtauthentication.config.JwtUtils;
import com.rv.springsecuritywithreactandjwtauthentication.dto.AuthResponse;
import com.rv.springsecuritywithreactandjwtauthentication.dto.JWTResponse;
import com.rv.springsecuritywithreactandjwtauthentication.dto.LoginRequest;
import com.rv.springsecuritywithreactandjwtauthentication.dto.RegisterRequest;
import com.rv.springsecuritywithreactandjwtauthentication.service.UserService;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;

@RestController
@AllArgsConstructor
@RequestMapping("/api/auth")
public class AuthController {
	
	private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;
	private final UserService userService;
	private final UserDetailsService userDetailsService;

	@PostMapping("/register")
	public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest registerRequest) {
        if (!StringUtils.hasText(registerRequest.username()) || !StringUtils.hasText(registerRequest.password()) || !StringUtils.hasText(registerRequest.email())) {
            return ResponseEntity.badRequest().body(new AuthResponse("username/password/email required"));
        }

        try {
        	userService.registerNewUser(registerRequest);
        } catch (Exception e) {
			return ResponseEntity.badRequest().body(new AuthResponse(e.getMessage()));
		}

        return ResponseEntity.ok(new AuthResponse("Registration successful"));
	}

	@PostMapping("/login")
    public ResponseEntity<JWTResponse> processLogin(@RequestBody LoginRequest loginRequest, HttpServletResponse response) throws Exception {
        try {
            // 1. Authenticate user credentials
            authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.username(), loginRequest.password())
            );

            // 2. Load UserDetails and generate token
            final CustomUserDetails userDetails = (CustomUserDetails) userDetailsService.loadUserByUsername(loginRequest.username());
            final String jwt = jwtUtils.generateToken(userDetails);
            
            // 3. Return the token in the JSON body as well so SPA clients can easily read it if needed
            return ResponseEntity.ok(new JWTResponse("Login successful", userDetails.getUsername(), userDetails.getEmail(), userDetails.getFullName(), jwt)); 
            
        } catch (AuthenticationException e) {
            return ResponseEntity.badRequest().body(new JWTResponse(e.getMessage(), null, null, null, null));
        }
    }
}