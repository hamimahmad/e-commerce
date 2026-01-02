import React from 'react'
import Container from './Container'
import { TbChartArrows } from "react-icons/tb";
import Qr from "../assets/Qr.png"
import google from "../assets/google.png"
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { HiOutlineClock } from "react-icons/hi";
import { VscSend } from "react-icons/vsc";






const Footer = () => {
  return (
    <div>
      <footer className='bg-black  mt-[140px]'>
        <Container>
          <div className='pt-20 lg:flex grid grid-cols-1 justify-center lg:justify-between  lg:text-justify text-center   '>
            <div>
                <h1 className='font-bold text-[24px] font-inter text-white'>Exclusive</h1>
                <h2 className='font-medium text-[20px] font-pops text-white mt-6'>Subscribe</h2>
                <h3 className='font-pops text-white mt-6'>Get 10% off your first order</h3>
                <div className='relative'>
              <input   type="email" placeholder='Enter your email' className='border-1 border-white px-4 py-3 mt-4 rounded-sm w-full text-white ' />
              <VscSend className='absolute top-7 text-white right-4 text-2xl cursor-pointer'  />
            </div>
            </div>

            <div>
              <h2 className='font-medium font-pops text-[20px] text-white mt-7 lg:mt-0'>Support</h2>
              <h3 className='text-white lg:mt-6 mt-2'> 111 Bijoy sarani, Dhaka, <span className='block'> DH 1515, Bangladesh.</span></h3>
              <h3 className='text-white lg:mt-4 mt-2'>exclusive@gmail.com</h3>
              <h3 className='text-white lg:mt-4 mt-2'>+88015-88888-9999</h3>
            </div>


            <div>
               <h2 className='text-[20px] text-white font-medium'>Account</h2>
               <h3 className='text-white mt-6'>My Account</h3>
               <h3 className='font-pops text-white mt-4'>Login / Register</h3>
               <h3 className='text-white mt-4'>Cart</h3>
               <h3 className='text-white mt-4'>Wishlist</h3>
               <h3 className='text-white mt-4'>Shop</h3>
            </div>

            <div>
                <h2 className='text-[20px] text-white font-medium'>Quick Link</h2>
                <h3 className='text-white mt-6'>Privacy Policy</h3>
                <h3 className='text-white mt-4'>Terms Of Use</h3>
                <h3 className='text-white mt-4'>FAQ</h3>
                <h3 className='text-white mt-4'>Contact</h3>
            </div>


            <div>
                <h2 className='text-[20px] text-white font-medium'>Download App</h2>
                <h5 className='text-[12px] text-gray-500 font-medium mt-6'>Save $3 with App New User Only</h5>
                <div className='flex justify-center gap-2 mt-2.5'>
                    <img src={Qr} alt="" />
                    <img src={google} alt="" />
                </div>
                <div className='flex lg:justify-between  justify-center gap-6  mt-6.5 '>
                   <FaFacebookF className='text-white' />
                   <FaTwitter className='text-white' />
                   <FaInstagram className='text-white' />
                   <FaLinkedinIn className='text-white' />
                </div>
            </div>
          </div>
         
        </Container>
         <div className='border-b-1 border-white mt-15'>
         </div>
         <div className='flex mt-4.5 justify-center items-center'>
          <HiOutlineClock className='text-white ' />
          <h3 className='text-white pl-[6px]'>Copyright Rimel 2025. All right reserved</h3>
         </div>
      </footer>
    </div>
  )
}

export default Footer
