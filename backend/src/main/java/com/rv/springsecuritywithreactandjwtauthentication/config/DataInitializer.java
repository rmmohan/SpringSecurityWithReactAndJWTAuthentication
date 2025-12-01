package com.rv.springsecuritywithreactandjwtauthentication.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.rv.springsecuritywithreactandjwtauthentication.model.Role;
import com.rv.springsecuritywithreactandjwtauthentication.model.User;
import com.rv.springsecuritywithreactandjwtauthentication.repository.RoleRepository;
import com.rv.springsecuritywithreactandjwtauthentication.repository.UserRepository;

import lombok.AllArgsConstructor;

@Component
@AllArgsConstructor
public class DataInitializer implements CommandLineRunner {

	private final RoleRepository roleRepository;
	private final UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {
		if (!userRepository.findByUsername("admin").isPresent()) {
	        User user = User.getInstance()
					.firstName("Admin")
					.lastName("")
	                .username("admin")
	                .password("admin123")
	                .email("admin@company.com")
	                .build();
	
			Role userRole = roleRepository.findByName("ROLE_ADMIN").orElseGet(() -> {
			    Role r = new Role(); r.setName("ROLE_ADMIN"); return roleRepository.save(r);
			});
			user.getRoles().add(userRole);
			
			userRepository.save(user);
		}
    }
}