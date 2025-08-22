package com.example.VehicleServiceManagement.Repository;

import com.example.VehicleServiceManagement.Entity.Bill;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BillRepository extends JpaRepository<Bill, Integer> {
    List<Bill> findByServiceId(int serviceId);
}
