import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Login from '../Login/Login'
import Signup from '../Signup/Signup'

import HomeParent from '../Home/HomeParent'
import HomeChild from '../Home/HomeChild'
import Home from '../Homee/Home'
import HomeProduct from '../Homee/HomeProduct'
import HomeApp from '../Homee/HomeApp'
import Homeabout from '../Homee/Homeabout'
import HomeContact from '../Homee/HomeContact'
const Configuration = () => {
  return (
    <div>
          <BrowserRouter>
        <Routes>
            <Route path="/" element={<Login/>}></Route>
            <Route path="/signup" element={<Signup/>}></Route>
            <Route path="/homeparent" element={<HomeParent/>}></Route>
            <Route path="/homechild" element={<HomeChild/>}></Route>
            <Route path="/home" element={<Home/>}></Route>
            <Route path="/homeproduct" element={<HomeProduct/>}></Route>
            <Route path="/homeapp" element={<HomeApp/>}></Route>
            <Route path="homeabout"element={<Homeabout/>}></Route>
            <Route path="homecontact" element={<HomeContact/>}></Route>
        </Routes>
        </BrowserRouter>

    </div>
  )
}

export default Configuration