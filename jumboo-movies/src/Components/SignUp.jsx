import React, { useState } from 'react'
import TurtleImage from './UI/TurtleImage/TurtleImage'
import UserNameInput from './UI/UserNameInput/UserNameInput'
import PasswordInput from './UI/PasswordInput/PasswordInput'
import LoginButton from './UI/LoginButton/LoginButton'
import Class from '../styles/LoginForm.module.css'
import ForgotPass from './UI/ForgotPass/ForgotPass'
import { Link } from 'react-router-dom'

const SignUp = () => {
  const [pass, setPass] = useState('')
  const [userName, setUserName] = useState('')
  const [error, setError] = useState('');


  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!pass || !userName) {
      setError('Please fill in all fields');
      return;
    }

    console.log('Name:', userName);
    console.log('Password:', pass);
    setUserName('');
    setPass('');
    setError('');
  };

  const handlePass = (e) => {
    setPass(e.target.value)
    setError('');
  }

  const handleUserName = (e) => {
    setUserName(e.target.value)
    setError('');
  }

  return (
    <div className={Class.windowForm}>
      <h1 className={Class.label}>Jumboo Movies</h1>
      <TurtleImage />
      {error && <h4 className={Class.errorLabel}>{error}</h4>}
      <form className={Class.loginForm}>
        <UserNameInput value={userName} onChange={handleUserName} type='text' placeholder='Username' />
        <PasswordInput value={pass} onChange={handlePass} type='password' placeholder='Password' />
        <PasswordInput value={pass} onChange={handlePass} type='password' placeholder='Repeat password' />
        <LoginButton onClick={handleSubmit} />Sign up<LoginButton/>
      </form>
      <div className={Class.parent}>
        <ForgotPass>Forgot Password?</ForgotPass>
      </div>

      <Link className={Class.signUp} to='/sign-up'>Sign Up</Link>
    </div>
  );
}

export default SignUp;