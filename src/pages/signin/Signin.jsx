import React from 'react'
import './Signin.css'
import { auth } from '../../Firebase/connection'
import { createUserWithEmailAndPassword } from "firebase/auth"

function Signin() {
  const handleSubmit = (e) => {
    e.preventDefault()
    
    const email = e.target[0].value
    const pswrd = e.target[1].value

    createUserWithEmailAndPassword(auth, email, pswrd)
    .then((e) => console.log(e))
    .catch((err) => console.log(err))
    
    
  }
  return (
    <>
      <div className="form-container">
        <h2>Sign In</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email : </label>
          <input type="email" name="email" id="email" />
          <label htmlFor="password">Password : </label>
          <input type="password" name="password" id="password" />
          <input type="submit" onMouseDown={(e) => {e.currentTarget.style.cursor = "not-allowed"; e.currentTarget.onclick = ()=>{}} } value="SignIn" />
        </form>
      </div>
    </>
  )
}

export default Signin