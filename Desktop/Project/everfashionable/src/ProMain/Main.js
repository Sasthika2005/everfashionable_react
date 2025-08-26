import React from 'react'
import { useNavigate } from 'react-router-dom';

const Main = () => {
    const navigate=useNavigate();

    const handlehome=()=>{
        navigate('/hommee');
    }
    const handlegallery=()=>{
        navigate("/gallery");
    }
    const handleprofile=()=>{
        navigate("profile");
    }
  return (
    <div>
        <div  style={{paddingLeft:"1200px"}}>
        <ul>
            <li onClick={handlehome} style={{cursor:"pointer"}}>Home</li>
            <li onClick={handlegallery} style={{cursor:"pointer"}}>Gallery</li>
            <li onClick={handleprofile} style={{cursor:"pointer"}}>Profile</li>
        </ul>
        </div>
    </div>
  )
}

export default Main