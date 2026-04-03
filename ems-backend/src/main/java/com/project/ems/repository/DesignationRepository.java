package com.project.ems.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import com.project.ems.entity.Designation;

public interface DesignationRepository extends JpaRepository<Designation, Long> {
	
	// ✅ REQUIRED
    Optional<Designation> findByName(String name);
}