import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import { styled, alpha } from '@mui/material/styles';
import img1 from '../Components/Assets/img1.png';
import { pink } from '@mui/material/colors';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SearchIcon from '@mui/icons-material/Search';
import InputBase from '@mui/material/InputBase';
import { useNavigate } from 'react-router-dom';
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
import Fab from '@mui/material/Fab';
import FavoriteIcon from '@mui/icons-material/Favorite';
import HomeIcon from '@mui/icons-material/Home';
import img2 from '../Components/Assets/Chair list.jpg';
import img3 from '../Components/Assets/standassist.webp';
import img4 from '../Components/Assets/WHEEL CHAIR.webp';
import img5 from '../Components/Assets/Answer desk Support.avif';
import img6 from '../Components/Assets/Wall Mount.png';
import img7 from '../Components/Assets/Driving HandiCap Equipment.jpg';
import img8 from '../Components/Assets/Gadgets for disabeled hands.webp';
import img9 from '../Components/Assets/Ankel Recovery Exerciser.jpg';
import img10 from '../Components/Assets/Patient Transfer WheelChair.webp';
import img11 from '../Components/Assets/Walker.jpeg';
import img12 from '../Components/Assets/Walking Seat with Seat.webp';
import img13 from '../Components/Assets/Gadgets for disabeled hands.webp';
import img14 from '../Components/Assets/standassist.webp';
import img15 from '../Components/Assets/Wall Mount.png';
import img16 from '../Components/Assets/Answer desk Support.avif';
import img17 from '../Components/Assets/Walking Seat with Seat.webp';

