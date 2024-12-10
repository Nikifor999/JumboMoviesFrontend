import React, { useState } from 'react';
import TurtleImage from './UI/TurtleImage/TurtleImage';
import UserNameInput from './UI/UserNameInput/UserNameInput';
import PasswordInput from './UI/PasswordInput/PasswordInput';
import LoginButton from './UI/LoginButton/LoginButton';
import Class from '../styles/LoginForm.module.css';
import ForgotPass from './UI/ForgotPass/ForgotPass';
import { Link, useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie'; // Import js-cookie for cookie management

const LoginForm = () => {
  const [pass, setPass] = useState('');
  const [userName, setUserName] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!pass || !userName) {
      setError('Please fill in all fields');
      return;
    }

    console.log('Name:', userName);
    console.log('Password:', pass);

    // Replace this URL with your actual backend login endpoint
    try {
      const response = await fetch('http://26.152.64.74:8080/jumboo_movies/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ login: userName, password: pass }),
      });

      const data = await response.json();

      const jwtToken = data.accessToken;
      const expirationTimeInSeconds = data.expirationTime;

      // Convert expiration time from seconds to days
      const expirationTimeInDays = expirationTimeInSeconds / (60 * 60 * 24);
      if (response.ok) {
        // Store the access token in cookies
        Cookies.set('accessToken', jwtToken, { expires: expirationTimeInDays, secure: true}); // expires in 1 day

        // Store the username in cookies
        Cookies.set('userLogin', userName, { expires: expirationTimeInDays, secure: true });

        // Navigate to the profile page
        navigate('/profile');
      } else {
        setError(data.message || 'Invalid credentials');
        // Clear the input fields on invalid login
        setUserName('');
        setPass('');
      }
    } catch (error) {
      console.error('Error during login:', error);
      setError('A network error occurred');
    }
  };

  const handlePass = (e) => {
    setPass(e.target.value);
    setError('');
  };

  const handleUserName = (e) => {
    setUserName(e.target.value);
    setError('');
  };

  return (
    <div className={Class.windowForm}>
      <h1 className={Class.label}>Jumboo Movies</h1>
      <TurtleImage />
      {error && <h4 className={Class.errorLabel}>{error}</h4>}
      <form className={Class.loginForm} onSubmit={handleSubmit}>
        <UserNameInput value={userName} onChange={handleUserName} type='text' placeholder='Username' />
        <PasswordInput value={pass} onChange={handlePass} type='password' placeholder='Password' />
        <LoginButton type="submit">Login</LoginButton>
      </form>
      <div className={Class.parent}>
        <ForgotPass>Forgot Password?</ForgotPass>
      </div>
      <Link className={Class.signUp} to='/sign-up'>Sign Up</Link>
    </div>
  );
};

export default LoginForm;
