package com.project.ems.service.impl;

import com.project.ems.dto.EmployeeDto;
import com.project.ems.entity.Department;
import com.project.ems.entity.Designation;
import com.project.ems.entity.Employee;
import com.project.ems.exception.ResourceNotFoundException;
import com.project.ems.mapper.EmployeeMapper;
import com.project.ems.repository.DepartmentRepository;
import com.project.ems.repository.DesignationRepository;
import com.project.ems.repository.EmployeeRepository;
import com.project.ems.service.EmployeeService;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final DesignationRepository designationRepository;

    @Override
    public EmployeeDto createEmployee(EmployeeDto dto) {

        Employee employee = EmployeeMapper.toEntity(dto);

        // ✅ SET DEPARTMENT
        if (dto.getDepartmentId() != null) {
            Department dept = departmentRepository.findById(dto.getDepartmentId())
                    .orElseThrow(() -> new RuntimeException("Department not found"));
            employee.setDepartment(dept);
        }

        // ✅ SET DESIGNATION
        if (dto.getDesignationId() != null) {
            Designation des = designationRepository.findById(dto.getDesignationId())
                    .orElseThrow(() -> new RuntimeException("Designation not found"));
            employee.setDesignation(des);
        }

        Employee saved = employeeRepository.save(employee);

        return EmployeeMapper.toDto(saved);
    }

    @Override
    public EmployeeDto updateEmployee(Long id, EmployeeDto dto) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));

        employee.setFirstName(dto.getFirstName());
        employee.setLastName(dto.getLastName());
        employee.setEmail(dto.getEmail());
        employee.setPhone(dto.getPhone());
        employee.setDateOfJoining(dto.getDateOfJoining());
        employee.setStatus(dto.getStatus());

        if (dto.getDepartmentId() != null) {
            Department dept = departmentRepository.findById(dto.getDepartmentId())
                    .orElseThrow(() -> new RuntimeException("Department not found"));
            employee.setDepartment(dept);
        }

        if (dto.getDesignationId() != null) {
            Designation des = designationRepository.findById(dto.getDesignationId())
                    .orElseThrow(() -> new RuntimeException("Designation not found"));
            employee.setDesignation(des);
        }

        Employee updated = employeeRepository.save(employee);

        return EmployeeMapper.toDto(updated);
    }

    @Override
    public EmployeeDto getEmployeeById(long id) {
        return employeeRepository.findById(id)
                .map(EmployeeMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));
    }

    @Override
    public List<EmployeeDto> getAllEmployees() {
        return employeeRepository.findAll()
                .stream()
                .map(EmployeeMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteEmployee(Long id) {
        employeeRepository.deleteById(id);
    }

    @Override
    public List<EmployeeDto> searchEmployees(String keyword) {
        return employeeRepository
                .findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(keyword, keyword)
                .stream()
                .map(EmployeeMapper::toDto)
                .collect(Collectors.toList());
    }
}


//package com.project.ems.service.impl;
//
//import com.project.ems.dto.EmployeeDto;
//import com.project.ems.entity.Employee;
//import com.project.ems.exception.ResourceNotFoundException;
//import com.project.ems.mapper.EmployeeMapper;
//import com.project.ems.repository.EmployeeRepository;
//import com.project.ems.service.EmployeeService;
//
//import lombok.AllArgsConstructor;
//
//import java.util.List;
//import java.util.stream.Collectors;
//
//import org.springframework.stereotype.Service;
//
//@Service
//@AllArgsConstructor
//
//public class EmployeeServiceImpl implements EmployeeService{
//
//    private EmployeeRepository employeeRepository;
//
//    @Override
//    public EmployeeDto createEmployee(EmployeeDto employeeDto){
//        
//        Employee employee = EmployeeMapper.mapToEmployee(employeeDto);
//        Employee savedEmployee = employeeRepository.save(employee);
//
//        
//        return EmployeeMapper.mapToEmployeeDto(savedEmployee);
//    }
//
//	@Override
//	public EmployeeDto getEmployeeById(long employeeId) {
//		Employee employee= employeeRepository.findById(employeeId)
//				.orElseThrow(()-> 
//					new ResourceNotFoundException("Employee is not exist with given id : "+employeeId));
//		return EmployeeMapper.mapToEmployeeDto(employee);
//	}
//
//	@Override
//	public List<EmployeeDto> getAllEmployees() {
//		// TODO Auto-generated method stub
//		List<Employee> employees=  employeeRepository.findAll();
//		return employees.stream().map((employee)-> EmployeeMapper.mapToEmployeeDto(employee))
//				.collect(Collectors.toList());
//	}
//
//	@Override
//	public EmployeeDto updateEmployee(Long employeeId, EmployeeDto updateEmployee) {
//		// TODO Auto-generated method stub
//		
//		
//	   Employee employee=employeeRepository.findById(employeeId).orElseThrow(
//				()-> new ResourceNotFoundException("Employee is not exist with given id : "+employeeId));
//		
//	   employee.setFirstName(updateEmployee.getFirstName());
//	   employee.setLastName(updateEmployee.getLastName());
//	   employee.setEmail(updateEmployee.getEmail());
//	   
//	   Employee updatedEmployeeObj= employeeRepository.save(employee);
//		
//		
//	   return EmployeeMapper.mapToEmployeeDto(updatedEmployeeObj);
//	}
//
//	@Override
//	public void deleteEmployee(Long employeeId) {
//		// TODO Auto-generated method stub
//		Employee employee= employeeRepository.findById(employeeId)
//				.orElseThrow(()-> 
//					new ResourceNotFoundException("Employee is not exist with given id : "+employeeId));
//		employeeRepository.deleteById(employeeId);
//	}
//	
//	@Override
//	public List<EmployeeDto> searchEmployees(String keyword) {
//
//	    List<Employee> employees = employeeRepository
//	            .findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(keyword, keyword);
//
//	    return employees.stream()
//	            .map(e -> EmployeeMapper.mapToEmployeeDto(e))
//	            .collect(Collectors.toList());
//	}
//    
//    
//}
