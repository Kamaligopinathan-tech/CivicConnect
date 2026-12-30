package com.civicconnect.backend.controller;

import jakarta.validation.Valid;
import com.civicconnect.backend.dto.RegisterRequest;
import com.civicconnect.backend.dto.UserResponse;
import com.civicconnect.backend.dto.LoginRequest;
import com.civicconnect.backend.dto.LoginResponse;
import com.civicconnect.backend.service.UserService;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public UserResponse registerUser(@Valid @RequestBody RegisterRequest request) {
        return userService.registerUser(request);
    }

    @PostMapping("/login")
    public LoginResponse loginUser(@Valid @RequestBody LoginRequest request) {
        return userService.loginUser(request);
    }

    @GetMapping("/{id}")
    public UserResponse getUserById(@PathVariable Long id) {
        return userService.getUserById(id);
    }
}