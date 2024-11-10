import React, { useState } from 'react'
import classes from './UserNameInput.module.css'

const UserNameInput = ({...props}) => {
  return (
    <div>
    <input className={classes.input} {...props}/>
    </div>
  );
};

export default UserNameInput