import React, { useState } from 'react'
import classes from './PasswordInput.module.css'

const PasswordInput = ({...props}) => {

  return (
    <div>
    <input className={classes.input} {...props}/>
    </div>
  )
}

export default PasswordInput