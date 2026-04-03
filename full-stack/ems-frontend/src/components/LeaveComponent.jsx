import React, { useEffect, useState } from 'react';
import { createLeave, getLeave, updateLeave } from '../services/LeaveRequestService';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const LeaveComponent = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  // ✅ SINGLE STATE (LIKE EMPLOYEE)
  const [leave, setLeave] = useState({
    startDate: '',
    endDate: '',
    reason: '',
    leaveType: '',
    status: 'PENDING',
    employeeId: ''
  });

  const [employees, setEmployees] = useState([]);

  // ✅ LOAD DATA
  useEffect(() => {

    // Load employees
    axios.get("http://localhost:8080/api/employees")
      .then(res => setEmployees(res.data))
      .catch(err => console.error(err));

    // Load leave (EDIT MODE)
    if (id) {
      getLeave(id)
        .then(res => {
          console.log("EDIT DATA:", res.data);

          setLeave({
            startDate: res.data.startDate || '',
            endDate: res.data.endDate || '',
            reason: res.data.reason || '',
            leaveType: res.data.leaveType || '',
            status: res.data.status || 'PENDING',

            // ✅ IMPORTANT FIX
            employeeId: res.data.employee?.id?.toString() || ''
          });
        })
        .catch(err => console.error(err));
    }

  }, [id]);

  // ✅ HANDLE CHANGE (LIKE EMPLOYEE)
  const handleChange = (e) => {
    const { name, value } = e.target;

    setLeave({
      ...leave,
      [name]: value
    });
  };

  // ✅ SAVE / UPDATE
  const saveOrUpdateLeave = (e) => {
    e.preventDefault();

    if (!leave.employeeId) {
      alert("Please select employee");
      return;
    }

    const payload = {
      startDate: leave.startDate,
      endDate: leave.endDate,
      reason: leave.reason,
      leaveType: leave.leaveType,
      status: leave.status,

      // ✅ BACKEND FORMAT
      employee: { id: leave.employeeId }
    };

    if (id) {
      updateLeave(id, payload)
        .then(() => navigate('/leaves'))
        .catch(err => console.error(err));
    } else {
      createLeave(payload)
        .then(() => navigate('/leaves'))
        .catch(err => console.error(err));
    }
  };

  const pageTitle = id ? "Update Leave" : "Add Leave";

  return (
    <div className="container">
      <h2 className="text-center">{pageTitle}</h2>

      <div className="row">
        <div className="card col-md-8 offset-md-2">
          <div className="card-body">

            <form onSubmit={saveOrUpdateLeave}>

              {/* Employee */}
              <div className="form-group mb-2">
                <label>Employee</label>
                <select
                  className="form-control"
                  name="employeeId"
                  value={leave.employeeId}
                  onChange={handleChange}
                >
                  <option value="">Select Employee</option>
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.id.toString()}>
                      {emp.firstName} {emp.lastName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Leave Type */}
              <div className="form-group mb-2">
                <label>Leave Type</label>
                <select
                  className="form-control"
                  name="leaveType"
                  value={leave.leaveType}
                  onChange={handleChange}
                >
                  <option value="">Select Leave Type</option>
                  <option value="SICK">Sick</option>
                  <option value="CASUAL">Casual</option>
                  <option value="EARNED">Earned</option>
                </select>
              </div>

              {/* Status */}
              <div className="form-group mb-2">
                <label>Status</label>
                <select
                  className="form-control"
                  name="status"
                  value={leave.status}
                  onChange={handleChange}
                >
                  <option value="PENDING">Pending</option>
                  <option value="APPROVED">Approved</option>
                  <option value="REJECTED">Rejected</option>
                </select>
              </div>

              {/* Start Date */}
              <div className="form-group mb-2">
                <label>Start Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="startDate"
                  value={leave.startDate}
                  onChange={handleChange}
                />
              </div>

              {/* End Date */}
              <div className="form-group mb-2">
                <label>End Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="endDate"
                  value={leave.endDate}
                  onChange={handleChange}
                />
              </div>

              {/* Reason */}
              <div className="form-group mb-2">
                <label>Reason</label>
                <input
                  type="text"
                  className="form-control"
                  name="reason"
                  value={leave.reason}
                  onChange={handleChange}
                />
              </div>

              <button className="btn btn-success">Submit</button>

            </form>

          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaveComponent;