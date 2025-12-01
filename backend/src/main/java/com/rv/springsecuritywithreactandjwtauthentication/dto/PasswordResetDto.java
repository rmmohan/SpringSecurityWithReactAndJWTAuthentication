package com.rv.springsecuritywithreactandjwtauthentication.dto;

import lombok.Data;

@Data
public class PasswordResetDto {
	private String password;
	private String confirmPassword;
}