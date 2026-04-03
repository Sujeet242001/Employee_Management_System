package com.project.ems.mapper;

import com.project.ems.dto.LeaveRequestDto;
import com.project.ems.entity.LeaveRequest;

public class LeaveRequestMapper {

    public static LeaveRequestDto toDto(LeaveRequest leave) {
        if (leave == null) return null;

        LeaveRequestDto dto = new LeaveRequestDto();
        dto.setId(leave.getId());
        dto.setLeaveType(leave.getLeaveType());
        dto.setStartDate(leave.getStartDate());
        dto.setEndDate(leave.getEndDate());
        dto.setStatus(leave.getStatus().name());
        dto.setReason(leave.getReason());
        return dto;
    }

    public static LeaveRequest toEntity(LeaveRequestDto dto) {
        if (dto == null) return null;

        LeaveRequest leave = new LeaveRequest();
        leave.setId(dto.getId());
        leave.setLeaveType(dto.getLeaveType());
        leave.setStartDate(dto.getStartDate());
        leave.setEndDate(dto.getEndDate());
        leave.setStatus(LeaveRequest.Status.valueOf(dto.getStatus()));
        leave.setReason(dto.getReason());
        return leave;
    }
}