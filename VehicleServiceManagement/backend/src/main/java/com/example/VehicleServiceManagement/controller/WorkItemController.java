package com.example.VehicleServiceManagement.controller;

import com.example.VehicleServiceManagement.Entity.WorkItem;
import com.example.VehicleServiceManagement.Repository.WorkItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/workitems")
@CrossOrigin("*") // Allow React frontend access
public class WorkItemController {

    @Autowired
    private WorkItemRepository workItemRepository;

    // ✅ Get all work items
    @GetMapping
    public List<WorkItem> getAllItems() {
        return workItemRepository.findAll();
    }

    // ✅ Get one item by ID
    @GetMapping("/{id}")
    public WorkItem getItemById(@PathVariable int id) {
        return workItemRepository.findById(id).orElse(null);
    }

    // ✅ Create a new item
    @PostMapping
    public WorkItem createItem(@RequestBody WorkItem item) {
        return workItemRepository.save(item);
    }

    // ✅ Update existing item
    @PutMapping("/{id}")
    public WorkItem updateItem(@PathVariable int id, @RequestBody WorkItem updatedItem) {
        return workItemRepository.findById(id).map(item -> {
            item.setName(updatedItem.getName());
            item.setPrice(updatedItem.getPrice());
            return workItemRepository.save(item);
        }).orElse(null);
    }

    // ✅ Delete an item
    @DeleteMapping("/{id}")
    public void deleteItem(@PathVariable int id) {
        workItemRepository.deleteById(id);
    }
}
