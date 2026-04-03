package com.project.ems.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.project.ems.entity.Employee;

public interface EmployeeRepository extends JpaRepository<Employee,Long> {
//	List<Employee> findByFirstNameContainingOrLastNameContaining(String firstName, String lastName);
	List<Employee> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(
	        String firstName, String lastName
	    );

}

