package com.project.ems.controller;

import com.project.ems.entity.Attendance;
import com.project.ems.service.AttendanceService;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/attendances")
@CrossOrigin("*")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }
    
    @GetMapping
    public List<Attendance> getAllAttendance() {
        return attendanceService.getAllAttendance();
    }

    @PostMapping
    public Attendance markAttendance(@RequestBody Attendance attendance) {
        return attendanceService.markAttendance(attendance);
    }

    @GetMapping("/employee/{id}")
    public List<Attendance> getByEmployee(@PathVariable Long id) {
        return attendanceService.getAttendanceByEmployee(id);
    }

    @GetMapping("/date")
    public List<Attendance> getByDate(@RequestParam LocalDate date) {
        return attendanceService.getAttendanceByDate(date);
    }
}