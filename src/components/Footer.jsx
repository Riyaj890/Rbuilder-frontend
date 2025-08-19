import React from 'react'
import { MdOutlineEmail } from "react-icons/md";
import { MdOutlinePhoneAndroid } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <div className='bg text-center text-light p-5'>
      <h4>Contact Us</h4>
      <h6><MdOutlineEmail  className='fs-4'/> rBuilder@gmail.com</h6>
      <h6><MdOutlinePhoneAndroid className='fs-4' />9867456345</h6>
      <br />
      <h5>Connect With Us</h5>
      <div className='d-flex justify-content-center align-items-center'>
        <FaWhatsapp className='fs-4 me-3' />
        <FaInstagram className='fs-4 me-3' />
        <FaLinkedin className='fs-4 me-3'/>
        {/* icons */}
      </div>
      Designed & built with ❤️ using React
    </div>
  )
}

export default Footer
