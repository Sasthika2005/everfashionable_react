import React from 'react'
import { useNavigate } from 'react-router-dom'

const HomeChild = (props) => {

   const arrclass=["wheelchairs and walking aids","hearing and vision aids","artificial limbs","communication aids"]
   const groceryclass=[" bathing aids"," walking frames"," bed levers"," stair lifts"]
   
   const navigate=useNavigate();
   const handlehome = () =>{
    navigate('/home');
   }
  return (
    <div>
    <div style={{backgroundColor:'blue',display:'flex',padding:'10px'}}>
       <h2 style={{paddingLeft:'20px',paddingTop:'10px'}}>EMPASSIST</h2>
       <div style={{display:'flex',marginLeft:'800px'}}>
           <p><h3 onClick={handlehome}>{props.document}</h3></p>
           <p style={{marginLeft:'50px'}}><h3>{props.document1}</h3></p>
           <p style={{marginLeft:'50px'}}><h3>{props.document2}</h3></p>
       </div>
    </div>
    
    {/* <div style={{backgroundColor:'pink',width:'100%',padding:'30px'}}>
        <input type="text" value="GIVE&BUY CLOTH" style={{textAlign:'center',border:'2px solid black',borderRadius:'10px',marginLeft:'300px',width:'10%'}}></input>

        <input type="text" value="GIVE CLOTH & GET MONEY" style={{textAlign:'center',border:'2px solid black',borderRadius:'10px',marginLeft:'100px',width:'10%'}}></input>

        <input type="text" value="BUY CLOTH" style={{textAlign:'center',border:'2px solid black',borderRadius:'10px',marginLeft:'100px',width:'10%'}}></input>
    </div> */}

<div style={{paddingTop:"100px",backgroundColor:"palegoldenrod",paddingLeft:"350px"}}>  

  <div>
        <h1>Health Equipment</h1>
      <ol>
      {
         arrclass.map((value,index)=>(
            <li key={index}>{value}</li>
         ))
      }
      </ol>
      </div>
      
      <div style={{paddingLeft:"400px",marginTop:"-100px"}}>
      <h1>Day-to-day Equipment</h1>
      <ol>
        {
          groceryclass.map((value1,index1)=>(
          <li key={index1}>{value1}</li>
          ))
        }
      </ol>
</div>

      </div>

    </div>

  )
}

export default HomeChild