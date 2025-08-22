package com.example.VehicleServiceManagement.Repository;

import com.example.VehicleServiceManagement.Entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerRepository extends JpaRepository<Customer, Integer> {
}
