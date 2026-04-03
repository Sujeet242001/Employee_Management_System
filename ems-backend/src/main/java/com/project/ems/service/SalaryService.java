package com.project.ems.service;

import com.project.ems.entity.Salary;
import java.util.List;

public interface SalaryService {

    Salary addSalary(Salary salary);

    Salary updateSalary(Long id, Salary salary);

    void deleteSalary(Long id);

    List<Salary> getAllSalaries();

    List<Salary> getSalariesByEmployee(Long employeeId);
}