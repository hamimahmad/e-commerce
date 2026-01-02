import React from 'react'
import Container from '../Components/Container'
import BreadCrumb from '../Components/BreadCrumb'
import Sideimage from "../assets/Sideimage.png"
import { AiOutlineDollarCircle } from "react-icons/ai";
import tom from "../assets/tom.png"
import emma from "../assets/emma.png"
import smith from "../assets/smith.png"
import { CiTwitter } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import Customer from '../Components/Customer';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";






const About = () => {

      const settings = {
        dots: true,
        infinite: true,
        speed: 3000,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
    appendDots: dots => (
      <div>
        <ul className='  '> {dots} </ul>
      </div>
    ),
    customPaging: ()  => (
      <div className='w-[12px] h-[12px] mt-7 rounded-full bg-[#7f7f7f] flex gap-[12px]'>
        
      </div>
    )
  };







  return (
    <div>
      <Container>
        <BreadCrumb/>
      </Container>
      <div className='flex justify-between pl-[380px]'>
        <div className='mt-[179px]'>
            <h1 className='text-[54px] font-semibold '>Our Story</h1>
            <p className='w-[525px] font-pops mt-10'>Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region. </p>
            <p className='w-[505px] font-pops mt-6 '>Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer.</p>
        </div>
        <div>
            <img src={Sideimage} alt="" />
        </div>
      </div>

      <Container>
        <div className="mt-[140px]">
            <div className='flex justify-between'>
                <div className='w-[270px] h-[230px] border-1 border-black px-12.5 py-8 hover:bg-red-400 '>
                   <div className='w-[80px] h-[80px] bg-gray-400 rounded-full relative m-auto hover:bg-red-300  '>
                    <div className='w-[58px] h-[58px] bg-black rounded-full absolute top-2.5 left-3 hover:bg-white  '>
                        <AiOutlineDollarCircle className='text-white absolute top-2 left-2 text-[40px] hover:text-black' />
                    </div>
                   </div>
                   <h1 className='text-[32px] font-bold pt-3 text-center hover:text-white '>10.5k </h1>
                   <h1 className='font-pops pt-2 text-center hover:text-white'>Sallers active our site</h1>
                </div>
               <div className='w-[270px] h-[230px] border-1 border-black px-12.5 py-8 hover:bg-red-400 '>
                   <div className='w-[80px] h-[80px] bg-gray-400 rounded-full relative m-auto hover:bg-red-300  '>
                    <div className='w-[58px] h-[58px] bg-black rounded-full absolute top-2.5 left-3 hover:bg-white  '>
                        <AiOutlineDollarCircle className='text-white absolute top-2 left-2 text-[40px] hover:text-black' />
                    </div>
                   </div>
                   <h1 className='text-[32px] font-bold pt-3 text-center hover:text-white '>10.5k </h1>
                   <h1 className='font-pops pt-2 text-center hover:text-white'>Sallers active our site</h1>
                </div>
                                <div className='w-[270px] h-[230px] border-1 border-black px-12.5 py-8 hover:bg-red-400 '>
                   <div className='w-[80px] h-[80px] bg-gray-400 rounded-full relative m-auto hover:bg-red-300  '>
                    <div className='w-[58px] h-[58px] bg-black rounded-full absolute top-2.5 left-3 hover:bg-white  '>
                        <AiOutlineDollarCircle className='text-white absolute top-2 left-2 text-[40px] hover:text-black' />
                    </div>
                   </div>
                   <h1 className='text-[32px] font-bold pt-3 text-center hover:text-white '>10.5k </h1>
                   <h1 className='font-pops pt-2 text-center hover:text-white'>Sallers active our site</h1>
                </div>
                                <div className='w-[270px] h-[230px] border-1 border-black px-12.5 py-8 hover:bg-red-400 '>
                   <div className='w-[80px] h-[80px] bg-gray-400 rounded-full relative m-auto hover:bg-red-300  '>
                    <div className='w-[58px] h-[58px] bg-black rounded-full absolute top-2.5 left-3 hover:bg-white  '>
                        <AiOutlineDollarCircle className='text-white absolute top-2 left-2 text-[40px] hover:text-black' />
                    </div>
                   </div>
                   <h1 className='text-[32px] font-bold pt-3 text-center hover:text-white '>10.5k </h1>
                   <h1 className='font-pops pt-2 text-center hover:text-white'>Sallers active our site</h1>
                </div>
            </div>

            <Slider className='mt-20' {...settings}>
               <div className=''>
                  <img src={tom} alt="" />
                  <h1 className='text-[32px] font-medium font-inter mt-6 '>Tom Cruise</h1>
                  <h1 className='font-pops text-[18px] mt-1'>Founder & Chairman</h1>
                  <div className='flex gap-4 mt-4'>
                    <CiTwitter className='text-[24px]' />
                    <FaInstagram className='text-[24px]' />
                    <FaLinkedinIn className='text-[24px]' />
                  </div>
               </div>
                   <div className=''>
                  <img src={emma} alt="" />
                  <h1 className='text-[32px] font-medium font-inter mt-6 '>Emma Watson</h1>
                  <h1 className='font-pops text-[18px] mt-1'>Managing Director</h1>
                  <div className='flex gap-4 mt-4'>
                    <CiTwitter className='text-[24px]' />
                    <FaInstagram className='text-[24px]' />
                    <FaLinkedinIn className='text-[24px]' />
                  </div>
               </div>
               <div className=''>
                  <img src={smith} alt="" />
                  <h1 className='text-[32px] font-medium font-inter mt-6 '>Will Smith</h1>
                  <h1 className='font-pops text-[18px] mt-1'>Product Designer</h1>
                  <div className='flex gap-4 mt-4'>
                    <CiTwitter className='text-[24px]' />
                    <FaInstagram className='text-[24px]' />
                    <FaLinkedinIn className='text-[24px]' />
                  </div>
               </div>

                 <div className=''>
                  <img src={smith} alt="" />
                  <h1 className='text-[32px] font-medium font-inter mt-6 '>Will Smith</h1>
                  <h1 className='font-pops text-[18px] mt-1'>Product Designer</h1>
                  <div className='flex gap-4 mt-4'>
                    <CiTwitter className='text-[24px]' />
                    <FaInstagram className='text-[24px]' />
                    <FaLinkedinIn className='text-[24px]' />
                  </div>
               </div>
                <div className=''>
                  <img src={smith} alt="" />
                  <h1 className='text-[32px] font-medium font-inter mt-6 '>Will Smith</h1>
                  <h1 className='font-pops text-[18px] mt-1'>Product Designer</h1>
                  <div className='flex gap-4 mt-4'>
                    <CiTwitter className='text-[24px]' />
                    <FaInstagram className='text-[24px]' />
                    <FaLinkedinIn className='text-[24px]' />
                  </div>
               </div>
            
            </Slider>



            <div className='mt-10'>
                <Customer/>
            </div>
        </div>
      </Container>
    </div>
  )
}

export default About
