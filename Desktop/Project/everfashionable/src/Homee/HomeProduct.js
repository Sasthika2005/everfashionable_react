import React, { useState } from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import { styled, alpha } from '@mui/material/styles';
import img1 from '../Components/Assets/Chair list.jpg';
import { pink } from '@mui/material/colors';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SearchIcon from '@mui/icons-material/Search';
import InputBase from '@mui/material/InputBase';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import { useNavigate } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';

const HomeProduct = () => {
 
  const[update,setupdate]=useState(0);
  const handlecart1 = () =>{
     setupdate(update+1);
  }
  const handlecart2 = () =>{
    setupdate(update-1);
  }
  const navigate=useNavigate();
  const handlecarthome = () =>{
    navigate("/homeapp");
  }
  const handlemainhome = () =>{
    navigate("/home");
  }
  const handlebutton = () =>{
    alert("ORDER PLACED SUCCESSFULLY!!!!");
  }
  
  
  const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }));
      
  const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    '&:hover': {
      backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginRight: theme.spacing(2),
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      marginLeft: theme.spacing(3),
      width: 'auto',
    },
  }));

  const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
      padding: theme.spacing(1, 1, 1, 0),
      // vertical padding + font size from searchIcon
      paddingLeft: `calc(1em + ${theme.spacing(4)})`,
      transition: theme.transitions.create('width'),
      width: '100%',
      [theme.breakpoints.up('md')]: {
        width: '20ch',
      },
    },
  }));
   

  return (
    <div>
      
      <style>
      {`
      //  .main{
      //   background-color:palevioletred;
      //   }
        .small-img-groups{
             display: flex;
             justify-content:space-between;
        }
        .small-img-col{
             flex-basis: 34%;
             cursor: pointer;
        }   
        .sproduct select{
        display:block;
        padding:10px 5px;
        }  
        .buy-btn{
        background: black;
        opacity:1;
        transition: 0.3s all;
        color:white;
        }
        
        .appbar ul li{
        display:inline-block;
        }
        .appbar{
        padding-left:650px;
        }
        
                    `}
            </style>
            <div className="main">
      {/* AppBar */}
         <Box position="static" sx={{ flexGrow: 1 }}>
      <AppBar sx={{backgroundColor:pink[500]}}>
        <Toolbar>
        <HomeIcon onClick={handlemainhome}/>
        <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search…"
              inputProps={{ 'aria-label': 'search' }}
            />
          </Search>

        <div className="appbar">
          <nav>
          <ul>
            <li onClick={handlecarthome}>Home</li>
            <li>Shop</li>
            <li><ShoppingCartIcon/></li>
          </ul>
          </nav>
        </div>
               
        </Toolbar>
      </AppBar>
      
    </Box>

    {/* <nav className="navbar navbar-expand-lg navbar-light bg-white py-3 fixed-top">
        </nav> */}
    <section className="container sproduct my-5 pt-5">
      <div className="row mt-5">
{/* leftSection */}
        <div className="col-lg-5 col-md-12 col-12">
               <img clasName="img-fluid w-100 pb-1" src={img1}alt="WHEELCHAIR" id="MainImg" width="100%"></img>

           <div className="small-img-groups">

            <div className="small-img-col">
                    <img src={img1} alt="" className="small-img" width="80%"></img>
            </div>

            <div className="small-img-col">
                    <img src={img1} alt="" className="small-img" width="80%"></img>
            </div>

            <div className="small-img-col">
                    <img src={img1} alt="" className="small-img" width="80%"></img>
            </div>

            <div className="small-img-col">
                    <img src={img1} alt="" className="small-img" width="80%"></img>
            </div> 

          </div> 
        </div>

{/* RightSection */}
<div className="col-lg-6 col-md-12 col-12">
       <h6>Home / T-shirt</h6>
       <h3 className="py-4">Men's Fashion T Shirt</h3>
       <h2>$139.00</h2>
       <select className="my-3">
        <option>Select Size</option>
        <option>XL</option>
        <option>XXL</option>
        <option>Small</option>
        <option>Large</option>
       </select><br></br>

       <button onClick={handlecart1} style={{margin:"10px", width:"30px"}}>+</button>
       {update}
       <button onClick={handlecart2} style={{margin:"10px", width:"30px"}}>-</button>
       <button className="buy-btn">Add To Cart</button><br></br>
       <button onClick={handlebutton} style={{backgroundColor:pink[500],width:"100px",height:"50px 50px"}}>PLACE ORDER</button>
      
       <h4 className="mt-5 mb-5">Product Details</h4>
       <span>Use the width property to change the width of the button: 250px 50% 100% Tip: 
        Use pixels if you want
         to set a fixed width and use percent for responsive </span>
   </div>
      </div>
      </section>

      <section id="featured" className="my-5 pb-5">
      </section>
      </div>
    </div>
  )
}

export default HomeProduct