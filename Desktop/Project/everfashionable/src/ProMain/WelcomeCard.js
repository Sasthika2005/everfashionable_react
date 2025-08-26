import React from 'react'

const WelcomeCard = () => {
  return (
    <center>
    <div style={styles.shop}>
        <h1>Welcome to Our Shop!!</h1>
        <p>We are glad you are here Explore and Enjoy!!</p>
        <h6>Thank You for Shopping</h6>
    </div>
    </center>
  )
}
const styles={
    shop:{
        borderRadius:"8px",
        textAlign:"center",
        borderShadow:"0 4px 8px",
        padding:"20px",
        maxWidth:"600px",

        backgroundColor:"lightgrey",
    }
}

export default WelcomeCard