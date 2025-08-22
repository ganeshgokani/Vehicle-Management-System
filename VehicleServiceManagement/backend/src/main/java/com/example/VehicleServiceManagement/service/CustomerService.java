package com.example.VehicleServiceManagement.service;

import com.example.VehicleServiceManagement.Entity.Customer;
import com.example.VehicleServiceManagement.Repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    public Customer createCustomer(Customer customer) {
        return customerRepository.save(customer);
    }

    public Customer getCustomerById(int id) {
        return customerRepository.findById(id).orElse(null);
    }

    public Customer updateCustomer(int id, Customer updated) {
        return customerRepository.findById(id).map(customer -> {
            customer.setName(updated.getName());
            customer.setEmail(updated.getEmail());
            customer.setPhone(updated.getPhone());
            customer.setAddress(updated.getAddress());
            customer.setVehicleNumber(updated.getVehicleNumber());
            return customerRepository.save(customer);
        }).orElse(null);
    }

    public void deleteCustomer(int id) {
        customerRepository.deleteById(id);
    }
}
