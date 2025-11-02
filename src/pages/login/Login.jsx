import React from 'react'
import './Login.css'
import { auth } from '../../Firebase/connection'
import { signInWithEmailAndPassword } from "firebase/auth"

function Login() {
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const email = e.target[0].value
    const pswrd = e.target[1].value

    await signInWithEmailAndPassword(auth, email, pswrd)
    .then((e) => console.log(e))
    .catch((err) => console.log(err))
    
    
  }
  return (
    <>
      <div className="form-container">
        <h2>Log In</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email : </label>
          <input type="email" name="email" id="email" />
          <label htmlFor="password">Password : </label>
          <input type="password" name="password" id="password" />
          <input type="submit" onMouseDown={(e) => {e.currentTarget.style.cursor = "not-allowed"; console.log(e);
          ; e.currentTarget.parentElement.onsubmit = (e)=>{e.preventDefault()}} } value="Log-in" />
        </form>
      </div>
    </>
  )
}

export default Login