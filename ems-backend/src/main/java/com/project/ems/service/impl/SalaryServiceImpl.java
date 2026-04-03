package com.project.ems.service.impl;

import com.project.ems.entity.Employee;
import com.project.ems.entity.Salary;
import com.project.ems.exception.ResourceNotFoundException;
import com.project.ems.repository.EmployeeRepository;
import com.project.ems.repository.SalaryRepository;
import com.project.ems.service.SalaryService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SalaryServiceImpl implements SalaryService {

    private final SalaryRepository salaryRepository;
    private final EmployeeRepository employeeRepository;

    public SalaryServiceImpl(SalaryRepository salaryRepository, EmployeeRepository employeeRepository) {
        this.salaryRepository = salaryRepository;
        this.employeeRepository = employeeRepository;
    }

    @Override
    public Salary addSalary(Salary salary) {

        // 🔥 Add validation to prevent crash
        if (salary.getEmployee() == null || salary.getEmployee().getId() == null) {
            throw new RuntimeException("Employee ID is required");
        }

        Employee emp = employeeRepository.findById(salary.getEmployee().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));

        salary.setEmployee(emp);

        return salaryRepository.save(salary);
    }

    @Override
    public Salary updateSalary(Long id, Salary salary) {
        Salary existing = salaryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Salary record not found"));

        existing.setBasic(salary.getBasic());
        existing.setHra(salary.getHra());
        existing.setBonus(salary.getBonus());
        existing.setOvertime(salary.getOvertime());
        existing.setDeductions(salary.getDeductions());
        existing.setSalaryMonth(salary.getSalaryMonth());

        return salaryRepository.save(existing);
    }

    @Override
    public void deleteSalary(Long id) {
        Salary existing = salaryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Salary record not found"));
        salaryRepository.delete(existing);
    }

    @Override
    public List<Salary> getAllSalaries() {
        return salaryRepository.findAll();
    }

    @Override
    public List<Salary> getSalariesByEmployee(Long employeeId) {
        return salaryRepository.findByEmployeeId(employeeId);
    }
}