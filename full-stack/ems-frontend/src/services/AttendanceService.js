import axios from "axios";

const ATTENDANCE_API_BASE_URL = 'http://localhost:8080/api/attendances';

export const listAttendances = () =>
    axios.get(ATTENDANCE_API_BASE_URL);

export const createAttendance = (attendance) =>
    axios.post(ATTENDANCE_API_BASE_URL, attendance);

export const getAttendance = (attendanceId) =>
    axios.get(`${ATTENDANCE_API_BASE_URL}/${attendanceId}`);

export const updateAttendance = (attendanceId, attendance) =>
    axios.put(`${ATTENDANCE_API_BASE_URL}/${attendanceId}`, attendance);

export const deleteAttendance = (attendanceId) =>
    axios.delete(`${ATTENDANCE_API_BASE_URL}/${attendanceId}`);