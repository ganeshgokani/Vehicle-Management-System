package com.example.VehicleServiceManagement.controller;

import com.example.VehicleServiceManagement.Entity.User;
import com.example.VehicleServiceManagement.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin
public class UserController {

    @Autowired
    private UserRepository userRepository;

    // Get all advisors
    @GetMapping("/advisors")
    public List<User> getAllAdvisors() {
        return userRepository.findByRole(User.Role.ADVISOR);
    }


    // Authentication: Login Endpoint
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginUser) {
        Optional<User> userOptional = userRepository.findByUsername(loginUser.getUsername());

        if (userOptional.isPresent() && userOptional.get().getPassword().equals(loginUser.getPassword())) {
            User user = userOptional.get();
            User.Role role = user.getRole();

            // Create a response map to return role, username, and adviser ID (if role is ADVISOR)
            Map<String, Object> response = new HashMap<>();
            response.put("username", user.getUsername());
            response.put("role", role);

            if (role == User.Role.ADVISOR) {
                response.put("adviserId", user.getId());  // Assuming the user's ID is the adviser ID
            }

            if (role == User.Role.ADMIN) {
                return ResponseEntity.ok(response); // Admin response
            } else if (role == User.Role.ADVISOR) {
                return ResponseEntity.ok(response); // Advisor response with adviserId
            } else {
                response.put("error", "Unknown role");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            }
        } else {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Invalid username or password");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorResponse); // Invalid credentials
        }
    }




    // Get specific user by ID (original method, returning full user data)
    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return userRepository.findById(id).orElse(null);
    }

    // Create a new user
    @PostMapping
    public User createUser(@RequestBody User user) {
        return userRepository.save(user);
    }

    // Update user details
    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User updatedUser) {
        return userRepository.findById(id).map(user -> {
            user.setUsername(updatedUser.getUsername());
            user.setPassword(updatedUser.getPassword());
            user.setRole(updatedUser.getRole());
            return userRepository.save(user);
        }).orElse(null);
    }

    // Delete user
    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        userRepository.deleteById(id);
    }
}
