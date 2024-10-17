// src/App.js
import React from 'react';
import Login from './Login';

const App = () => {
  return (
    <div style={body}>
      <Login />
    </div>
  );
};

export default App;

const body = {
  backgroundColor: '#0a49a3',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
}