const HomeApp = () => {

  const navigate=useNavigate();
  
  const handlecarthome = () =>{
    navigate("/homeapp");
  }
  const handlecartproduct = () =>{
    navigate("/homeproduct");
  }
  const handlemainhome = () =>{
    navigate("/home");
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
        // .main{
        // background-color:palevioletred;
        // }
        .appbar1 ul li{
        display:inline-block;
        }
        .appbar1{
        padding-left:650px;
        }

        .cartproduct{
        
        width:300px;
    height: 280px;
    display: inline-block;
    border-radius:  10px;
    padding: 15px 35px;
    box-sizing: border-box;
    /* line-height: normal; */
    cursor: pointer;
    margin: 10px 15px;
    background: url('c:\Users\ACER\Downloads\david-knudsen-4s-D0CAI6UQ-unsplash.jpg');
    background-position: center;
    background-size: cover;
    transition: transform 0.5s;
   border: 2px solid black;
    
        }
  
   .cart1{
   display:flex;
   padding-top:100px;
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

        <div className="appbar1">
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


    <div className="cart1">

        <div className="cartbox" onClick={handlecartproduct}>

        <div className=" cartproduct">
             <img src={img2} alt="" width="100%"></img>
        </div>
        
          <h8 className="ps-5">Chair Lift</h8><br></br>
          <h5 className="ps-5">$ 200.00</h5>
          <Stack spacing={1} className="ps-5">
      {/* <Rating name="half-rating" defaultValue={2.5} precision={0.5} /> */}
      <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
    </Stack>
    
        </div>

        <div className="cartbox">
        <div className=" cartproduct">
             <img src={img4} alt="" width="100%"></img>
        </div>
        <h8 className="ps-5">Electronic wheelchair</h8><br></br>
          <h5 className="ps-5">$ 200.00</h5>
          <Stack spacing={1} className="ps-5">
      <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
  
    </Stack>
        </div>


        <div className="cartbox">
        <div className=" cartproduct">
             <img src={img3} alt="" width="100%"></img>
        </div>
        <h8 className="ps-5">Stand Assist</h8><br></br>
          <h5 className="ps-5">$ 200.00</h5>
          <Stack spacing={1} className="ps-5">
      {/* <Rating name="half-rating" defaultValue={2.5} precision={0.5} /> */}
      <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
    </Stack>
        </div>


        <div className="cartbox">
        <div className=" cartproduct">
             <img src={img5} alt="" width="110%" height="100%"></img>
        </div>
        <h8 className="ps-5">Answer Desk Support</h8><br></br>
          <h5 className="ps-5">$ 200.00</h5>
          <Stack spacing={1} className="ps-5">
      {/* <Rating name="half-rating" defaultValue={2.5} precision={0.5} /> */}
      <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
    </Stack>

        </div>


    </div>

    <div className="cart1">

<div className="cartbox">
<div className=" cartproduct">
             <img src={img6} alt="" width="110%" height="100%"></img>
        </div>
  <h8 className="ps-5">Wall Mount</h8><br></br>
  <h5 className="ps-5">$ 200.00</h5>
  <Stack spacing={1} className="ps-5">
{/* <Rating name="half-rating" defaultValue={2.5} precision={0.5} /> */}
<Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
</Stack>


</div>

<div className="cartbox">
<div className=" cartproduct">
             <img src={img7} alt="" width="110%" height="100%"></img>
        </div>
<h8 className="ps-5">Driving HandiCap Equipment</h8><br></br>
  <h5 className="ps-5">$ 200.00</h5>
  <Stack spacing={1} className="ps-5">
{/* <Rating name="half-rating" defaultValue={2.5} precision={0.5} /> */}
<Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
</Stack>

</div>


<div className="cartbox">
<div className=" cartproduct">
             <img src={img8} alt="" width="110%" height="100%"></img>
        </div>
<h8 className="ps-5">Gadgets for disabeled hands</h8><br></br>
  <h5 className="ps-5">$ 200.00</h5>
  <Stack spacing={1} className="ps-5">
{/* <Rating name="half-rating" defaultValue={2.5} precision={0.5} /> */}
<Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
</Stack>

</div>


<div className="cartbox">
<div className=" cartproduct">
             <img src={img9} alt="" width="110%" height="100%"></img>
        </div>
<h8 className="ps-5">Ankel Recovery Exerciser</h8><br></br>
  <h5 className="ps-5">$ 200.00</h5>
  <Stack spacing={1} className="ps-5">
{/* <Rating name="half-rating" defaultValue={2.5} precision={0.5} /> */}
<Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
</Stack>

</div>


</div>
<div className="cart1">

<div className="cartbox">
<div className=" cartproduct">
             <img src={img10} alt="" width="110%" height="100%"></img>
        </div>
  <h8 className="ps-5">Patient Transfer WheelChair</h8><br></br>
  <h5 className="ps-5">$ 200.00</h5>
  <Stack spacing={1} className="ps-5">
{/* <Rating name="half-rating" defaultValue={2.5} precision={0.5} /> */}
<Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
</Stack>


</div>

<div className="cartbox">
<div className=" cartproduct">
             <img src={img11} alt="" width="110%" height="100%"></img>
        </div>
<h8 className="ps-5">Walker</h8><br></br>
  <h5 className="ps-5">$ 200.00</h5>
  <Stack spacing={1} className="ps-5">
{/* <Rating name="half-rating" defaultValue={2.5} precision={0.5} /> */}
<Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
</Stack>

</div>


<div className="cartbox">
<div className=" cartproduct">
             <img src={img12} alt="" width="110%" height="100%"></img>
        </div>
<h8 className="ps-5">Walking Seat with Seat</h8><br></br>
  <h5 className="ps-5">$ 200.00</h5>
  <Stack spacing={1} className="ps-5">
{/* <Rating name="half-rating" defaultValue={2.5} precision={0.5} /> */}
<Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
</Stack>

</div>


<div className="cartbox">
<div className=" cartproduct">
             <img src={img13} alt="" width="110%" height="100%"></img>
        </div>
<h8 className="ps-5">Gadgets for disabeled hands</h8><br></br>
  <h5 className="ps-5">$ 200.00</h5>
  <Stack spacing={1} className="ps-5">
{/* <Rating name="half-rating" defaultValue={2.5} precision={0.5} /> */}
<Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
</Stack>

</div>


</div>
<div className="cart1">

<div className="cartbox">
<div className=" cartproduct">
             <img src={img14} alt="" width="110%" height="100%"></img>
        </div>
  <h8 className="ps-5">StandAssist</h8><br></br>
  <h5 className="ps-5">$ 200.00</h5>
  <Stack spacing={1} className="ps-5">
{/* <Rating name="half-rating" defaultValue={2.5} precision={0.5} /> */}
<Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
</Stack>


</div>

<div className="cartbox">
<div className=" cartproduct">
             <img src={img15} alt="" width="110%" height="100%"></img>
        </div>
<h8 className="ps-5">Wall Mount</h8><br></br>
  <h5 className="ps-5">$ 200.00</h5>
  <Stack spacing={1} className="ps-5">
{/* <Rating name="half-rating" defaultValue={2.5} precision={0.5} /> */}
<Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
</Stack>

</div>


<div className="cartbox">
<div className=" cartproduct">
             <img src={img16} alt="" width="110%" height="100%"></img>
        </div>
<h8 className="ps-5">Answer Desk Support</h8><br></br>
  <h5 className="ps-5">$ 200.00</h5>
  <Stack spacing={1} className="ps-5">
{/* <Rating name="half-rating" defaultValue={2.5} precision={0.5} /> */}
<Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
</Stack>
</div>


<div className="cartbox">
<div className=" cartproduct">
             <img src={img17} alt="" width="110%" height="100%"></img>
        </div>
<h8 className="ps-5">Walking Seat with Seat</h8><br></br>
  <h5 className="ps-5">$ 200.00</h5>
  <Stack spacing={1} className="ps-5">
{/* <Rating name="half-rating" defaultValue={2.5} precision={0.5} /> */}
<Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
</Stack>

</div>


</div>
   </div>
    </div>
  )
}

export default HomeApp