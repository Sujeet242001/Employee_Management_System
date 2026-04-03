package com.project.ems.mapper;

import com.project.ems.dto.AttendanceDto;
import com.project.ems.entity.Attendance;

public class AttendanceMapper {

    public static AttendanceDto toDto(Attendance attendance) {
        if (attendance == null) return null;

        AttendanceDto dto = new AttendanceDto();
        dto.setId(attendance.getId());
        dto.setDate(attendance.getDate());
        dto.setCheckIn(attendance.getCheckIn());
        dto.setCheckOut(attendance.getCheckOut());
        dto.setStatus(attendance.getStatus().name());
        return dto;
    }

    public static Attendance toEntity(AttendanceDto dto) {
        if (dto == null) return null;

        Attendance attendance = new Attendance();
        attendance.setId(dto.getId());
        attendance.setDate(dto.getDate());
        attendance.setCheckIn(dto.getCheckIn());
        attendance.setCheckOut(dto.getCheckOut());
        attendance.setStatus(Attendance.Status.valueOf(dto.getStatus()));
        return attendance;
    }
}