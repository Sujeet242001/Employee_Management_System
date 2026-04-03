package com.project.ems.mapper;

import com.project.ems.dto.SalaryDto;
import com.project.ems.entity.Salary;

public class SalaryMapper {

    public static SalaryDto toDto(Salary salary) {
        if (salary == null) return null;

        SalaryDto dto = new SalaryDto();
        dto.setId(salary.getId());
        dto.setBasic(salary.getBasic());
        dto.setHra(salary.getHra());
        dto.setBonus(salary.getBonus());
        dto.setOvertime(salary.getOvertime());
        dto.setDeductions(salary.getDeductions());
        dto.setNetSalary(salary.getNetSalary());
        dto.setSalaryMonth(salary.getSalaryMonth());
        return dto;
    }

    public static Salary toEntity(SalaryDto dto) {
        if (dto == null) return null;

        Salary salary = new Salary();
        salary.setId(dto.getId());
        salary.setBasic(dto.getBasic());
        salary.setHra(dto.getHra());
        salary.setBonus(dto.getBonus());
        salary.setOvertime(salary.getOvertime());
        salary.setDeductions(dto.getDeductions());
        salary.setSalaryMonth(dto.getSalaryMonth());
        return salary;
    }
}