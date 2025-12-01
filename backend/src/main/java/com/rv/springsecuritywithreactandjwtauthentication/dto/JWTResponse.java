package com.rv.springsecuritywithreactandjwtauthentication.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class JWTResponse {
	private String message;
	private String username;
	private String email;
	private String fullName;
	private String token;
}