import React, { Component } from 'react'
import HomeStateChild from './HomeStateChild'
import HomeState2 from './HomeState2';

class HomeState extends Component {

    state={val:0,change:"Welcome To User🙏",fname:"",items:"",type:"",buy:""};
    
    handleOrder = () =>{
        this.setState({change:"Order Placed Successfully!👍"})
    }
    // handleCart = ()=>{
    //     this.setState({val:this.state.val+1}); 
    // }
    handleview = () =>{
      this.setState({val:this.state.val+1});
    }
    handlename = (a) =>{
      this.setState({fname:a.target.value})
    }
    handleitems = (b) =>{
      this.setState({items:b.target.value})
    }
    handletype = (c) =>{
      this.setState({type:c.target.value})
    }
    handlebuy = (d) =>{
      this.setState({buy:d.target.value})
    }
  render() {
    return (
      <div className="image">

      <center>
        <h1 style={{marginTop:"-280px",fontFamily:"sans-serif",color:"white"}}>{this.state.change}</h1>
      </center>
        <form style={{paddingTop:"300px"}}>
          <h4>FirstName
           <input onChange={this.handlename}></input></h4><br></br>

          <h4>Ordered Items
          <input onChange={this.handleitems}></input></h4><br></br>
          
          <h4>TypeOfPurchase
          <input onChange={this.handletype}></input></h4><br></br>

          <h4>BuyProduct
          <input onChange={this.handlebuy}></input></h4><br></br>
          
    
          <div style={{paddingLeft:"1000px",marginTop:"-200px"}}>
          <HomeStateChild name1={this.state.fname} name2={this.state.items} name3={this.state.type} name4={this.state.buy} name5={this.state.val}/>
          </div>
        </form>
        <center>
        <div style={{paddingTop:"250px"}}>
          <h1>ADD TO CART</h1>
           <HomeState2/>
      <button class="place"style={{width:"10%",backgroundColor:"purple",marginTop:"-500px",marginTop:"10px"}} onClick={this.handleOrder}>Place Order</button>
      
       
     </div>
      </center>
       
      </div>
    )
  }
}

export default HomeState