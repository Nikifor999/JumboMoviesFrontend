// src/App.js
import React from 'react';
import LoginForm from './Components/LoginForm';
import Class from './styles/App.module.css'

const App = () => {
  return (
    <div className={Class.body}>
      <LoginForm />
    </div>
  );
};

export default App;


