import React, { useState } from 'react'
import TurtleImage from './UI/TurtleImage/TurtleImage'
import UserNameInput from './UI/UserNameInput/UserNameInput'
import PasswordInput from './UI/PasswordInput/PasswordInput'
import LoginButton from './UI/LoginButton/LoginButton'
import Class from '../styles/LoginForm.module.css'
import ForgotPass from './UI/ForgotPass/ForgotPass'
import { Link } from 'react-router-dom'

const SignUpForm = () => {
  const [pass, setPass] = useState('')
  const [repeatPass, setRepeatPass] = useState('')
  const [userName, setUserName] = useState('')
  const [error, setError] = useState('');
  const [errorPassNotSame, setPassNotSameError] = useState('');


  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!pass || !userName || !repeatPass) {
      setError('Please fill in all fields');
      return;
    }

    if (pass !== repeatPass) {
      setPassNotSameError('Password are not equals');
      return;
    }

    console.log('Name:', userName);
    console.log('Password:', pass);
    setUserName('');
    setPass('');
    setRepeatPass('')
    setError('');
  };

  const handlePass = (e) => {
    setPass(e.target.value)
    setError('');
    setPassNotSameError('')
  }

  const handleRepeatPass = (e) => {
    setRepeatPass(e.target.value)
    setError('');
    setPassNotSameError('')
  }

  const handleUserName = (e) => {
    setUserName(e.target.value)
    setError('');
  }

  return (
    <div className={Class.windowForm}>
      <h1 className={Class.label}>Jumboo Movies</h1>
      <TurtleImage />
      {(error && <h4 className={Class.errorLabel}>{error}</h4>) || (errorPassNotSame && <h4 className={Class.errorLabel}>{errorPassNotSame}</h4>)}

      <form className={Class.loginForm}>
        <UserNameInput value={userName} onChange={handleUserName} type='text' placeholder='Username' />
        <PasswordInput value={pass} onChange={handlePass} type='password' placeholder='Password' />
        <PasswordInput value={repeatPass} onChange={handleRepeatPass} type='password' placeholder='Repeat password' />
        <LoginButton onClick={handleSubmit} >Sign up</LoginButton>
      </form>

      <Link className={Class.signUp} to='/log-in'>Login</Link>
    </div>
  );
}

export default SignUpForm;