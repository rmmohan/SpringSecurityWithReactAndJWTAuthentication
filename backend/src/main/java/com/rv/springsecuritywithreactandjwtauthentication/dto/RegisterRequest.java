package com.rv.springsecuritywithreactandjwtauthentication.dto;

public record RegisterRequest(String firstName, String lastName, String username, String email, String password) {}