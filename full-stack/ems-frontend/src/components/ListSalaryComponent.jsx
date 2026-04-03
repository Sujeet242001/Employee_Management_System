import React, { useEffect, useState } from 'react';
import { listSalaries, deleteSalary } from '../services/SalaryService';
import { useNavigate } from 'react-router-dom';

const ListSalaryComponent = () => {

    const [salaries, setSalaries] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchSalaries();
    }, []);

    const fetchSalaries = () => {
        listSalaries()
            .then(res => setSalaries(res.data))
            .catch(err => console.error(err));
    };

    const addSalary = () => navigate('/add-salary');
    const editSalary = (id) => navigate(`/edit-salary/${id}`);

    const removeSalary = (id) => {
        deleteSalary(id)
            .then(() => fetchSalaries())
            .catch(err => console.error(err));
    };

    return (
    <div className="container mt-5">

        {/* Title */}
        <h2 className="text-center fw-bold mb-4">Salary List</h2>

        {/* Add Button */}
        <button className="btn btn-primary mb-3" onClick={addSalary}>
            Add Salary
        </button>

        {/* Table */}
        <table className="table table-bordered align-middle">
            <thead className="table-dark text-center">
                <tr>
                    <th>Employee ID</th>
                    <th>Basic</th>
                    <th>HRA</th>
                    <th>Bonus</th>
                    <th>Overtime</th>
                    <th>Deductions</th>
                    <th>Net Salary</th>
                    <th>Salary Month</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {salaries.length === 0 ? (
                    <tr>
                        <td colSpan="9" className="text-center">
                            No Data
                        </td>
                    </tr>
                ) : (
                    salaries.map(salary => (
                        <tr key={salary.id}>
                            <td>
                                {salary.employee?.firstName} {salary.employee?.lastName}
                            </td>
                            <td>{salary.basic}</td>
                            <td>{salary.hra}</td>
                            <td>{salary.bonus}</td>
                            <td>{salary.overtime}</td>
                            <td>{salary.deductions}</td>

                            {/* 💥 Highlight Net Salary */}
                            <td>
                                <span className="badge bg-success">
                                    ₹ {salary.netSalary}
                                </span>
                            </td>

                            <td>{salary.salaryMonth}</td>

                            <td>
                                <button
                                    className="btn btn-info btn-sm"
                                    onClick={() => editSalary(salary.id)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm ms-2"
                                    onClick={() => removeSalary(salary.id)}
                                >
                                    Delete
                                </button>
                            </td>

                        </tr>
                    ))
                )}
            </tbody>
        </table>

    </div>
);
};

export default ListSalaryComponent;