import React from 'react'
import HomeChild from './HomeChild';
import HomeState from './HomeState';
import './HomeState.css';
const HomeParent = () => {
    var account="Home";
    var profile="Account";
    var message="Profile";

  return (
    <div>
      <HomeChild document={account} document1={profile} document2={message}/>
      <HomeState/>
    </div>
  )
}

export default HomeParent