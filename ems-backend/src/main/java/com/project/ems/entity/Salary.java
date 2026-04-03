package com.project.ems.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "salaries")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Salary {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "employee_id", nullable = false)
    @JsonIgnoreProperties({"salaries"})
    private Employee employee;

    @Column(name = "basic", nullable = false)
    private Double basic;

    @Column(name = "hra")
    private Double hra; // House Rent Allowance

    @Column(name = "bonus")
    private Double bonus;
    
    @Column(name = "overtime")
    private Double overtime;

    @Column(name = "deductions")
    private Double deductions;

    @Column(name = "net_salary")
    private Double netSalary;

    @Column(name = "salary_month")
    private LocalDate salaryMonth;

    @PrePersist
    @PreUpdate
    public void calculateNetSalary() {
        double b = basic != null ? basic : 0;
        double h = hra != null ? hra : 0;
        double ot = overtime != null ? overtime : 0; // ✅ added
        double bo = bonus != null ? bonus : 0;
        double d = deductions != null ? deductions : 0;

        this.netSalary = b + h + bo + ot - d;
    }
}