package com.example.VehicleServiceManagement.Entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "bill")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Bill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String customerName;
    private String vehicleNumber;
    private int serviceId;

    // Store multiple work item IDs as comma-separated string
    private String workItemIds;

    private double totalAmount;

    private LocalDateTime createdAt;
}
