package com.project.ems.service.impl;

import com.project.ems.entity.Designation;
import com.project.ems.exception.ResourceNotFoundException;
import com.project.ems.repository.DesignationRepository;
import com.project.ems.service.DesignationService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DesignationServiceImpl implements DesignationService {

    private final DesignationRepository designationRepository;

    public DesignationServiceImpl(DesignationRepository designationRepository) {
        this.designationRepository = designationRepository;
    }

    @Override
    public Designation createDesignation(Designation des) {
        return designationRepository.save(des);
    }

    @Override
    public Designation getDesignationById(Long id) {
        return designationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Designation not found with id: " + id));
    }

    @Override
    public List<Designation> getAllDesignations() {
        return designationRepository.findAll();
    }

    @Override
    public Designation updateDesignation(Long id, Designation des) {
        Designation existing = getDesignationById(id);
        existing.setName(des.getName());
        return designationRepository.save(existing);
    }

    @Override
    public void deleteDesignation(Long id) {
        Designation existing = getDesignationById(id);
        designationRepository.delete(existing);
    }
}