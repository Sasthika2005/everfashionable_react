// import React, { useState } from 'react'

// const Lab = () => {
//     const[sel,setsel]=useState("");;
//     const[task,settask]=useState([
//         {name:"Electronics"},
//         {name:"Fashion"},
//         {name:"Home"},
//         {name:"Toys"}
//     ])

//     const handleClick=(e)=>{
//         setsel(e.target.value);
//     }
//   return (
//     <div>
//         <center>
//         <select onClick={handleClick}>
//             {
//                 task.map((val,index)=>(
//                     <option key={index}>{val.name}</option>
//                 ))
//             }
//         </select>
//         <h1>Your Product</h1>
//         <h3>{sel}</h3>
//         </center>
//     </div>
//   )
// }

// export default Lab
import React, { Component } from 'react'

class Lab extends Component {
    state={islogin:false}

    handleChange=()=>{
        this.setState((PrevState)=>({
            islogin:!PrevState.islogin
        }))
    }
  render() {
    return (
      <div>
        <center>
        {
            this.state.islogin ? 
            (
                <div>
                   <h1>Welcome To User</h1>
                   <button onClick={this.handleChange}>Logout</button>
                </div>
            ) :
            (
                <div>
                   <button onClick={this.handleChange}>Login</button>
                
                </div>
            )
        }
        </center>
      </div>
    )
  }
}

export default Lab