package com.project.ems.service;

import com.project.ems.entity.LeaveRequest;
import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;

public interface LeaveService {

    // Apply leave for a given employee
    LeaveRequest applyLeave(LeaveRequest leaveRequest);

    // Update leave status (APPROVED, REJECTED, PENDING)
    LeaveRequest updateLeaveStatus(Long leaveId, LeaveRequest.Status status);

    // Get all leaves for a specific employee
    List<LeaveRequest> getLeavesByEmployee(Long employeeId);

    // Get all leaves by status
    List<LeaveRequest> getLeavesByStatus(LeaveRequest.Status status);
    
    List<LeaveRequest> getAllLeaves();
    
    LeaveRequest getLeaveById(Long id);
    
    boolean deleteLeave(Long id);
    
    
}