import React from 'react'
import Sectionheading from './Sectionheading'
import Container from './Container'
import Countdown from './Countdown'
import Flex from './Flex'
import Card from './Card'
import controller from "../assets/controller.png"
import keyboard from "../assets/keyboard.png"
import monitor from "../assets/monitor.png"
import chair from "../assets/chair.png"
import Slider from "react-slick";
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import Btn from './Btn'


const Flash = () => {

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
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay:true,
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
    <div>
        <Container >
            <div className='lg:mt-[154px] mt-2 lg:flex gap-[100px] items-end  '>
             <Sectionheading title="Today’s" heading="Flash Sales"  />
             <Countdown/>
            </div>
                <Slider {...settings} className='mt-10'>
                 <Card 
                img={controller}
                title="HAVIT HV-G92 Gamepad"
                price="160"
                discountprice="120"
                discountpercent="40"
                review="88"
                />

                <Card 
                img={keyboard}
                title="AK-900 Wired Keyboard"
                price="1160"
                discountprice="960"
                discountpercent="35"
                review="75"
                />

                <Card 
                img={monitor}
                title="IPS LCD Gaming Monitor"
                price="400"
                discountprice="370"
                discountpercent="30"
                review="99"
                />

               <Card 
                img={chair}
                title="S-Series Comfort Chair "
                price="400"
                discountprice="370"
                discountpercent="25"
                review="99"
                />
               <Card 
                img={controller}
                title="HAVIT HV-G92 Gamepad"
                price="160"
                discountprice="120"
                discountpercent="40"
                review="88"
                />
                </Slider>
             <div className='mt-[37px] flex justify-center items-center border-b-2 border-gray-300 pb-[60px]'>
               <Btn btn="View All Products "/>
             </div>
            
            
        </Container>
      
    </div>
  )
}

export default Flash
