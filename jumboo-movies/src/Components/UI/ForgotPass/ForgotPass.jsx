import React, { useState, useEffect } from 'react'
import Class from './ForgotPass.module.css'
import { Link } from 'react-router-dom'

const ForgotPass = ({children}) => {
  return (
    <div>
    <Link className={Class.forgotPass} to='/reset-pass'>{children}</Link>
    </div>
  )
}

export default ForgotPass