import React, { useEffect, useState } from 'react'
import { deleteEmployee, searchEmployees, listEmployees } from '../services/EmployeeService'
import { useNavigate } from 'react-router-dom'

const ListEmployeeComponent = () => {

  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    fetchEmployees()
  }, [])

  const fetchEmployees = () => {
    setLoading(true)
    listEmployees()
      .then(res => setEmployees(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }

  const handleSearch = () => {
    if (search.trim() === "") {
      fetchEmployees()
      return
    }

    setLoading(true)
    searchEmployees(search)
      .then(res => setEmployees(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }

  const addNewEmployee = () => navigate('/add-employees')
  const updateEmployee = (id) => navigate(`/edit-employee/${id}`)

  const removeEmployee = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      deleteEmployee(id)
        .then(() => fetchEmployees())
        .catch(err => console.error(err))
    }
  }

  return (
    <div className='container'>

      <h2 className='text-center my-3'>Employee List</h2>

      <button className='btn btn-primary mb-2' onClick={addNewEmployee}>
        Add Employee
      </button>

      <div className='mb-3'>
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="form-control d-inline-block me-2"
          style={{ width: "300px" }}
        />

        <button className="btn btn-success me-2" onClick={handleSearch}>
          Search
        </button>

        <button className="btn btn-secondary" onClick={fetchEmployees}>
          Reset
        </button>
      </div>

      <table className='table table-striped table-bordered'>
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan="8" className="text-center">Loading...</td>
            </tr>
          ) : employees.length === 0 ? (
            <tr>
              <td colSpan="8" className="text-center">No Data Found</td>
            </tr>
          ) : (
            employees.map(emp => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.firstName}</td>
                <td>{emp.lastName}</td>
                <td>{emp.email}</td>
                <td>{emp.phone || "-"}</td>

                <td>{emp.departmentName || "-"}</td>
                <td>{emp.designationName || "-"}</td>

                <td>
                  <button
                    className='btn btn-info'
                    onClick={() => updateEmployee(emp.id)}
                  >
                    Update
                  </button>

                  <button
                    className='btn btn-danger ms-2'
                    onClick={() => removeEmployee(emp.id)}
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
  )
}

export default ListEmployeeComponent




// import React, { useEffect, useState } from 'react'
// import {deleteEmployee,searchEmployees  ,listEmployees } from '../services/EmployeeService'
// import { useNavigate } from 'react-router-dom'

// const ListEmployeeComponent = () => {

//    const [employees, setEmployees] = useState([])
//    const navigator = useNavigate();
//    const [search, setSearch] = useState("");
//    const [loading, setLoading] = useState(false);


//    useEffect(() => {
//     // getAllEmployees();
//     // fetchEmployees();
//     fetchEmployees();
    
//    }, []);

//    const fetchEmployees = () => {
//     setLoading(true);
//     listEmployees()
//         .then(response => {
//             setEmployees(response.data);
//         })
//         .catch(error => console.error(error))
//         .finally(() => setLoading(false));
// };

// //    const fetchEmployees = () => {
// //     setLoading(true);
// //     listEmployees()
// //         .then(response => {
// //             setEmployees(response.data);
// //         })
// //         .catch(error => console.error(error))
// //         .finally(() => setLoading(false));
// // };

//    const handleSearch = () => {
//     if (search.trim() === "") {
//         fetchEmployees();
//         return;
//     }

//     setLoading(true);
//     searchEmployees(search)
//         .then(res => setEmployees(res.data))
//         .catch(err => console.error(err))
//         .finally(() => setLoading(false));
// };

// //    function getAllEmployees(){
// //     listEmployees()
// //             .then((response) => {
// //                 setEmployees(response.data);
// //             })
// //             .catch(error => {
// //                 console.error("Error fetching employees:", error);
// //             });

            
// //    }

//    function addNewEmployee(){
//         navigator('/add-employees')
//    }

//    function updateEmployee(id){
//         navigator(`/edit-employee/${id}`)
//    }

//    function removeEmployee(id){
//         console.log(id);
//         deleteEmployee(id).then((response)=>{
//             // getAllEmployees();
//             fetchEmployees();

//         }).catch(error => {
//             console.log(error);
//         })
//    }

//   return (

    
//     <div className='container'>
//       <h2 className='text-center'>List of Employee</h2>
//       <button className='btn btn-primary mb-2' onClick={addNewEmployee}>Add Employee</button>
//       <div style={{ marginBottom: "15px" }}>
//     <input
//         type="text"
//         placeholder="Search by name"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         className="form-control"
//         style={{ width: "300px", display: "inline-block", marginRight: "10px" }}
//     />

//     <button className="btn btn-success" onClick={handleSearch}>
//         Search
//     </button>

//     <button className="btn btn-secondary" onClick={fetchEmployees} style={{ marginLeft: "10px" }}>
//         Reset
//     </button>
// </div>
//       <table className='table table-striped table-bordered'>
//         <thead>
//             <tr>
//                 <th>Employee Id</th>
//                 <th>Employee First name</th>
//                 <th>Employee Last name</th>
//                 <th>Employee email id</th>
//                 <th>Actions</th>
//             </tr>
//         </thead>

//         <tbody>
//             {loading ? (
//                 <tr>
//                     <td colSpan="5" className="text-center">Loading...</td>
//                 </tr>
//                 ) : employees.length === 0 ? (
//                 <tr>
//                     <td colSpan="5" className="text-center">No Data Found</td>
//                 </tr>
//                 ) : (
//                 employees.map(employee =>
//                     <tr key={employee.id}>
//                         <td>{employee.id}</td>
//                         <td>{employee.firstName}</td>
//                         <td>{employee.lastName}</td>
//                         <td>{employee.email}</td>
//                         <td>
//                             <button className='btn btn-info' onClick={() => updateEmployee(employee.id)}>Update</button>
//                             <button className='btn btn-danger' onClick={() => removeEmployee(employee.id)} style={{marginLeft :'10px'}}>Delete</button>
//                         </td>
//                     </tr>
//                 )
//             )}
//         </tbody>

//       </table>
//     </div>
//   )
// }

// export default ListEmployeeComponent