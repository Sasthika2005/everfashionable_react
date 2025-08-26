import React from 'react'
import DehazeIcon from '@mui/icons-material/Dehaze';
import './Home.css'
import { useNavigate } from 'react-router-dom'
const Home = () => {
    const navigate=useNavigate();

    const handleProduct = () =>{
        navigate("/homeapp");
    }
    const handlelogin = () =>{
        navigate("/");
    }
    const handlesignup = () =>{
        navigate("/signup");
    }
    const handleabout = () =>{
        navigate("/homeabout")
    }
    const handlecontact = () =>{
        navigate("/homecontact");
    }
    
  return (
    <div>
        <div className="containers">
            <div className="navbar">
               {/* <img src="https://png.pngtree.com/png-clipart/20190614/original/pngtree-menu-vector-icon-png-image_3791388.jpg" alt="" className="menu"></img> */}
                <nav>
                    <ul>
                        <li onClick={handlelogin}><a href=""/>LOGIN</li>
                        <li onClick={handlesignup}><a href=""/>SIGNUP</li>
                        <li onClick={handleabout}><a href=""/>ABOUT</li>
                        <li onClick={handlecontact}><a href=""/>CONTACT</li>

                    </ul>
                </nav>
                <div style={{paddingLeft:"20px"}}>
              <DehazeIcon/>
                 </div>
            </div>

            <div className="row">
                <div className="col">
                <h1 className="amp">EMPASSIST</h1>
                <button type=" button" className="homebutton">Explore</button><br></br>
 
                </div>

                <div className="col">
                    
                    <div className="col1">
                    <div className="card card1" onClick={handleProduct}>
                        <h5>BUY PRODUCT</h5>
                        {/* <p className="home">nkjkhjhnkjkhjhnkjkhjhnkjkhjh</p> */}
                    </div>

                    <div className="card card2">
                        <h5 style={{textAlign:"",paddingBottom:"140px"}}>GET ASSISTANCE</h5>
                        {/* <p className="home">nkjkhjhnkjkhjhnkjkhjhnkjkhjh</p> */}
                    </div>
                    </div>

                    {/* <div className="col2">
                    <div className="card card3">
                        <h5>Buy Product</h5>
                        {/* <p className="home">nkjkhjhnkjkhjhnkjkhjhnkjkhjh</p> */}
                    {/* </div> */}

                    {/* <div className="card card4">
                        <h5>Buy Product</h5> */}
                        {/* <p className="home">nkjkhjhnkjkhjhnkjkhjhnkjkhjh</p> */}
                    {/* </div>
                    </div>  */}

                </div>
            </div>
        </div>
    </div>
  )
}

export default Home