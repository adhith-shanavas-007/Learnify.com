import React from 'react'
import "./About.css"
import about_img from "../../assets/about.png"
import play_icon from  "../../assets/play-icon.png"
const About = () => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={about_img} alt="" className='about-img'/>
            <img src={play_icon} alt="" className='play-icon'/>
        </div>
        <div className="about-right">

            <h3>ABOUT UNIVERSITY</h3>
            <h2>Nurturing Tomorrow's Leaders Today</h2>
            <p>Embark on a transformation education journey with our university's comprehensive education program. our cutting-edge curriculam is designed to empower students with the knowledge,skills,and experiences need to excel in the dynamic field of education.</p>
             <p>Through immersive learning experiences, expert faculty guidance, and hands-on training, our program cultivates future educators who are not only skilled but visionary. Whether you're passionate about early childhood development, educational leadership, or innovative teaching methods, our curriculum adapts to your aspirations and equips you to make a lasting impact in diverse learning environments.</p>
             <p>Join a vibrant academic community where collaboration, creativity, and critical thinking are at the heart of every lesson. With access to state-of-the-art resources, real-world internships, and global perspectives, you'll graduate not just with a degree—but with the confidence and capability to lead, inspire, and transform the future of education.</p>
        </div>
      
    </div>
  )
}

export default About
