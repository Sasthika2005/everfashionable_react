import React, { useState } from 'react'
import './Signup.css'
import { useNavigate } from 'react-router-dom'
const Signup = () => {

  // const mailregex ="^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$"

  const navigate=useNavigate();
  const handleBack = () =>{
    navigate("/");
  }
  const handleSignUp = () =>{
    navigate("/");
  }
    const[password,setpassword] =  useState("")
    const[email,setemail] = useState("")
    
    //state is used as booleanvalue here
    // const[usererror,setusererror] =useState(false)
    const[passerror,setpasserror] = useState(false)
    const[emailerror,setemailerror] = useState(false)

   
    const handlepass =(e)=>{
         setpassword(e.target.value)
    }
    const handlemail =(e)=>{
           setemail(e.target.value)
    }
    const handlesubmit =(e)=>{
      //usename->statename
      //localhost/? ->extra rendering
      e.preventDefault();//it stops extra rendering

        if(password=== "" && email===""){
           alert("Input Fields cannot be empty")
        }
        // else if(username.length < 6)
        // {
        //    setusererror(!usererror)
        // }
        else if(password.length < 9)
        {
            setpasserror(!passerror)
        }
        // else if(email.test(mailregex)){
        //     setemailerror(!emailerror)
        // }
        else
        navigate("/login");

    }
  return (
  
    <body class="signform">
      <div>
      <h1 className='loginheading'>EMPASSIST</h1>
    <div class="Sign_Up_form">
      <form>
        <h1>SignUp</h1>


        <input type="email" class="inputbox" onChange={handlemail} placeholder="Your Email"></input>
        {emailerror && <p>Invalid Email</p>}

        <input type="Password" class="inputbox" onChange={handlepass} placeholder="Password"></input>
        {passerror && <p>Password contains atleast 9 characters</p>}

      <div class="terms">
        <input type="checkbox"></input>
        <label>I agree to the terms and services</label>
      </div>

      <div class="sign">
        <button class="signbtn" className="signupbutton" onClick={handlesubmit} >
          <a href="">Sign Up</a></button>
      </div>

    
        <hr></hr>
        <p class="or">OR</p>
        <button class="loginbtn" className="signupbutton">Login With Google</button>
    

      <div class="signin">
        <label>
        <p>Do you have an account? <a href="#"><p onClick={handleBack}>Sign in</p></a></p>
        </label>
      </div>


      </form>
    </div>
    </div>
    </body>

  )
}

export default Signup
// const ErrorHandling = () => {
  
//   return (
//     <div>
//         <center>
//         <h1>Error Handling</h1>
//         <form>
//             <label>Username :</label>
//             <input onChange={handleuser}></input><br></br>
//             {usererror && <p>Username atleast 6 characters</p> }
//             <label>Password :</label>
//             <input onChange={handlepass}></input><br></br>
//             {passerror && <p>Password contains atleast 9 characters</p>}
//             <label>Email :</label>
//             <input onChange={handlemail}></input><br></br>
//              {emailerror && <p>Invalid Email</p>}
//             <button onClick={handlesubmit}>Login</button>
//         </form>
//         </center>
//     </div>
//   )
// }

// export default ErrorHandling