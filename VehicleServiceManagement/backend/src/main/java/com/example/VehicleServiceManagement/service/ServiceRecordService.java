package com.example.VehicleServiceManagement.service;

import com.example.VehicleServiceManagement.Entity.Customer;
import com.example.VehicleServiceManagement.Entity.ServiceRecord;
import com.example.VehicleServiceManagement.Entity.User;
import com.example.VehicleServiceManagement.Repository.CustomerRepository;
import com.example.VehicleServiceManagement.Repository.ServiceRecordRepository;
import com.example.VehicleServiceManagement.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class ServiceRecordService {

    @Autowired
    private ServiceRecordRepository serviceRecordRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private UserRepository userRepository;

    // ✅ Get all service records
    public List<ServiceRecord> getAllRecords() {
        return serviceRecordRepository.findAll();
    }

    // ✅ Create a new service record
    public ServiceRecord createRecord(Map<String, Object> payload) {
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
    }

    // ✅ Get service record by ID
    public Optional<ServiceRecord> getServiceRecordById(int id) {
        return serviceRecordRepository.findById(id);
    }

    // ✅ Mark service as completed
    public boolean markServiceAsCompleted(int id) {
        Optional<ServiceRecord> optionalRecord = serviceRecordRepository.findById(id);
        if (optionalRecord.isPresent()) {
            ServiceRecord record = optionalRecord.get();
            record.setStatus(ServiceRecord.Status.COMPLETED);
            serviceRecordRepository.save(record);
            return true;
        }
        return false;
    }

    // ✅ Assign adviser and update status
    public ServiceRecord assignAdviser(int id, Map<String, Object> payload) {
        int adviserId = Integer.parseInt(payload.get("adviserId").toString());
        String status = payload.get("status").toString();

        ServiceRecord record = serviceRecordRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("ServiceRecord not found"));
        User adviser = userRepository.findById((long) adviserId)
                .orElseThrow(() -> new RuntimeException("User (Adviser) not found"));

        record.setAdviser(adviser);
        record.setStatus(ServiceRecord.Status.valueOf(status));

        return serviceRecordRepository.save(record);
    }
}
