package com.example.VehicleServiceManagement.service;

import com.example.VehicleServiceManagement.Entity.User;
import com.example.VehicleServiceManagement.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // ✅ Get all advisors
    public List<User> getAllAdvisors() {
        return userRepository.findByRole(User.Role.ADVISOR);
    }

    // ✅ Login / Authentication
    public Map<String, Object> login(User loginUser) {
        Optional<User> userOptional = userRepository.findByUsername(loginUser.getUsername());
        Map<String, Object> response = new HashMap<>();

        if (userOptional.isPresent() && userOptional.get().getPassword().equals(loginUser.getPassword())) {
            User user = userOptional.get();
            User.Role role = user.getRole();

            response.put("username", user.getUsername());
            response.put("role", role);

            if (role == User.Role.ADVISOR) {
                response.put("adviserId", user.getId()); // adviser ID = user ID
            }
            return response;
        }

        response.put("error", "Invalid username or password");
        return response;
    }

    public User getUserById(Long id) {
        return userRepository.findById(id).orElse(null);
    }

    public User createUser(User user) {
        return userRepository.save(user);
    }

    public User updateUser(Long id, User updatedUser) {
        return userRepository.findById(id).map(user -> {
            user.setUsername(updatedUser.getUsername());
            user.setPassword(updatedUser.getPassword());
            user.setRole(updatedUser.getRole());
            return userRepository.save(user);
        }).orElse(null);
    }

    // ✅ Delete user
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}
