package com.example.VehicleServiceManagement.controller;

import com.example.VehicleServiceManagement.Entity.ServiceRecord;
import com.example.VehicleServiceManagement.service.ServiceRecordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/servicerecords")
@CrossOrigin
public class ServiceRecordController {

    @Autowired
    private ServiceRecordService serviceRecordService;

    // ✅ Get all service records
    @GetMapping
    public List<ServiceRecord> getAllRecords() {
        return serviceRecordService.getAllRecords();
    }

    // ✅ Create a new service record
    @PostMapping
    public ResponseEntity<?> createRecord(@RequestBody Map<String, Object> payload) {
        try {
            ServiceRecord record = serviceRecordService.createRecord(payload);
            return ResponseEntity.ok(record);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    // ✅ Get service record by ID
    @GetMapping("/{id}")
    public ResponseEntity<ServiceRecord> getServiceRecordById(@PathVariable int id) {
        Optional<ServiceRecord> serviceRecord = serviceRecordService.getServiceRecordById(id);
        return serviceRecord.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).body(null));
    }

    // ✅ Mark service as completed
    @PutMapping("/{id}/complete")
    public ResponseEntity<String> markServiceAsCompleted(@PathVariable int id) {
        boolean updated = serviceRecordService.markServiceAsCompleted(id);
        if (updated) {
            return ResponseEntity.ok("Service record marked as COMPLETED");
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Service record not found");
        }
    }

    // ✅ Assign adviser
    @PutMapping("/{id}/assign")
    public ResponseEntity<?> assignAdviser(@PathVariable int id, @RequestBody Map<String, Object> payload) {
        try {
            ServiceRecord updatedRecord = serviceRecordService.assignAdviser(id, payload);
            return ResponseEntity.ok(updatedRecord);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }
}
