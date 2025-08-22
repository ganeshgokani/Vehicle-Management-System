package com.example.VehicleServiceManagement.dto;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BillSubmissionDTO {
    private int serviceId;
    private List<BillRequestDTO> items;
}
