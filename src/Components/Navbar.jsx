import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className=' flex justify-between items-center bg-blue-500 p-4 text-white font-bold text-lg'>
      <h1 className='text-2xl'>School MS</h1>
      <Link className='p-2 rounded bg-white text-black text-center hover:bg-rose-500 hover:text-white' to="/AddStd">AddStudents</Link>
    </div>
  )
}

export default Navbar
