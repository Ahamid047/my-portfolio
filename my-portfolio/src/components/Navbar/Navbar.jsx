import React from 'react'
import './Navbar.css'
// import logo from '../../assets/logo.svg'

const Navbar = () => {
  return (
     <div className='header'>
      
        {/* <img src={logo} alt=" " /> */}

        <img src="" alt="" />

        <div className='content'>
          <ul >
            <li ><a href="Home">Home</a></li>
            <li ><a href="About Me">About Me</a></li>
            <li ><a href="Services">Services</a></li>
            <li ><a href="Portfolio">Portfolio</a></li>
            <li ><a href="Conttact">Contact</a></li>
            
          </ul>



        </div>

        <div className='nav-connect'>Connect With Me</div>


    
    </div>
  )
}

export default Navbar