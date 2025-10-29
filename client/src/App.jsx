
import React from "react"
import { Route, Routes } from 'react-router-dom'
import Login from "./Pages/Login"
import Signup from "./Pages/Signup"
import Home from "./Pages/Home"
import MainLayout from "./layout/MainLayout"
import Errorpage from "./Pages/Errorpage"
import Profile from "./Pages/Profile"
import About from "./Pages/About"

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="*" element={<Errorpage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
