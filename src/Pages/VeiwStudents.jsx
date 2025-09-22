import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const VeiwStudents = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []); // run only once when component loads

  const fetchStudents = async () => {
    const result = await axios.get("http://localhost:8080/students");
    setStudents(result.data);
  }

  const deleteStudent = async (id) => {
    await axios.delete(`http://localhost:8080/students/${id}`);
    fetchStudents(); // reload after delete
  }

  return (
    <div className='p-4'>
      <div className='overflow-x-auto shadow-md rounded-lg w-240 mx-auto'>
        <table className='w-full border border-gray-300 text-center'>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>PhoneNo</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((user, index) => (
              <tr key={user.id}>
                <td className='border border-gray-300 p-2'>{index + 1}</td>
                <td className='border border-gray-300 p-2'>{user.name}</td>
                <td className='border border-gray-300 p-2'>{user.email}</td>
                <td className='border border-gray-300 p-2'>{user.address}</td>
                <td className='border border-gray-300 p-2'>{user.phoneNo}</td>
                <td>
                  <Link className='bg-blue-500 text-white p-2 m-2 rounded hover:bg-rose-500' to={`/info/${user.id}`}>View</Link>
                  <Link
                    className='bg-red-500 text-white p-2 m-2 rounded hover:bg-rose-500'
                    to={`/editstd/${user.id}`} // use user.id here
                  >
                    Edit
                  </Link>
                  <button
                    className='bg-green-500 text-white p-2 m-2 rounded hover:bg-rose-500'
                    onClick={() => deleteStudent(user.id)} // use user.id here
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default VeiwStudents;
