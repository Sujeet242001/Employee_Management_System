package com.project.ems.service;

import com.project.ems.entity.Department;
import java.util.List;

public interface DepartmentService {

    Department createDepartment(Department dept);

    Department getDepartmentById(Long id);

    List<Department> getAllDepartments();

    Department updateDepartment(Long id, Department dept);

    void deleteDepartment(Long id);
}