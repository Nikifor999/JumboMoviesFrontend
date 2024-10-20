// src/App.js
import React from 'react';
import LoginForm from './Components/LoginForm';
import Class from './styles/App.module.css'
import { BrowserRouter } from 'react-router-dom';
import AppRouter from './Components/AppRouter';

const App = () => {
  return (
    <BrowserRouter>
    <AppRouter/>
    </BrowserRouter>
  );
};

export default App;


