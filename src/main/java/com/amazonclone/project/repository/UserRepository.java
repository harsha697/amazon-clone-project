package com.amazonclone.project.repository;

import com.amazonclone.project.model.User; // <-- match your model package
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}