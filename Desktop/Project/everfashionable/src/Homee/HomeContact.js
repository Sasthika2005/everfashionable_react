import React from 'react'
import img from '../Components/Assets/logo.png'

const HomeContact = () => {
  return (
    <div>
      
      <center>
        <h1>CONTACT US___</h1>
      </center>

    
     <section style={{display:"flex",paddingLeft:"200px"}} className="container my-5 pt-5">
        <div>
           <img  src={img} width="100%" alt=""></img>
        </div>
        <div>
           <h3>Our Store</h3><br></br><br></br>
            <p>54709 Willam Station</p>
            <p>Suite 350,Kuniyamuthur,Coimbatore</p><br></br><br></br>
            <p>Tel:(415) 555-0132</p><br></br>
            <p>Email: empassist.com</p>
        </div>
      </section>
        </div>
     
  )
}

export default HomeContact