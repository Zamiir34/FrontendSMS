import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const Infro = () => {
  const [student, setStudent] = useState({
    id: "",
    name: "",
    email: "",
    address: "",
    phoneNo: ""
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    displayData();
  }, [id]);

  const displayData = async () => {
    try {
      const result = await axios.get(`http://localhost:8080/students/${id}`);
      setStudent(result.data);
    } catch (error) {
      console.error("Error fetching student details:", error);
    }
  };

  return (
    <div className='bg-gray-100 flex justify-center items-center w-full h-screen'>
      <div className='w-[320px] bg-white h-auto rounded-md shadow-md'>
        <h1 className='text-3xl font-bold text-center p-5'>Student Details</h1>
        <div>
          <ul>
            <li className='text-xl font-semibold p-2'>ID: {student.id}</li>
            <li className='text-xl font-semibold p-2'>Name: {student.name}</li>
            <li className='text-xl font-semibold p-2'>Email: {student.email}</li>
            <li className='text-xl font-semibold p-2'>Address: {student.address}</li>
            <li className='text-xl font-semibold p-2'>PhoneNo: {student.phoneNo}</li>
          </ul>
        </div>
        <div className='flex justify-center items-center mb-5 w-full'>
          <button
            onClick={() => navigate("/home")}
            className='bg-blue-500 text-white p-2 m-2 rounded hover:bg-rose-500'
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default Infro;
