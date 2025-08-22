package com.example.VehicleServiceManagement.service;

import com.example.VehicleServiceManagement.dto.BillRequestDTO;
import com.example.VehicleServiceManagement.Entity.Bill;
import com.example.VehicleServiceManagement.Entity.ServiceRecord;
import com.example.VehicleServiceManagement.Repository.BillRepository;
import com.example.VehicleServiceManagement.Repository.ServiceRecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class BillService {

    @Autowired
    private BillRepository billRepo;

    @Autowired
    private ServiceRecordRepository serviceRepo;

    public Bill finalizeBill(BillRequestDTO request) {
        Optional<ServiceRecord> optionalService = serviceRepo.findById(request.getServiceId());

        if (optionalService.isEmpty()) {
            throw new RuntimeException("Service record not found");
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

        return billRepo.save(bill);
    }

    public List<Bill> getAllBills() {
        return billRepo.findAll();
    }

    public List<Bill> getBillsByServiceId(int serviceId) {
        return billRepo.findByServiceId(serviceId);
    }
}
