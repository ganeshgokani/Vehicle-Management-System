package com.example.VehicleServiceManagement.service;

import com.example.VehicleServiceManagement.Entity.WorkItem;
import com.example.VehicleServiceManagement.Repository.WorkItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WorkItemService {

    @Autowired
    private WorkItemRepository workItemRepository;

    // ✅ Get all work items
    public List<WorkItem> getAllItems() {
        return workItemRepository.findAll();
    }

    // ✅ Get one item by ID
    public WorkItem getItemById(int id) {
        return workItemRepository.findById(id).orElse(null);
    }

    // ✅ Create a new item
    public WorkItem createItem(WorkItem item) {
        return workItemRepository.save(item);
    }

    // ✅ Update existing item
    public WorkItem updateItem(int id, WorkItem updatedItem) {
        return workItemRepository.findById(id).map(item -> {
            item.setName(updatedItem.getName());
            item.setPrice(updatedItem.getPrice());
            return workItemRepository.save(item);
        }).orElse(null);
    }

    // ✅ Delete an item
    public void deleteItem(int id) {
        workItemRepository.deleteById(id);
    }
}
