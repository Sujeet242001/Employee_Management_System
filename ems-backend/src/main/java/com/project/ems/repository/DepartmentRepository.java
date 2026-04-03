package com.project.ems.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import com.project.ems.entity.Department;

public interface DepartmentRepository extends JpaRepository<Department, Long> {
	
	Optional<Department> findByName(String name);
}