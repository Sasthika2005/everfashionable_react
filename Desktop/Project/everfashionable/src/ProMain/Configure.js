import React from 'react'
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Main from './Main'
import Home from './Home'
import Profile from './Profile'
import Gallery from './Gallery'

const Configure = () => {
  return (
    <div>
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Main/>}></Route>
            <Route path="/hommee" element={<Home/>}></Route>
            <Route path="/profile" element={<Profile/>}></Route>
            <Route path="/gallery" element={<Gallery/>}></Route>
            

        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default Configure