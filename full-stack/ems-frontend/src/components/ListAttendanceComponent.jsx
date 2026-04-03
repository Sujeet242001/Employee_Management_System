import React, { useEffect, useState } from 'react';
import { listAttendances, deleteAttendance } from '../services/AttendanceService';
import { useNavigate } from 'react-router-dom';

const ListAttendanceComponent = () => {
    const [attendances, setAttendances] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchAttendances();
    }, []);

    const fetchAttendances = () => {
        listAttendances()
            .then(res => {
                console.log("API RESPONSE:", res.data);

                const data = Array.isArray(res.data)
                    ? res.data
                    : res.data.content || [];

                setAttendances(data);
            })
            .catch(err => console.error("ERROR:", err));
    };

    const addAttendance = () => navigate('/add-attendance');
    const editAttendance = (id) => navigate(`/edit-attendance/${id}`);

    const removeAttendance = (id) => {
        deleteAttendance(id)
            .then(() => fetchAttendances())
            .catch(err => console.error(err));
    };

    return (
    <div className="container mt-5">

        {/* Title */}
        <h2 className="text-center fw-bold mb-4">Attendance List</h2>

        {/* Add Button */}
        <button className="btn btn-primary mb-3" onClick={addAttendance}>
            Add Attendance
        </button>

        {/* Table */}
        <table className="table table-bordered align-middle">
            <thead className="table-dark text-center">
                <tr>
                    <th>Employee Name</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {attendances.length === 0 ? (
                    <tr>
                        <td colSpan="4" className="text-center">
                            No Data
                        </td>
                    </tr>
                ) : (
                    attendances.map(att => (
                        <tr key={att.id}>
                            
                            {/* Employee Name */}
                            <td>
                                {att.employee?.firstName} {att.employee?.lastName}
                            </td>

                            {/* Date */}
                            <td>{att.date}</td>

                            {/* Status Badge */}
                            <td>
                                <span className={`badge ${
                                    att.status === "PRESENT"
                                        ? "bg-success"
                                        : "bg-danger"
                                }`}>
                                    {att.status}
                                </span>
                            </td>

                            {/* Actions */}
                            <td>
                                <button
                                    className="btn btn-info btn-sm"
                                    onClick={() => editAttendance(att.id)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm ms-2"
                                    onClick={() => removeAttendance(att.id)}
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

export default ListAttendanceComponent;