package com.example.VehicleServiceManagement.dto;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BillRequestDTO {
    private int serviceId;
    private List<Integer> workItemIds;
    private double totalAmount;
}
