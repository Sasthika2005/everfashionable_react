import React, { useState } from 'react'
import './Login.css'
import { useNavigate } from 'react-router-dom'
const Login = () => {

    const navigate=useNavigate();
    const handleChange = () =>{
        navigate("/signup")
    }

    // const handlesubmit = () =>{
    //   navigate("/home")
    // }
    // const mailregex ="^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$"
    const [username,setusername]  = useState("")
    const[password,setpassword] =  useState("")
    // const[email,setemail] = useState("")
    
    //state is used as booleanvalue here
    const[usererror,setusererror] =useState(false)
    const[passerror,setpasserror] = useState(false)
    // const[emailerror,setemailerror] = useState(false)

    const handleuser =(e)=>{
          setusername(e.target.value)
    }
    const handlepass =(e)=>{
         setpassword(e.target.value)
    }
    // const handlemail =(e)=>{
    //        setemail(e.target.value)
    // }
    const handlesubmit =(e)=>{
      //usename->statename
      //localhost/? ->extra rendering
      e.preventDefault();//it stops extra rendering

        if(username === "" && password=== ""){
           alert("Input Fields cannot be empty")
        }
        else if(username.length < 6)
        {
           setusererror(!usererror)
        }
        else if(password.length < 9)
        {
            setpasserror(!passerror)
        }
        // else if(email.test(mailregex)){
        //     setemailerror(!emailerror)
        // }
        else
        navigate("/home");

    }
  return (
    
    <body class="begin">
      <div>

                <h1 className="heading">EMPASSIST</h1>
    <div class="wrap">
       <h1>LOGIN</h1>
       
        <form action="" className="won">
               <div class="type1">
               <span class="icon fa fa-user"></span>
                <input type='text'onChange={handleuser} placeholder="Username"></input>
                {usererror && <p>Username atleast 6 characters</p> }
               </div>

               <div class="type1">
                <input type='Password' onChange={handlepass} placeholder="Password"></input>
                {passerror && <p>Password contains atleast 9 characters</p>}
               </div>
              
              <div class="type3">
               <label><input type="checkbox"></input>Remember me</label>
               <a href="#">Forgot Password</a>
               
              </div>

              <button type="submit" onClick={handlesubmit} class="btn" required>Login</button>

              <div class="account">
                <p>Don't have an account?<a href="#"><p onClick={handleChange}>Register</p></a></p>
              </div>
       </form> 
        </div>
   </div>
    </body>
   
  )
}

export default Login


