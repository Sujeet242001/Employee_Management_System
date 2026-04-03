package com.project.ems.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SalaryDto {
    private Long id;
    private Double basic;
    private Double hra;
    private Double bonus;
    private Double overtime;
    private Double deductions;
    private Double netSalary;
    private LocalDate salaryMonth;
}