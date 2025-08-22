package com.example.VehicleServiceManagement.controller;

import com.example.VehicleServiceManagement.dto.BillRequestDTO;
import com.example.VehicleServiceManagement.Entity.Bill;
import com.example.VehicleServiceManagement.Entity.ServiceRecord;
import com.example.VehicleServiceManagement.Repository.BillRepository;
import com.example.VehicleServiceManagement.Repository.ServiceRecordRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/bill")
@CrossOrigin("*")
public class BillController {

    @Autowired
    private BillRepository billRepo;

    @Autowired
    private ServiceRecordRepository serviceRepo;

    @PostMapping("/finalize")
    public ResponseEntity<?> finalizeBill(@RequestBody BillRequestDTO request) {
        Optional<ServiceRecord> optionalService = serviceRepo.findById(request.getServiceId());

        if (optionalService.isEmpty()) {
            return ResponseEntity.badRequest().body("Service record not found");
        }

        ServiceRecord service = optionalService.get();

        Bill bill = new Bill();
        bill.setCustomerName(service.getCustomer().getName());
        bill.setVehicleNumber(service.getVehicleNumber());
        bill.setServiceId(service.getId());
        bill.setWorkItemIds(request.getWorkItemIds().stream()
                .map(String::valueOf)
                .collect(Collectors.joining(",")));
        bill.setTotalAmount(request.getTotalAmount());
        bill.setCreatedAt(LocalDateTime.now());

        Bill saved = billRepo.save(bill);

        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public ResponseEntity<List<Bill>> getAllBills() {
        return ResponseEntity.ok(billRepo.findAll());
    }


    @GetMapping("/service/{serviceId}")
    public ResponseEntity<List<Bill>> getBillByService(@PathVariable int serviceId) {
        List<Bill> bills = billRepo.findByServiceId(serviceId);
        return ResponseEntity.ok(bills);
    }
}
