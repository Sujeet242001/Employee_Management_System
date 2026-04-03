import React, { useEffect, useState } from 'react';
import { createSalary, getSalary, updateSalary } from '../services/SalaryService';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const SalaryComponent = () => {

    const [basic, setBasic] = useState('');
    const [hra, setHra] = useState('');
    const [bonus, setBonus] = useState('');
    const [overtime, setOvertime] = useState('');
    const [deductions, setDeductions] = useState('');
    const [salaryMonth, setSalaryMonth] = useState('');

    const [employeeId, setEmployeeId] = useState('');
    const [employees, setEmployees] = useState([]);

    const { id } = useParams();
    const navigate = useNavigate();

    // 🔥 GET EMPLOYEES
    useEffect(() => {
        axios.get('http://localhost:8080/api/employees')
            .then(res => {
                console.log("EMPLOYEES:", res.data);
                setEmployees(res.data);
            })
            .catch(err => console.error(err));
    }, []);

    // 🔥 GET SALARY (EDIT MODE)
    useEffect(() => {
        if (id) {
            getSalary(id).then(res => {
                const data = res.data;

                setBasic(data.basic || '');
                setHra(data.hra || '');
                setBonus(data.bonus || '');
                setOvertime(data.overtime || '');
                setDeductions(data.deductions || '');
                setSalaryMonth(data.salaryMonth || '');

                // ✅ AUTO SELECT EMPLOYEE
                setEmployeeId(data.employee?.id || '');
            }).catch(err => console.error(err));
        }
    }, [id]);

    const saveOrUpdateSalary = (e) => {
        e.preventDefault();

        const salary = {
            basic,
            hra,
            bonus,
            overtime,
            deductions,
            salaryMonth,
            employee: {
                id: employeeId
            }
        };

        console.log("Sending:", salary);

        if (id) {
            updateSalary(id, salary)
                .then(() => navigate('/salaries'))
                .catch(err => console.error(err));
        } else {
            createSalary(salary)
                .then(() => navigate('/salaries'))
                .catch(err => console.error(err));
        }
    };

    return (
        <div className="container mt-5">
            <div className="card shadow-lg p-4">

                <h3 className="text-center mb-4">
                    {id ? "Update Salary" : "Add Salary"}
                </h3>

                <form>

                    {/* EMPLOYEE DROPDOWN */}
                    <div className="mb-3">
                        <label className="form-label fw-bold">Employee</label>
                        <select
                            className="form-control"
                            value={employeeId}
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

                    <div className="mb-3">
                        <label>Basic Salary</label>
                        <input type="number" className="form-control"
                            value={basic}
                            onChange={(e) => setBasic(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>HRA</label>
                        <input type="number" className="form-control"
                            value={hra}
                            onChange={(e) => setHra(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Bonus</label>
                        <input type="number" className="form-control"
                            value={bonus}
                            onChange={(e) => setBonus(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Overtime</label>
                        <input type="number" className="form-control"
                            value={overtime}
                            onChange={(e) => setOvertime(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Deductions</label>
                        <input type="number" className="form-control"
                            value={deductions}
                            onChange={(e) => setDeductions(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Salary Month</label>
                        <input type="date" className="form-control"
                            value={salaryMonth}
                            onChange={(e) => setSalaryMonth(e.target.value)}
                            required
                        />
                    </div>

                    <div className="text-center">
                        <button className="btn btn-success px-4" onClick={saveOrUpdateSalary}>
                            Submit
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default SalaryComponent;