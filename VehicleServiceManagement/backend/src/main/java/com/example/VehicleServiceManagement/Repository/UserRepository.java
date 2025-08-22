package com.example.VehicleServiceManagement.Repository;

import com.example.VehicleServiceManagement.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);

    // Add this method to fetch all advisors
    List<User> findByRole(User.Role role);
}
