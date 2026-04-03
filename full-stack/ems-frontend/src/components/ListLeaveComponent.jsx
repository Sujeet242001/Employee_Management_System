import React, { useEffect, useState } from 'react';
import { listLeaves, deleteLeave } from '../services/LeaveRequestService';
import { useNavigate } from 'react-router-dom';

const ListLeaveComponent = () => {
    const [leaves, setLeaves] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchLeaves();
    }, []);

    const fetchLeaves = () => {
        listLeaves()
            .then(res => {
                console.log("API RESPONSE:", res.data);

                if (Array.isArray(res.data)) {
                    setLeaves(res.data);
                } else {
                    console.error("Unexpected response:", res.data);
                    setLeaves([]);
                }
            })
            .catch(err => {
                console.error("Error fetching leaves:", err);
                setLeaves([]);
            });
    };

    // Navigation
    const addLeave = () => navigate('/add-leave');
    const editLeave = (id) => navigate(`/edit-leave/${id}`);

    // Delete leave
    const removeLeave = (id) => {
        if (window.confirm("Are you sure you want to delete this leave?")) {
            deleteLeave(id)
                .then(() => fetchLeaves())
                .catch(err => console.error("Error deleting leave:", err));
        }
    };

    return (
        <div className="container">
            <h2 className="text-center my-3">Leave Requests</h2>

            <button className="btn btn-primary mb-3" onClick={addLeave}>
                Add Leave
            </button>

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        
                        <th>Employee Name</th> 
                        <th>Leave Type</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Status</th> 
                        <th>Reason</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {leaves.length === 0 ? (
                        <tr>
                            <td colSpan="9" className="text-center">No Data Available</td>
                        </tr>
                    ) : (
                        leaves.map(l => (
                            <tr key={l.id}>
                                

                            

                                {/* Employee Name */}
                                <td>
                                    {l.employee
                                        ? `${l.employee.firstName || ''} ${l.employee.lastName || ''}`
                                        : 'N/A'}
                                </td>

                                <td>{l.leaveType}</td>
                                <td>{l.startDate}</td>
                                <td>{l.endDate}</td>

                                {/* ✅ STATUS WITH COLOR */}
                                <td>
                                    <span className={
                                        l.status === "APPROVED" ? "badge bg-success" :
                                        l.status === "REJECTED" ? "badge bg-danger" :
                                        "badge bg-warning"
                                    }>
                                        {l.status || 'PENDING'}
                                    </span>
                                </td>

                                <td>{l.reason}</td>

                                <td>
                                    <button className="btn btn-info btn-sm" onClick={() => editLeave(l.id)}>
                                        Edit
                                    </button>
                                    <button className="btn btn-danger btn-sm ms-2" onClick={() => removeLeave(l.id)}>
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

export default ListLeaveComponent;