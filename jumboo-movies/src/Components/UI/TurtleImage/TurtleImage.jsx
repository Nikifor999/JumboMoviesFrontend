import React from 'react'
import myImage from '../../../images/sticker.png'
import classes from './TurtleImage.module.css'

const TurtleImage = () => {
  return (
    <div>
        <img className={classes.imgStyle}  src={myImage} alt="Transparent Image" />
    </div>
  )
}

export default TurtleImage