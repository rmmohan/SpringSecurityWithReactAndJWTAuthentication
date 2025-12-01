package com.rv.springsecuritywithreactandjwtauthentication.dto;

public record LoginRequest(String username, String password, boolean rememberMe) {

}
