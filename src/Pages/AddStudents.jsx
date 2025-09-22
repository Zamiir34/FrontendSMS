import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddStudents = () => {
  let navigate = useNavigate();

  const [students, setStudents] = useState({
    name: "",
    email: "",
    address: "",
    phoneNo: ""
  });

  const { name, email, address, phoneNo } = students;

  const onInputChange = e => {
    setStudents({ ...students, [e.target.name]: e.target.value });
  };

  const onSubmit = async e => {
    e.preventDefault();
    try {
    await axios.post("http://localhost:8080/students", students);
    toast.success("✅ Student added successfully!");
    navigate("/home");
  } catch (error) {
    toast.error("❌ Failed to add student!");
  }
  };


  return (
    <div className='flex justify-center items-center h-[90vh] bg-gray-100 overflow-hidden'>
      <div className='w-[350px] h-auto bg-white items-center rounded-md'>
        <h2 className='text-3xl font-bold mb-5 ml-2'>Student Form</h2>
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
              Add
            </button>
            <button
              type="button"
              className='bg-red-500 text-white p-3 px-10 rounded'
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudents;
