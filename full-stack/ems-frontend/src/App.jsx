import './App.css'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import EmployeeComponent from './components/EmployeeComponent'
import LoginComponent from './components/LoginComponent'
import ListAttendanceComponent from './components/ListAttendanceComponent'
import AttendanceComponent from './components/AttendanceComponent'
import ListLeaveComponent from './components/ListLeaveComponent'
import LeaveComponent from './components/LeaveComponent'
import ListSalaryComponent from './components/ListSalaryComponent'
import SalaryComponent from './components/SalaryComponent'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ListDepartmentComponent from './components/ListDepartmentComponent'
import ListDesignationComponent from './components/ListDesignationComponent'

function App() {
  return (
    <BrowserRouter>
      <HeaderComponent />

      <Routes>
        {/* LOGIN */}
        <Route path='/' element={<LoginComponent />} />

        {/* EMPLOYEE ROUTES */}
        <Route path='/employees' element={<ListEmployeeComponent />} />
        <Route path='/add-employees' element={<EmployeeComponent />} />
        <Route path='/edit-employee/:id' element={<EmployeeComponent />} />

        <Route path='/departments' element={<ListDepartmentComponent />} />
        <Route path='/designations' element={<ListDesignationComponent />} />

        {/* ATTENDANCE ROUTES */}
        <Route path='/attendances' element={<ListAttendanceComponent />} />
        <Route path='/add-attendance' element={<AttendanceComponent />} />
        <Route path='/edit-attendance/:id' element={<AttendanceComponent />} />

        {/* LEAVE REQUEST ROUTES */}
        <Route path='/leaves' element={<ListLeaveComponent />} />
        <Route path='/add-leave' element={<LeaveComponent />} />
        <Route path='/edit-leave/:id' element={<LeaveComponent />} />

        {/* SALARY ROUTES */}
        <Route path='/salaries' element={<ListSalaryComponent />} />
        <Route path='/add-salary' element={<SalaryComponent />} />
        <Route path='/edit-salary/:id' element={<SalaryComponent />} />
      </Routes>

      <FooterComponent />
    </BrowserRouter>
  )
}

export default App


// import './App.css'
// import ListEmployeeComponent from './components/ListEmployeeComponent'
// import HeaderComponent from './components/HeaderComponent'
// import FooterComponent from './components/FooterComponent'
// import EmployeeComponent from './components/EmployeeComponent';
// import LoginComponent from './components/LoginComponent';

// import { BrowserRouter, Routes, Route } from 'react-router-dom'

// function App() {

//   return (
//     <BrowserRouter>
//       <HeaderComponent />

//       <Routes>

//         {/* LOGIN */}
//         <Route path='/' element={<LoginComponent />}></Route>

        
//         <Route 
//           path='/employees' 
//           element={
            
//               <ListEmployeeComponent />
            
//           }
//         />

//         <Route 
//           path='/add-employees' 
//           element={
            
//               <EmployeeComponent />
            
//           }
//         />

//         <Route 
//           path='/edit-employee/:id' 
//           element={
            
//               <EmployeeComponent />
          
//           }
//         />

//       </Routes>

//       <FooterComponent/>
//     </BrowserRouter>
//   )
// }

// export default App