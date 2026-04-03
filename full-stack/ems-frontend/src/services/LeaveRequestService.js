import axios from "axios";

const LEAVE_API_BASE_URL = 'http://localhost:8080/api/leaves';

export const listLeaves = () =>
    axios.get(LEAVE_API_BASE_URL);

export const createLeave = (leave) =>
    axios.post(LEAVE_API_BASE_URL, leave);

export const getLeave = (leaveId) =>
    axios.get(`${LEAVE_API_BASE_URL}/${leaveId}`);

export const updateLeave = (leaveId, leave) =>
    axios.put(`${LEAVE_API_BASE_URL}/${leaveId}`, leave);

export const deleteLeave = (leaveId) =>
    axios.delete(`${LEAVE_API_BASE_URL}/${leaveId}`);