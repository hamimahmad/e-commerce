import React from 'react'
import Container from './Container'
import { IoArrowBack } from "react-icons/io5";
import { IoArrowForwardSharp } from "react-icons/io5";
import Cellphone from "../assets/Cellphone.png"
import Computer from "../assets/Computer.png"
import SmartWatch from "../assets/SmartWatch.png"
import Camera from "../assets/Camera.png"
import Headphone from "../assets/Headphone.png"
import Gamepad from "../assets/Gamepad.png"
import Sectionheading from './Sectionheading';
 import { IoIosPhonePortrait } from "react-icons/io";
 import Slider from "react-slick";
 import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";




const Category = () => {
   function SampleNextArrow(props) {
   const {  onClick } = props;
   return (
     <div
       className="absolute top-0 right-0 lg:overflow-visible overflow-hidden " 
       
       onClick={onClick}
     >
       <div className='w-11.5 h-11.5 bg-secondary rounded-full absolute -top-20 right-0 flex justify-center items-center'>
         <FaArrowRight className='text-black text-2xl' />
 
       </div>
       </div>
   );
 }
 
 function SamplePrevArrow(props) {
   const {  onClick } = props;
   return (
     <div
       className="absolute top-0 right-0 lg:overflow-visible overflow-hidden"
       onClick={onClick}
     >
       <div className='w-11.5 h-11.5 bg-secondary rounded-full absolute -top-20 right-15 flex justify-center items-center o'>
         < FaArrowLeft    className='text-black text-2xl'  />
       </div>
 
       </div>
   );
 }
     var settings = {
        infinite: true,
        speed: 1000,
        slidesToShow: 6,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
    nextArrow: <SampleNextArrow />,
     prevArrow: <SamplePrevArrow />,
     responsive: [
       {
         breakpoint: 1024,
         settings: {
           slidesToShow: 3,
           slidesToScroll: 3,
           infinite: true,
           dots: true
         }
       },
       {
         breakpoint: 600,
         settings: {
           slidesToShow: 2,
           slidesToScroll: 2,
           initialSlide: 2
         }
       },
       {
         breakpoint: 480,
         settings: {
           slidesToShow: 1,
           slidesToScroll: 1
         }
       }
     ]
   };

    return (
        <>
            <Container>
                <div className='mt-[80px]'>
                  <Sectionheading  title="Categories" heading='Browse By Category'/>
                   <Slider {...settings} className='  mt-[60px]'>
                         
                        <div className='w-[170px] h-[145px] box hover:bg-primary hover:text-white '>
                            <IoIosPhonePortrait className='w-[80px] h-[49px] mt-[25px] lg:ml-[58px] ml-[85px] text-center ' />

                         {/* <img src={Cellphone} alt="" className='mt-[25px] ml-[57px] hover:bg-white' /> */}
                         <h2 className='mt-[16px] text-center text-[16px] font-medium'>Phones</h2>
                        </div>

                        <div className='w-[170px] h-[145px] box  hover:bg-primary hover:text-white '>
                            <img src={Computer} alt="" className='mt-[25px]  lg:ml-[70px] ml-[95px]' />
                             <h2 className='mt-[16px] text-center text-[16px] font-medium'>Computers</h2>
                        </div>
                        <div className='w-[170px] h-[145px] box  hover:bg-primary hover:text-white '>
                            <img src={SmartWatch} alt="" className='mt-[25px] lg:ml-[70px] ml-[95px]' />
                             <h2 className='mt-[16px] text-center text-[16px] font-medium'>SmartWatch</h2>
                        </div>
                        <div className='w-[170px] h-[145px]  bg-[#DB4444] rounded-[5px]'>
                          <img src={Camera} alt="" className='mt-[25px] lg:ml-[70px] ml-[95px]' />
                          <h2 className='mt-[16px] text-center text-[16px] font-medium text-white'>Camera</h2>
                        </div>
                        <div className='w-[170px] h-[145px] box  hover:bg-primary hover:text-white '>
                            <img src={Headphone} alt="" className='mt-[25px] lg:ml-[70px] ml-[95px]' />
                            <h2 className='mt-[16px] text-center text-[16px] font-medium'>HeadPhones</h2>
                        </div>
                        <div className='w-[170px] h-[145px] box  hover:bg-primary hover:text-white '>
                            <img src={Gamepad} alt="" className='mt-[25px] lg:ml-[70px] ml-[95px]' />
                             <h2 className='mt-[16px] text-center text-[16px] font-medium'>Gaming</h2>
                        </div>
                                                <div className='w-[170px] h-[145px] box hover:bg-primary hover:text-white '>
                            <IoIosPhonePortrait className='w-[80px] h-[49px] mt-[25px] lg:ml-[58px] ml-[85px] ' />

                         {/* <img src={Cellphone} alt="" className='mt-[25px] ml-[57px] hover:bg-white' /> */}
                         <h2 className='mt-[16px] text-center text-[16px] font-medium'>Phones</h2>
                        </div>
                    
                   </Slider>


                 <div className='border-b-2 border-gray-300 mt-[70px]'></div>
                </div>
            </Container>
        </>
    )
}

export default Category
