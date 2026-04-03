import React from 'react';
import { NavLink } from 'react-router-dom';

const HeaderComponent = () => {
  return (
    <header>
      <nav className='navbar navbar-expand-lg navbar-dark bg-dark'>
        <div className='container'>
          <NavLink className="navbar-brand" to="/">Employee Management System</NavLink>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <NavLink className="nav-link" to="/employees">Employees</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/departments">Departments</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/designations">Designations</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/attendances">Attendance</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/leaves">Leave Requests</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/salaries">Salaries</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default HeaderComponent;




// import React from 'react'

// const HeaderComponent = () => {
//   return (
//     <div>
//       <header>
//         <nav className='navbar navbar-dark bg-dark'>
//             <a className="navbar-brand" href="https://www.javaproject.net">Employee Management System</a>
//         </nav>
//       </header>
//     </div>
//   )
// }

// export default HeaderComponent
