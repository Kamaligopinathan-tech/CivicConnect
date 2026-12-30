
package com.civicconnect.backend.service;

import com.civicconnect.backend.dto.RegisterRequest;
import com.civicconnect.backend.dto.UserResponse;
import com.civicconnect.backend.dto.LoginRequest;
import com.civicconnect.backend.dto.LoginResponse;
import com.civicconnect.backend.entity.User;
import com.civicconnect.backend.repository.UserRepository;
import com.civicconnect.backend.security.JwtService;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public UserResponse registerUser(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ResponseStatusException(
    HttpStatus.CONFLICT,
    "Email already registered!"
);
        }

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        User savedUser = userRepository.save(user);

        return new UserResponse(
            savedUser.getId(),
            savedUser.getName(),
            savedUser.getEmail(),
            savedUser.getRole()
        );
    }

    public LoginResponse loginUser(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
        .orElseThrow(() ->
            new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Invalid email or password!"
            )
        );

        if (!passwordEncoder.matches(
                request.getPassword(), user.getPassword())) {
           throw new ResponseStatusException(
    HttpStatus.UNAUTHORIZED,
    "Invalid email or password!"
);
        }

        String token = jwtService.generateToken(user);

        return new LoginResponse(
            "Login successful!",
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getRole(),
            token
        );
    }

    public UserResponse getUserById(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "User not found!"
                    )
                );

        return new UserResponse(
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getRole()
        );
    }
}