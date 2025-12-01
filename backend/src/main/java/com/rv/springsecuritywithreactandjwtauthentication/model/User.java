package com.rv.springsecuritywithreactandjwtauthentication.model;

import java.util.HashSet;
import java.util.Set;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.Table;
import lombok.Getter;

@Entity
@Getter
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String firstName;

    @Column(nullable = false)
    private String lastName;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = false)
    private String password;

    @Column(unique = true, nullable = false)
    private String email;

    private boolean enabled = true;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "user_roles",
            joinColumns = @JoinColumn(name = "user_id"),
            inverseJoinColumns = @JoinColumn(name = "role_id"))
    private Set<Role> roles = new HashSet<>();

    protected User() {} // for JPA only

    private User(String firstName, String lastName, String username, String encodedPassword, String email) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.username = username;
        this.password = encodedPassword;
        this.email = email;
    }

    public static class Builder {
        private static final PasswordEncoder encoder = new BCryptPasswordEncoder();

        private String firstName;
        private String lastName;
        private String username;
        private String encodedPassword;
        private String email;

        public Builder firstName(String firstName) {
            this.firstName = firstName;
            return this;
        }

        public Builder lastName(String lastName) {
            this.lastName = lastName;
            return this;
        }

        public Builder username(String username) {
            this.username = username;
            return this;
        }

        // 🔒 raw password accepted, encoded internally
        public Builder password(String rawPassword) {
            if (rawPassword == null || rawPassword.isBlank()) {
                throw new IllegalArgumentException("Password cannot be blank");
            }
            this.encodedPassword = encoder.encode(rawPassword);
            return this;
        }

        public Builder email(String email) {
            this.email = email;
            return this;
        }

        public User build() {
            if (username == null || encodedPassword == null) {
                throw new IllegalStateException("Username and password are required");
            }
            if (email == null) {
                throw new IllegalStateException("Email is not valid");
            }
            return new User(firstName, lastName, username, encodedPassword, email);
        }
    }

    public void changePassword(String rawPassword) {
        PasswordEncoder encoder = new BCryptPasswordEncoder();
        this.password = encoder.encode(rawPassword);
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public static Builder getInstance() {
        return new Builder();
    }
}