import React from 'react'
import '../assets/css/header.css'



//component name must start from capital
const HeaderComponent = () => {
  return (
    <div className='header'>
      <div className='port'>Virat Kohli</div>
      <nav className='nav'>
        <ul>
          <li>India</li>
          <li>Royal Challengers Banglore</li>
          <li>Cricketer</li>
        </ul>
      </nav>
    </div>
  )
}

export default HeaderComponent