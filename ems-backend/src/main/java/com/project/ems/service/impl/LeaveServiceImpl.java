package com.project.ems.service.impl;

import com.project.ems.entity.Employee;
import com.project.ems.entity.LeaveRequest;
import com.project.ems.exception.ResourceNotFoundException;
import com.project.ems.repository.EmployeeRepository;
import com.project.ems.repository.LeaveRepository;
import com.project.ems.service.LeaveService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class LeaveServiceImpl implements LeaveService {

    private final LeaveRepository leaveRepository;
    private final EmployeeRepository employeeRepository;

    // Constructor injection
    public LeaveServiceImpl(LeaveRepository leaveRepository,
                            EmployeeRepository employeeRepository) {
        this.leaveRepository = leaveRepository;
        this.employeeRepository = employeeRepository;
    }

    @Override
    public LeaveRequest applyLeave(LeaveRequest leaveRequest) {
        // make sure leaveType is not null
        if (leaveRequest.getLeaveType() == null) {
            throw new IllegalArgumentException("Leave type cannot be null");
        }
        return leaveRepository.save(leaveRequest);
    }
    
    @Override
    public List<LeaveRequest> getAllLeaves() {
        return leaveRepository.findAll();
    }
    
    @Override
    public LeaveRequest updateLeaveStatus(Long leaveId, LeaveRequest.Status status) {
        LeaveRequest leave = leaveRepository.findById(leaveId)
                .orElseThrow(() -> new ResourceNotFoundException("Leave request not found with ID: " + leaveId));

        leave.setStatus(status);
        return leaveRepository.save(leave);
    }
    
    @Override
    public boolean deleteLeave(Long id) {
        Optional<LeaveRequest> existingLeave = leaveRepository.findById(id);
        if (existingLeave.isPresent()) {
            leaveRepository.deleteById(id);
            return true;
        }
        return false;
    }

    @Override
    public List<LeaveRequest> getLeavesByEmployee(Long employeeId) {
        return leaveRepository.findByEmployeeId(employeeId);
    }

    @Override
    public List<LeaveRequest> getLeavesByStatus(LeaveRequest.Status status) {
        return leaveRepository.findByStatus(status);
    }
    
    @Override
    public LeaveRequest getLeaveById(Long id) {
        return leaveRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Leave not found with id: " + id));
    }
}