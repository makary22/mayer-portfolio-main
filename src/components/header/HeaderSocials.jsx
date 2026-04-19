import React from 'react'
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";




function HeaderSocials() {
  return (
        <div className="header_socials">
            <a href="https://www.linkedin.com/in/mayer-magdy-142b66320" target='_blank' rel="noreferrer"><FaLinkedin /></a>
            <a href="https://github.com/mayerzakaria" target='_blank' rel="noreferrer"><FaGithub /></a>
    
        </div>
  )
}

export default HeaderSocials