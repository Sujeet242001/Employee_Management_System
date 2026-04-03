package com.project.ems.mapper;

import com.project.ems.dto.EmployeeDto;
import com.project.ems.entity.Employee;
import com.project.ems.entity.Salary;

public class EmployeeMapper {

    public static EmployeeDto toDto(Employee employee) {
        EmployeeDto dto = new EmployeeDto();

        dto.setId(employee.getId());
        dto.setFirstName(employee.getFirstName());
        dto.setLastName(employee.getLastName());
        dto.setEmail(employee.getEmail());
        dto.setPhone(employee.getPhone());
        dto.setDateOfJoining(employee.getDateOfJoining());
        dto.setStatus(employee.getStatus());
        dto.setCreatedAt(employee.getCreatedAt());
        dto.setUpdatedAt(employee.getUpdatedAt());

        // ✅ Department
        if (employee.getDepartment() != null) {
            dto.setDepartmentName(employee.getDepartment().getName());
            dto.setDepartmentId(employee.getDepartment().getId());
        }

        // ✅ Designation
        if (employee.getDesignation() != null) {
            dto.setDesignationName(employee.getDesignation().getName());
            dto.setDesignationId(employee.getDesignation().getId());
        }

        // Leaves
        if (employee.getLeaves() != null) {
            dto.setTotalLeavesTaken(employee.getLeaves().size());
        } else {
            dto.setTotalLeavesTaken(0);
        }

        // Salary
        if (employee.getSalaries() != null && !employee.getSalaries().isEmpty()) {
            Salary latest = employee.getSalaries()
                    .stream()
                    .sorted((s1, s2) -> s2.getSalaryMonth().compareTo(s1.getSalaryMonth()))
                    .findFirst()
                    .orElse(null);

            dto.setLatestNetSalary(latest != null ? latest.getNetSalary() : 0.0);
        } else {
            dto.setLatestNetSalary(0.0);
        }

        return dto;
    }

    public static Employee toEntity(EmployeeDto dto) {
        Employee emp = new Employee();

        emp.setId(dto.getId());
        emp.setFirstName(dto.getFirstName());
        emp.setLastName(dto.getLastName());
        emp.setEmail(dto.getEmail());
        emp.setPhone(dto.getPhone());
        emp.setDateOfJoining(dto.getDateOfJoining());
        emp.setStatus(dto.getStatus());

        return emp;
    }
}
//package com.project.ems.mapper;
//
//import com.project.ems.dto.EmployeeDto;
//import com.project.ems.entity.Employee;
//
//
//public class EmployeeMapper {
//
//    public static EmployeeDto mapToEmployeeDto(Employee employee) {
//        EmployeeDto dto = new EmployeeDto();
//
//        dto.setId(employee.getId());
//        dto.setFirstName(employee.getFirstName());
//        dto.setLastName(employee.getLastName());
//        dto.setEmail(employee.getEmail());
//        dto.setPhone(employee.getPhone());
//        dto.setDateOfJoining(employee.getDateOfJoining());
//        dto.setStatus(employee.getStatus());
//        dto.setCreatedAt(employee.getCreatedAt());
//        dto.setUpdatedAt(employee.getUpdatedAt());
//
//        if (employee.getDepartment() != null) {
//            dto.setDepartmentName(employee.getDepartment().getName());
//        }
//        if (employee.getDesignation() != null) {
//            dto.setDesignationName(employee.getDesignation().getName());
//        }
//
//        // Optional: Attendance / Leave / Salary summaries
//        if (employee.getLeaves() != null) {
//            dto.setTotalLeavesTaken(employee.getLeaves().size());
//        }
//        if (employee.getSalaries() != null && !employee.getSalaries().isEmpty()) {
//            dto.setLatestNetSalary(employee.getSalaries().get(employee.getSalaries().size() - 1).getNetSalary());
//        }
//
//        return dto;
//    }
//
//    public static Employee mapToEmployee(EmployeeDto dto) {
//        Employee employee = new Employee();
//
//        employee.setId(dto.getId());
//        employee.setFirstName(dto.getFirstName());
//        employee.setLastName(dto.getLastName());
//        employee.setEmail(dto.getEmail());
//        employee.setPhone(dto.getPhone());
//        employee.setDateOfJoining(dto.getDateOfJoining());
//        employee.setStatus(dto.getStatus());
//
//        // Department and designation should be set separately in service
//        return employee;
//    }
//}
//
//
//
//
//
//
////package com.project.ems.mapper;
////
////import com.project.ems.dto.EmployeeDto;
////import com.project.ems.entity.Employee;
////
////public class EmployeeMapper {
////
////    public static EmployeeDto  mapToEmployeeDto(Employee employee){
////        return new EmployeeDto(
////            employee.getId(),
////            employee.getFirstName(),
////            employee.getLastName(),
////            employee.getEmail()
////        );
////    }
////
////    public static Employee mapToEmployee(EmployeeDto employeeDto){
////        return new Employee(
////            employeeDto.getId(),
////            employeeDto.getFirstName(),
////            employeeDto.getLastName(),
////            employeeDto.getEmail()
////        );
////    }
////
////}
