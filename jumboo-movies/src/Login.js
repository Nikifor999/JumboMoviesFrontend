// src/Login.js
import React, { useState } from 'react';
import myImage from './sticker.png'

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    console.log('Email:', email);
    console.log('Password:', password);
    setEmail('');
    setPassword('');
    setError('');
  };

  const imgStyle = {
    maxWidth: '200px',
    height: 'auto',
    margin: 'auto',
    display: 'block'
};

  return (
    <div style={styles.container}>
      <div>


      <img style={imgStyle}  src={myImage} alt="Description of my" />

      </div>
      <h2>Login</h2>
      {error && <p style={styles.error}>{error}</p>}
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
        </div>
        <div style={styles.formGroup}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />
        </div>
        <button type="submit" style={styles.button}>Login</button>
      </form>
    </div>
  );
};

// Basic styles for the component
const styles = {


  container: {
    textAlign: 'center',
    backgroundColor: '#0066cc',
    padding: '40px',
    borderRadius: '15px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
    width: '350px',
    margin: '0 auto'
  },
  
  formGroup: {
    display: 'flex',
    flexDirection: 'column'
  },
  input: {
    width: '100%',
    padding: '10px',
    paddingLeft: '10px',
    borderRadius: '5px',
    border: 'none',
    backgroundColor: '#f0f0f0',
    fontSize: '16px'
  },
  button: {
    backgroundColor: '#fff',
    color: '#0a49a3',
    fontSize: '18px',
    padding: '10px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginBottom: '10px'
  },
  error: {
    color: 'red',
  },
};

export default Login;
