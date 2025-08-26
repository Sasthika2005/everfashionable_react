import React, { Component } from 'react'
import HomeStateChild from './HomeStateChild';

class HomeState2 extends Component {
    state={numm:0};
    handlebut = () =>{
        this.setState({numm:this.state.numm+1});
    }
    handlebut1 = () =>{
        this.setState({numm:this.state.numm-1});
    }
  render() {
    return (
        <div>
      <button onClick={this.handlebut}>+</button>
      <HomeStateChild namee={this.state.numm}/>
      <button onClick={this.handlebut1}>-</button>
      
      </div>
    )
  }
}

export default HomeState2