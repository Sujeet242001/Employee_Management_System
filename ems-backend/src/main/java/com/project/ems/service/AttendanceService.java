package com.project.ems.service;

import com.project.ems.entity.Attendance;

import java.time.LocalDate;
import java.util.List;

public interface AttendanceService {
    Attendance markAttendance(Attendance attendance);
    List<Attendance> getAttendanceByEmployee(Long employeeId);
    List<Attendance> getAttendanceByDate(LocalDate date);
    List<Attendance> getAllAttendance();
}