import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

const About = ({setPlayState}) => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about_img}alt="" className='about-img'/>
        <img src={play_icon}alt="" className='play-icon' onClick={()=>{setPlayState(true)}}/>
      </div>

      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Polishing Tomorrow's Leaders Today</h2>
        <p>Welcome to our esteemed institution, a beacon of knowledge and innovation. With a rich history dating back over a century, our university stands as a testament to academic excellence and intellectual growth. We offer a diverse array of undergraduate and postgraduate programs, each designed to challenge and inspire our students, equipping them with the skills and knowledge to excel in their chosen fields.</p>
        <p>Welcome to our esteemed institution, a beacon of knowledge and innovation. With a rich history dating back over a century, our university stands as a testament to academic excellence and intellectual growth. We offer a diverse array of undergraduate and postgraduate programs, each designed to challenge and inspire our students, equipping them with the skills and knowledge to excel in their chosen fields.</p>
        <p>At the heart of our university is a commitment to innovation and societal impact.  Join us and become part of a legacy of excellence.</p>
      </div>
    </div>
  )
}

export default About
