package com.example.VehicleServiceManagement.controller;

import com.example.VehicleServiceManagement.Entity.WorkItem;
import com.example.VehicleServiceManagement.service.WorkItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/workitems")
@CrossOrigin("*") // Allow React frontend access
public class WorkItemController {

    @Autowired
    private WorkItemService workItemService;

    // ✅ Get all work items
    @GetMapping
    public List<WorkItem> getAllItems() {
        return workItemService.getAllItems();
    }

    // ✅ Get one item by ID
    @GetMapping("/{id}")
    public WorkItem getItemById(@PathVariable int id) {
        return workItemService.getItemById(id);
    }

    // ✅ Create a new item
    @PostMapping
    public WorkItem createItem(@RequestBody WorkItem item) {
        return workItemService.createItem(item);
    }

    // ✅ Update existing item
    @PutMapping("/{id}")
    public WorkItem updateItem(@PathVariable int id, @RequestBody WorkItem updatedItem) {
        return workItemService.updateItem(id, updatedItem);
    }

    // ✅ Delete an item
    @DeleteMapping("/{id}")
    public void deleteItem(@PathVariable int id) {
        workItemService.deleteItem(id);
    }
}
