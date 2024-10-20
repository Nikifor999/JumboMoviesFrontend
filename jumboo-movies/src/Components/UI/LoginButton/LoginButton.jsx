import React from 'react'
import cl from './LoginButton.module.css'

const LoginButton = ({...props}) => {
  return (
    <div>
    <button className={cl.button} {...props}>Login</button>
    </div>
  )
}

export default LoginButton