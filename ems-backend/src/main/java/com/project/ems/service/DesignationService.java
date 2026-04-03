package com.project.ems.service;

import com.project.ems.entity.Designation;
import java.util.List;

public interface DesignationService {

    Designation createDesignation(Designation des);

    Designation getDesignationById(Long id);

    List<Designation> getAllDesignations();

    Designation updateDesignation(Long id, Designation des);

    void deleteDesignation(Long id);
}