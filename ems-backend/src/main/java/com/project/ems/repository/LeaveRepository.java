package com.project.ems.repository;

import com.project.ems.entity.LeaveRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LeaveRepository extends JpaRepository<LeaveRequest, Long> {

    List<LeaveRequest> findByEmployeeId(Long employeeId);
    
    

    List<LeaveRequest> findByStatus(LeaveRequest.Status status);
}