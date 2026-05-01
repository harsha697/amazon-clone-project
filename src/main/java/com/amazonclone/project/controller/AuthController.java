package com.amazonclone.project.controller;

import com.amazonclone.project.model.User;
import com.amazonclone.project.security.JwtUtil;
import com.amazonclone.project.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.*;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:5173") // ✅ ADD CORS
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private AuthenticationManager authManager;

    @Autowired
    private JwtUtil jwtUtil;

    // ✅ Signup
    @PostMapping("/signup")
    public String signup(@RequestBody User user) {
        userService.registerUser(user);
        return "User registered successfully";
    }

    // ✅ Login → return JWT in JSON
    @PostMapping("/login")
    public Map<String, String> login(@RequestBody User user) throws Exception {

        try {
            authManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            user.getEmail(),
                            user.getPassword()
                    )
            );
        } catch (BadCredentialsException e) {
            throw new Exception("Invalid email or password");
        }

        String token = jwtUtil.generateToken(user.getEmail());

        // ✅ Return JSON instead of plain string
        Map<String, String> response = new HashMap<>();
        response.put("token", token);

        return response;
    }
}