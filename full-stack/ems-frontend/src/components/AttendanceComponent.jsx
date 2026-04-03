import React, { useEffect, useState } from 'react';
import { createAttendance, getAttendance, updateAttendance } from '../services/AttendanceService';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const AttendanceComponent = () => {
  const [date, setDate] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [status, setStatus] = useState('PRESENT');
  const [employeeId, setEmployeeId] = useState('');
  const [employees, setEmployees] = useState([]);

  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch all employees
  useEffect(() => {
    axios.get('http://localhost:8080/api/employees')
      .then(res => setEmployees(res.data))
      .catch(err => console.error(err));
  }, []);

  // Load attendance for edit
  useEffect(() => {
    if (id) {
      getAttendance(id).then(res => {
        setDate(res.data.date);
        setCheckIn(res.data.checkIn);
        setCheckOut(res.data.checkOut);
        setStatus(res.data.status);
        setEmployeeId(res.data.employee?.id);
      }).catch(err => console.error(err));
    }
  }, [id]);

  const saveOrUpdateAttendance = (e) => {
    e.preventDefault();

    if (!employeeId) {
      alert('Please select an employee');
      return;
    }

    const attendance = {
      date,
      checkIn,
      checkOut,
      status,
      employee: { id: employeeId }  // ✅ important
    };

    if (id) {
      updateAttendance(id, attendance)
        .then(() => navigate('/attendances'))
        .catch(err => console.error(err));
    } else {
      createAttendance(attendance)
        .then(() => navigate('/attendances'))
        .catch(err => console.error(err));
    }
  };

  return (
    <div className="container">
      <h2 className="text-center">{id ? 'Update Attendance' : 'Add Attendance'}</h2>

      <form>
        {/* Employee Dropdown */}
        <div className="form-group mb-2">
          <label>Employee</label>
          <select
            value={employeeId}
            className="form-control"
            onChange={(e) => setEmployeeId(e.target.value)}
            required
          >
            <option value="">Select Employee</option>
            {employees.map(emp => (
              <option key={emp.id} value={emp.id}>
                {emp.firstName} {emp.lastName}
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div className="form-group mb-2">
          <label>Date</label>
          <input
            type="date"
            className="form-control"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        {/* Check-In */}
        <div className="form-group mb-2">
          <label>Check-In</label>
          <input
            type="time"
            className="form-control"
            value={checkIn || ''}
            onChange={(e) => setCheckIn(e.target.value)}
          />
        </div>

        {/* Check-Out */}
        <div className="form-group mb-2">
          <label>Check-Out</label>
          <input
            type="time"
            className="form-control"
            value={checkOut || ''}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </div>

        {/* Status */}
        <div className="form-group mb-2">
          <label>Status</label>
          <select
            value={status}
            className="form-control"
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="PRESENT">Present</option>
            <option value="ABSENT">Absent</option>
            <option value="LEAVE">Leave</option>
          </select>
        </div>

        <button className="btn btn-success" onClick={saveOrUpdateAttendance}>
          Submit
        </button>
      </form>
    </div>
  );
};

export default AttendanceComponent;