import React, { useState, useEffect } from 'react'
import Class from './ForgotPass.module.css'

const ForgotPass = ({children}) => {
  return (
    <div>
    <a className={Class.forgotPass} href='//'>{children}</a>
    </div>
  )
}

export default ForgotPass