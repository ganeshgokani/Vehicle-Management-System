package com.example.VehicleServiceManagement.Repository;

import com.example.VehicleServiceManagement.Entity.WorkItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WorkItemRepository extends JpaRepository<WorkItem, Integer> {
}
