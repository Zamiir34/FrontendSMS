import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const EditStudent = () => {
  let navigate = useNavigate();
  const { id } = useParams(); // qaado id student-ka URL ka

  const [student, setStudent] = useState({
    name: "",
    email: "",
    address: "",
    phoneNo: ""
  });

  const { name, email, address, phoneNo } = student;

  useEffect(() => {
    loadStudent();
  }, []);

  // function xogta student-ka ku soo qaadeyso
  const loadStudent = async () => {
    const result = await axios.get(`http://localhost:8080/students/${id}`);
    setStudent(result.data);
  };

  const onInputChange = e => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const onSubmit = async e => {
    e.preventDefault();
    try {
    await axios.put(`http://localhost:8080/students/${id}`, student); // PUT for update
    toast.success("✅ Student updated successfully!");
    navigate("/home");
    } catch (error) {
      toast.error("❌ Failed to update student!");
    }
  };

  const onClear = () => {
    setStudent({ name: "", email: "", address: "", phoneNo: "" });
  };

  return (
    <div className='flex justify-center items-center h-[90vh] bg-gray-100 overflow-hidden'>
      <div className='w-[350px] h-auto bg-white items-center rounded-md'>
        <h2 className='text-3xl font-bold mb-5 ml-2'>Edit Student</h2>
        <form className='flex flex-col justify-center' onSubmit={onSubmit}>
          <label className='ml-2'>Name</label>
          <input
            type="text"
            className='border p-2 rounded m-2'
            name='name'
            value={name}
            onChange={onInputChange}
          />

          <label className='ml-2'>Email</label>
          <input
            type="email"
            className='border p-2 rounded m-2'
            name='email'
            value={email}
            onChange={onInputChange}
          />

          <label className='ml-2'>Address</label>
          <input
            type="text"
            className='border p-2 rounded m-2'
            name='address'
            value={address}
            onChange={onInputChange}
          />

          <label className='ml-2'>PhoneNo</label>
          <input
            type="text"
            className='border p-2 rounded m-2'
            name='phoneNo'
            value={phoneNo}
            onChange={onInputChange}
          />

          <div className='flex justify-center mt-4 items-center mb-4'>
            <button
              type="submit"
              className='bg-blue-400 text-white p-3 px-10 mr-4 rounded'
            >
              Update
            </button>
            <button
              type="button"
              onClick={onClear}
              className='bg-red-500 text-white p-3 px-10 rounded'
            >
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditStudent;
