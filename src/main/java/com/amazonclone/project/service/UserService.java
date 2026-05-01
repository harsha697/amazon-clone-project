package com.amazonclone.project.service;

import com.amazonclone.project.model.Role;
import com.amazonclone.project.model.User;
import com.amazonclone.project.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // ✅ Register new user
    public User registerUser(User user) {

        // Encrypt password
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        // ✅ Set default role
        user.setRole(Role.USER);

        return userRepository.save(user);
    }

    // ✅ Create admin (optional - for testing)
    public User createAdmin(User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole(Role.ADMIN);
        return userRepository.save(user);
    }

    // ✅ Find user by email (used in login)
    public User findByEmail(String email) {
        return userRepository.findByEmail(email).orElse(null);
    }
}