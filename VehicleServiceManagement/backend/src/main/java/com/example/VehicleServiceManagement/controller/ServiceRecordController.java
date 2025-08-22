package com.example.VehicleServiceManagement.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import com.example.VehicleServiceManagement.Entity.Customer;
import com.example.VehicleServiceManagement.Entity.ServiceRecord;
import com.example.VehicleServiceManagement.Entity.User;
import com.example.VehicleServiceManagement.Repository.CustomerRepository;
import com.example.VehicleServiceManagement.Repository.ServiceRecordRepository;
import com.example.VehicleServiceManagement.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/servicerecords")
@CrossOrigin
public class ServiceRecordController {

    @Autowired
    private ServiceRecordRepository serviceRecordRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private UserRepository userRepository;

    // ✅ Get all service records
    @GetMapping
    public List<ServiceRecord> getAllRecords() {
        return serviceRecordRepository.findAll();
    }

    // ✅ Create a new service record (status: PENDING, adviser: null)
    @PostMapping
    public ServiceRecord createRecord(@RequestBody Map<String, Object> payload) {
        try {
            System.out.println("Received payload: " + payload);

            int customerId = ((Number) payload.get("customerId")).intValue();
            String vehicleNumber = (String) payload.get("vehicleNumber");
            String contactNo = String.valueOf(payload.get("contactNo"));
            String status = ((String) payload.get("status")).toUpperCase();

            Customer customer = customerRepository.findById(customerId)
                    .orElseThrow(() -> new RuntimeException("Customer not found with ID: " + customerId));

            ServiceRecord record = new ServiceRecord();
            record.setCustomer(customer);
            record.setVehicleNumber(vehicleNumber);
            record.setContactNo(contactNo);
            record.setStatus(ServiceRecord.Status.valueOf(status));
            record.setAdviser(null);
            record.setCreatedAt(LocalDate.now());

            return serviceRecordRepository.save(record);
        } catch (Exception e) {
            e.printStackTrace();  // 🟥 this will print in your backend console
            throw new RuntimeException("Error creating service record: " + e.getMessage());
        }
    }

    // Add this new method to your ServiceRecordController
    @GetMapping("/{id}")
    public ResponseEntity<ServiceRecord> getServiceRecordById(@PathVariable int id) {
        Optional<ServiceRecord> serviceRecord = serviceRecordRepository.findById(id);

        if (serviceRecord.isPresent()) {
            return ResponseEntity.ok(serviceRecord.get());
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
    }



    @PutMapping("/{id}/complete")
    public ResponseEntity<String> markServiceAsCompleted(@PathVariable int id) {
        Optional<ServiceRecord> optionalRecord = serviceRecordRepository.findById(id);
        if (optionalRecord.isPresent()) {
            ServiceRecord record = optionalRecord.get();
            record.setStatus(ServiceRecord.Status.COMPLETED);  // ✅ Use enum
            serviceRecordRepository.save(record);
            return ResponseEntity.ok("Service record marked as COMPLETED");
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Service record not found");
        }
    }


    // ✅ Assign adviser and update status to IN_PROGRESS
    @PutMapping("/{id}/assign")
    public ServiceRecord assignAdviser(@PathVariable int id, @RequestBody Map<String, Object> payload) {
        int adviserId = Integer.parseInt(payload.get("adviserId").toString());
        String status = payload.get("status").toString();

        ServiceRecord record = serviceRecordRepository.findById(id).orElseThrow();
        User adviser = userRepository.findById((long) adviserId).orElseThrow();

        record.setAdviser(adviser);
        record.setStatus(ServiceRecord.Status.valueOf(status));

        return serviceRecordRepository.save(record);
    }
}
