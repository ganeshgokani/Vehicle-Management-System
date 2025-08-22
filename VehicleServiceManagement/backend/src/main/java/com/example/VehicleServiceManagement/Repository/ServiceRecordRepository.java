package com.example.VehicleServiceManagement.Repository;

import com.example.VehicleServiceManagement.Entity.ServiceRecord;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ServiceRecordRepository extends JpaRepository<ServiceRecord, Integer> {
}
