package com.example.VehicleServiceManagement.Entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "service_records")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ServiceRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    // ✅ Add this line to resolve 'setCustomer' method
    @ManyToOne
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @Column(name = "vehicle_number")
    private String vehicleNumber;

    @Column(name = "contact_no")
    private String contactNo;

    @Enumerated(EnumType.STRING)
    private Status status;

    @ManyToOne
    @JoinColumn(name = "adviser_id")
    private User adviser;

    private LocalDate createdAt;

    public enum Status {
        PENDING,
        IN_PROGRESS,
        COMPLETED
    }
}
