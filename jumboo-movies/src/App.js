// src/App.js
import React from 'react';
import LoginForm from './Components/LoginForm';
import Class from './styles/App.module.css'
import { BrowserRouter } from 'react-router-dom';
import AppRouter from './Components/AppRouter';
import Navbar from './Components/Navbar';
import api from './services/api'; // Import the configured axios instance


const App = () => {
  return (
    <BrowserRouter>
      {/* <Navbar /> */}
      <AppRouter />
    </BrowserRouter>
  );
};

export default App;


