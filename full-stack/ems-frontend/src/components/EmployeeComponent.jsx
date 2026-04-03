import React, { useEffect, useState } from 'react';
import { createEmployee, getEmployee, updateEmployee } from '../services/EmployeeService';
import { useNavigate, useParams } from 'react-router-dom';

const EmployeeComponent = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    departmentId: '',
    designationId: '',
    dateOfJoining: '',
    status: 'ACTIVE'
  });

  const [errors, setErrors] = useState({});
  const [departments, setDepartments] = useState([]);
  const [designations, setDesignations] = useState([]);

  // ✅ Load employee (EDIT mode)
  useEffect(() => {
    if (id) {
      getEmployee(id).then(res => {
        setEmployee({
          firstName: res.data.firstName || '',
          lastName: res.data.lastName || '',
          email: res.data.email || '',
          phone: res.data.phone || '',
          departmentId: res.data.departmentId || '',
          designationId: res.data.designationId || '',
          dateOfJoining: res.data.dateOfJoining || '',
          status: res.data.status || 'ACTIVE'
        });
      }).catch(err => console.error(err));
    }

    fetchDepartments();
    fetchDesignations();
  }, [id]);

  // ✅ Fetch Departments
  const fetchDepartments = () => {
    fetch('http://localhost:8080/api/departments')
      .then(res => res.json())
      .then(data => setDepartments(data))
      .catch(err => console.error(err));
  };

  // ✅ Fetch Designations
  const fetchDesignations = () => {
    fetch('http://localhost:8080/api/designations')
      .then(res => res.json())
      .then(data => setDesignations(data))
      .catch(err => console.error(err));
  };

  // ✅ Handle Input Change (IMPORTANT FIX)
  const handleChange = (e) => {
    const { name, value } = e.target;

    setEmployee({
      ...employee,
      [name]: (name === "departmentId" || name === "designationId")
        ? (value === "" ? "" : Number(value))   // convert to number
        : value
    });
  };

  // ✅ Form Validation
  const validateForm = () => {
    let tempErrors = {};

    if (!employee.firstName.trim()) tempErrors.firstName = 'First Name is required';
    if (!employee.lastName.trim()) tempErrors.lastName = 'Last Name is required';
    if (!employee.email.trim()) tempErrors.email = 'Email is required';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // ✅ Save or Update
  const saveOrUpdateEmployee = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // ✅ CLEAN PAYLOAD (IMPORTANT FIX)
    const payload = {
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      phone: employee.phone,
      departmentId: employee.departmentId,
      designationId: employee.designationId,
      dateOfJoining: employee.dateOfJoining,
      status: employee.status
    };

    if (id) {
      updateEmployee(id, payload)
        .then(() => navigate('/employees'))
        .catch(err => console.error(err));
    } else {
      createEmployee(payload)
        .then(() => navigate('/employees'))
        .catch(err => console.error(err));
    }
  };

  const pageTitle = id ? "Update Employee" : "Add Employee";

  return (
    <div className='container'>
      <h2 className='text-center'>{pageTitle}</h2>

      <div className='row'>
        <div className='card col-md-8 offset-md-2'>
          <div className='card-body'>

            <form onSubmit={saveOrUpdateEmployee}>

              {/* First Name */}
              <div className='form-group mb-2'>
                <label>First Name</label>
                <input type="text"
                  className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                  name="firstName"
                  value={employee.firstName}
                  onChange={handleChange}
                />
                {errors.firstName && <div className='invalid-feedback'>{errors.firstName}</div>}
              </div>

              {/* Last Name */}
              <div className='form-group mb-2'>
                <label>Last Name</label>
                <input type="text"
                  className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                  name="lastName"
                  value={employee.lastName}
                  onChange={handleChange}
                />
                {errors.lastName && <div className='invalid-feedback'>{errors.lastName}</div>}
              </div>

              {/* Email */}
              <div className='form-group mb-2'>
                <label>Email</label>
                <input type="email"
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  name="email"
                  value={employee.email}
                  onChange={handleChange}
                />
                {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
              </div>

              {/* Phone */}
              <div className='form-group mb-2'>
                <label>Phone</label>
                <input type="text"
                  className='form-control'
                  name="phone"
                  value={employee.phone}
                  onChange={handleChange}
                />
              </div>

              {/* Department */}
              <div className='form-group mb-2'>
                <label>Department</label>
                <select
                  className='form-control'
                  name="departmentId"
                  value={employee.departmentId}
                  onChange={handleChange}
                >
                  <option value="">Select Department</option>
                  {departments.map(dep => (
                    <option key={dep.id} value={dep.id}>{dep.name}</option>
                  ))}
                </select>
              </div>

              {/* Designation */}
              <div className='form-group mb-2'>
                <label>Designation</label>
                <select
                  className='form-control'
                  name="designationId"
                  value={employee.designationId}
                  onChange={handleChange}
                >
                  <option value="">Select Designation</option>
                  {designations.map(des => (
                    <option key={des.id} value={des.id}>{des.name}</option>
                  ))}
                </select>
              </div>

              {/* Date of Joining */}
              <div className='form-group mb-2'>
                <label>Date of Joining</label>
                <input
                  type="date"
                  className='form-control'
                  name="dateOfJoining"
                  value={employee.dateOfJoining}
                  onChange={handleChange}
                />
              </div>

              {/* Status */}
              <div className='form-group mb-2'>
                <label>Status</label>
                <select
                  className='form-control'
                  name="status"
                  value={employee.status}
                  onChange={handleChange}
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="INACTIVE">INACTIVE</option>
                </select>
              </div>

              <button type="submit" className='btn btn-success'>Submit</button>

            </form>

          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeComponent;