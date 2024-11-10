import React from 'react'
import SignUpForm from '../Components/SignUp'
import Class from '../styles/App.module.css'

const SignUp = () => {
  return (
    <div className={Class.body}>
      <SignUpForm/>
    </div>
  )
}

export default SignUp