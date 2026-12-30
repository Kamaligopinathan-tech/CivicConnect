package com.civicconnect.backend.config;

import com.civicconnect.backend.entity.User;
import com.civicconnect.backend.repository.UserRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@Profile("dev")
public class AdminInitializer {

    @Value("${ADMIN_EMAIL:}")
    private String adminEmail;

    @Value("${ADMIN_PASSWORD:}")
    private String adminPassword;

    @Bean
    CommandLineRunner createAdmin(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            if (adminEmail.isBlank() || adminPassword.isBlank()) {
                System.out.println("Admin creation skipped: credentials not configured.");
                return;
            }

            if (!userRepository.existsByEmail(adminEmail)) {

                User admin = new User();

                admin.setName("CivicConnect Admin");
                admin.setEmail(adminEmail);
                admin.setPassword(
                    passwordEncoder.encode(adminPassword)
                );
                admin.setRole("ADMIN");

                userRepository.save(admin);

                System.out.println("Development ADMIN account created!");
            }
        };
    }
}