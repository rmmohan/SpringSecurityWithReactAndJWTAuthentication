package com.rv.springsecuritywithreactandjwtauthentication.dto;

import java.io.Serializable;

/**
 * DTO for {@link com.rv.springsecuritywithreactandjwtauthentication.model.User}
 */
public record SimpleResponse(String message) implements Serializable {
}