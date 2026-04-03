import React, { useEffect, useState } from 'react'
import axios from 'axios'

const ListDepartmentComponent = () => {

  const [departments, setDepartments] = useState([])

  useEffect(() => {
    axios.get("http://localhost:8080/api/departments")
      .then(res => setDepartments(res.data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div className='container'>
      <h2 className='text-center'>Department List</h2>

      <table className='table table-bordered'>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
          </tr>
        </thead>

        <tbody>
          {
            departments.map(dep => (
              <tr key={dep.id}>
                <td>{dep.id}</td>
                <td>{dep.name}</td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
}

export default ListDepartmentComponent