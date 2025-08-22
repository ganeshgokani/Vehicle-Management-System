package com.example.VehicleServiceManagement.controller;

import com.example.VehicleServiceManagement.dto.BillRequestDTO;
import com.example.VehicleServiceManagement.Entity.Bill;
import com.example.VehicleServiceManagement.service.BillService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bill")
@CrossOrigin("*")
public class BillController {

    @Autowired
    private BillService billService;

    @PostMapping("/finalize")
    public ResponseEntity<?> finalizeBill(@RequestBody BillRequestDTO request) {
        try {
            Bill saved = billService.finalizeBill(request);
            return ResponseEntity.ok(saved);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<List<Bill>> getAllBills() {
        return ResponseEntity.ok(billService.getAllBills());
    }

    @GetMapping("/service/{serviceId}")
    public ResponseEntity<List<Bill>> getBillByService(@PathVariable int serviceId) {
        return ResponseEntity.ok(billService.getBillsByServiceId(serviceId));
    }
}
