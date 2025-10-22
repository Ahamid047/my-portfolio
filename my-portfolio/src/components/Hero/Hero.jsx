import React from 'react'
import './Hero.css'
import profile from '../../assets/profile.png'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
    return (
        <div id='home' className='hero'>
            <img src={profile} alt="" />
            <h1><span>I'm Abdul Hamid, </span>frontend developer based in INDIA.</h1>
            <p>I am a frontend developer from New Delhi, India with 2 year of experiance in multiple projects </p>

            <div className='hero-action'>
                <div className='hero-connect'><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me </AnchorLink></div>
                <div className='hero-resume'>My resume</div>
            </div>

        </div>
    )
}

export default Hero