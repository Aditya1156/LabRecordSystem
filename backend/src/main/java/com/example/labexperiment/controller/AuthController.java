package com.example.labexperiment.controller;

import com.example.labexperiment.entity.User;
import com.example.labexperiment.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000", "https://*.vercel.app", "https://*.netlify.app"})
public class AuthController {
    
    @Autowired
    private UserService userService;
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> loginRequest) {
        try {
            String username = loginRequest.get("username");
            String password = loginRequest.get("password");
            
            if (username == null || username.trim().isEmpty()) {
                Map<String, String> response = new HashMap<>();
                response.put("error", "Username is required");
                return ResponseEntity.badRequest().body(response);
            }
            
            if (password == null || password.trim().isEmpty()) {
                Map<String, String> response = new HashMap<>();
                response.put("error", "Password is required");
                return ResponseEntity.badRequest().body(response);
            }
            
            String token = userService.authenticateUser(username.trim(), password);
            
            Map<String, Object> response = new HashMap<>();
            response.put("token", token);
            response.put("username", username);
            response.put("message", "Login successful");
            
            return ResponseEntity.ok(response);
            
        } catch (RuntimeException e) {
            Map<String, String> response = new HashMap<>();
            response.put("error", e.getMessage());
            return ResponseEntity.status(401).body(response);
        }
    }
    
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> registerRequest) {
        try {
            String username = registerRequest.get("username");
            String password = registerRequest.get("password");
            String role = registerRequest.getOrDefault("role", "ROLE_USER");
            
            if (username == null || password == null) {
                Map<String, String> response = new HashMap<>();
                response.put("error", "Username and password are required");
                return ResponseEntity.badRequest().body(response);
            }
            
            User user = userService.createUser(username, password, role);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "User created successfully");
            response.put("userId", user.getId());
            response.put("username", user.getUsername());
            
            return ResponseEntity.ok(response);
            
        } catch (RuntimeException e) {
            Map<String, String> response = new HashMap<>();
            response.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @GetMapping("/validate")
    public ResponseEntity<?> validateToken(@RequestHeader("Authorization") String authHeader) {
        try {
            if (authHeader != null && authHeader.startsWith("Bearer ")) {
                String token = authHeader.substring(7);
                // Token validation logic would be handled by JWT filter
                Map<String, String> response = new HashMap<>();
                response.put("valid", "true");
                return ResponseEntity.ok(response);
            }
            
            Map<String, String> response = new HashMap<>();
            response.put("valid", "false");
            return ResponseEntity.status(401).body(response);
            
        } catch (Exception e) {
            Map<String, String> response = new HashMap<>();
            response.put("valid", "false");
            response.put("error", e.getMessage());
            return ResponseEntity.status(401).body(response);
        }
    }
}
