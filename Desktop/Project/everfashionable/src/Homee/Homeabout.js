import React from 'react'
import img3 from '../Components/Assets/Answer desk Support.avif'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import HomeIcon from '@mui/icons-material/Home';
import { useNavigate } from 'react-router-dom';


const Homeabout = () => {
  const navigate=useNavigate();
  const handlehomeabout = () =>{
    navigate("/home");
  }
  return (
    <div>
      <style>
       {`
       .sproduct{
         display:flex;
       }
       `}
      </style>
      <HomeIcon onClick={handlehomeabout}/>
      <div className="text-2xl text-center pt-8 border-t">
        <h1>ABOUT US</h1>
        {/* <Title text1={'ABOUT'} TEXT2={'US'} /> */}
      </div>

      <section className="container sproduct my-5 pt-5">
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max'src={img3} width="120%" style={{paddingLeft:"-10px"}} alt=""/>
        </div>
        <div style={{paddingLeft:"100px"}}>
        <p>a statement that tells you how something or someone looks, sounds, etc. : words that describe something or someone. [count] Reporters called the scene “a disaster area,” and I think that was an accurate description. I applied for the position after reading the job description</p>
        <p>a statement that tells you how something or someone looks, sounds, etc. : words that describe something or someone. [count] Reporters called the scene “a disaster area,” and I think that was an accurate description. I applied for the position after reading the job description</p>
        <b>Our Mission</b>
        <p>a statement that tells you how something or someone looks, sounds, etc. : words that describe something or someone. [count] Reporters called the scene “a disaster area,” and I think that was an accurate description. I applied for the position after reading the job description</p>
        
      </div>
  </section>
        <div className='text-xl py-4'>
          <h1>WHY CHOOSE US</h1>
        </div>
        
        <div style={{display:"flex"}}>
          
          <div className='border' style={{padding:"10px"}}>
           <b>Quality Assurance:</b>
           <p className='text-gray-600'>a statement that tells you how something or someone looks, sounds, etc. : words that describe something or someone. [count] Reporters called the scene “a disaster area,” and I think that was an accurate description. I applied for the position after reading the job description</p> 
          </div>

          <div className='border' style={{padding:"10px"}}>
           <b>Convenience:</b>
           <p  className='text-gray-600'>a statement that tells you how something or someone looks, sounds, etc. : words that describe something or someone. [count] Reporters called the scene “a disaster area,” and I think that was an accurate description. I applied for the position after reading the job description</p> 
          </div>

          <div className='border' style={{padding:"10px"}}>
           <b style={{padding:"10px"}}>Exceptional Customer Service:</b>
           <p  className='text-gray-600' style={{padding:"10px"}}>a statement that tells you how something or someone looks, sounds, etc. : words that describe something or someone. [count] Reporters called the scene “a disaster area,” and I think that was an accurate description. I applied for the position after reading the job description</p> 
          </div>
        </div><br></br>

        <center>
         <h3>Subscribe now & get 20% off</h3><br></br>
         <p>for the position after reading the job description</p><br></br>
         <input placeholder="Enter your email"></input>
         <button style={{backgroundColor:"black",color:"white"}}>subscribe</button><br></br><br></br>
         </center>

         <div style={{backgroundColor:"grey",display:"flex",paddind:"10px"}}>

          <div style={{width:"500px",padding:"10px"}}>
                 <h3>EMPASSIST</h3>
                 <p style={{lineClamp:"1"}}>a statement that tells you how something or someone looks, sounds, etc. : words that describe something or someone. [count] Reporters called the scene “a disaster</p>
          </div>
     
          <div style={{paddingLeft:"200px"}}>
                 <h3>COMPANY</h3>
                 <p>Home</p>
                 <p>About us</p>
                 <p>Delivery</p>
                 <p>Privacy policy</p>
          </div>

          <div style={{paddingLeft:"300px"}}>
                <h3>GET IN TOUCH</h3>
                <p>+1-903-3983-378</p>
                <p>contactampassist.com</p>
          </div>

         </div>
      </div>
    // </div>
  )
}

export default Homeabout