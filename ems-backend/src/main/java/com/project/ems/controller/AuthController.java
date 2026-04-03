package com.project.ems.controller;

import com.project.ems.entity.User;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin("*")  // allow all origins for React
public class AuthController {

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {
        System.out.println("LOGIN API CALLED");

        // ✅ Simple hardcoded credentials (no JWT)
        if ("admin".equals(user.getUsername()) && "admin".equals(user.getPassword())) {
            return ResponseEntity.ok("Login successful");
        }

        return ResponseEntity.status(401).body("Invalid credentials");
    }
}