import React, { useEffect, useState } from 'react'
import axios from 'axios'

const ListDesignationComponent = () => {

  const [designations, setDesignations] = useState([])

  useEffect(() => {
    axios.get("http://localhost:8080/api/designations")
      .then(res => setDesignations(res.data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div className='container'>
      <h2 className='text-center'>Designation List</h2>

      <table className='table table-bordered'>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
          </tr>
        </thead>

        <tbody>
          {
            designations.map(des => (
              <tr key={des.id}>
                <td>{des.id}</td>
                <td>{des.name}</td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
}

export default ListDesignationComponent