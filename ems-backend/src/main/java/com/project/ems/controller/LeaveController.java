package com.project.ems.controller;

import com.project.ems.dto.EmployeeDto;
import com.project.ems.entity.Employee;
import com.project.ems.entity.LeaveRequest;
import com.project.ems.service.EmployeeService;
import com.project.ems.service.LeaveService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = "http://localhost:3000")
public class LeaveController {

    private final LeaveService leaveService;
    private final EmployeeService employeeService;

    public LeaveController(LeaveService leaveService, EmployeeService employeeService) {
        this.leaveService = leaveService;
        this.employeeService = employeeService;
    }

    // ✅ APPLY LEAVE
    @PostMapping
    public ResponseEntity<?> applyLeave(@RequestBody LeaveRequest leaveRequest) {

        if (leaveRequest.getLeaveType() == null) {
            return ResponseEntity.badRequest().body("Leave type is required");
        }

        if (leaveRequest.getEmployee() == null || leaveRequest.getEmployee().getId() == null) {
            return ResponseEntity.badRequest().body("Employee ID is required");
        }

        EmployeeDto employeeDto = employeeService.getEmployeeById(
                leaveRequest.getEmployee().getId()
        );

        if (employeeDto == null) {
            return ResponseEntity.badRequest().body("Invalid employee ID");
        }

        // 🔥 Convert DTO → Entity
        Employee employee = new Employee();
        employee.setId(employeeDto.getId());
        employee.setFirstName(employeeDto.getFirstName());
        employee.setLastName(employeeDto.getLastName());

        leaveRequest.setEmployee(employee);

        LeaveRequest saved = leaveService.applyLeave(leaveRequest);
        return ResponseEntity.ok(saved);
    }

    // ✅ GET ALL
    @GetMapping
    public List<LeaveRequest> getAllLeaves() {
        return leaveService.getAllLeaves();
    }

    // ✅ GET BY ID (used for edit)
    @GetMapping("/{id}")
    public LeaveRequest getLeaveById(@PathVariable Long id) {
        return leaveService.getLeaveById(id);
    }

    // ✅ 🔥 FULL UPDATE (THIS FIXES YOUR 405 ERROR)
    @PutMapping("/{id}")
    public ResponseEntity<?> updateLeave(@PathVariable Long id,
                                         @RequestBody LeaveRequest leaveRequest) {

        LeaveRequest existingLeave = leaveService.getLeaveById(id);

        if (existingLeave == null) {
            return ResponseEntity.badRequest().body("Leave not found");
        }

        // ✅ update fields
        existingLeave.setLeaveType(leaveRequest.getLeaveType());
        existingLeave.setStartDate(leaveRequest.getStartDate());
        existingLeave.setEndDate(leaveRequest.getEndDate());
        existingLeave.setReason(leaveRequest.getReason());
        existingLeave.setStatus(leaveRequest.getStatus());

        // 🔥 handle employee again
        if (leaveRequest.getEmployee() != null && leaveRequest.getEmployee().getId() != null) {

            EmployeeDto employeeDto = employeeService.getEmployeeById(
                    leaveRequest.getEmployee().getId()
            );

            Employee employee = new Employee();
            employee.setId(employeeDto.getId());
            employee.setFirstName(employeeDto.getFirstName());
            employee.setLastName(employeeDto.getLastName());

            existingLeave.setEmployee(employee);
        }

        LeaveRequest updated = leaveService.applyLeave(existingLeave);

        return ResponseEntity.ok(updated);
    }
    
 // DELETE LEAVE BY ID
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteLeave(@PathVariable Long id) {
        boolean deleted = leaveService.deleteLeave(id);
        if (deleted) {
            return ResponseEntity.ok().body("Leave deleted successfully");
        } else {
            return ResponseEntity.status(404).body("Leave not found");
        }
    }

    // ✅ UPDATE STATUS ONLY
    @PutMapping("/{id}/status")
    public LeaveRequest updateStatus(@PathVariable Long id,
                                    @RequestParam LeaveRequest.Status status) {
        return leaveService.updateLeaveStatus(id, status);
    }

    // ✅ GET BY EMPLOYEE
    @GetMapping("/employee/{id}")
    public List<LeaveRequest> getByEmployee(@PathVariable Long id) {
        return leaveService.getLeavesByEmployee(id);
    }

    // ✅ GET BY STATUS
    @GetMapping("/status")
    public List<LeaveRequest> getByStatus(@RequestParam LeaveRequest.Status status) {
        return leaveService.getLeavesByStatus(status);
    }
}