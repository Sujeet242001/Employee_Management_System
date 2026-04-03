package com.project.ems.controller;

import com.project.ems.entity.Designation;
import com.project.ems.service.DesignationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/designations")
@CrossOrigin("*")
public class DesignationController {

    private final DesignationService designationService;

    public DesignationController(DesignationService designationService) {
        this.designationService = designationService;
    }

    @PostMapping
    public Designation create(@RequestBody Designation des) {
        return designationService.createDesignation(des);
    }

    @GetMapping("/{id}")
    public Designation getById(@PathVariable Long id) {
        return designationService.getDesignationById(id);
    }

    @GetMapping
    public List<Designation> getAll() {
        return designationService.getAllDesignations();
    }

    @PutMapping("/{id}")
    public Designation update(@PathVariable Long id, @RequestBody Designation des) {
        return designationService.updateDesignation(id, des);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        designationService.deleteDesignation(id);
        return "Designation deleted successfully";
    }
}