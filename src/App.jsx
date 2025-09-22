import React from 'react'
import Navbar from './Components/Navbar'
import VeiwStudents from './Pages/VeiwStudents'
import{ BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import AddStudents from './Pages/AddStudents'
import EditStudent from './Pages/EditStudent'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Infro from './Pages/Infro'

const App = () => {
  return (
    <div>
      <Router>
        <ToastContainer position="top-right" autoClose={3000} />
        <Navbar/>
        <Routes>
          <Route exact path='/home' element={<VeiwStudents/>}/>
          <Route exact path='/AddStd' element={<AddStudents/>}/>
          <Route exact path='/editstd/:id' element={<EditStudent/>}/>
          <Route exact path='/info/:id' element={<Infro/>}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App
