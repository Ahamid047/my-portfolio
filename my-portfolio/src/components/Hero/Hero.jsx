import React from 'react'
import './Hero.css'
import profile from '../../assets/profile.png'

const Hero = () => {
    return (
        <div className='hero'>
            <img src={profile} alt="" />
            <h1><span>I'm Abdul Hamid, </span>frontened developer based in INDIA.</h1>
            <p>I am a frontend developer from New Delhi, India with 2 year of experiance in multiple projects </p>

            <div className='hero-action'>
                <div className='hero-connect'>Connect With Me</div>
                <div className='hero-resume'>My resume</div>
            </div>

        </div>
    )
}

export default Hero