package com.project.ems.service;

import java.util.List;

import com.project.ems.dto.EmployeeDto;
import com.project.ems.entity.Employee;

public interface EmployeeService {

    EmployeeDto createEmployee(EmployeeDto employeeDto);
    
    EmployeeDto getEmployeeById(long employeeId);
    
    List<EmployeeDto> getAllEmployees();
    
    EmployeeDto updateEmployee(Long employeeId, EmployeeDto updateEmployee);
    
    void deleteEmployee(Long employeeId);
    
    List<EmployeeDto> searchEmployees(String keyword);
    
}
