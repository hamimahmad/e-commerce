import React from 'react'
import Container from './Container'
import Sectionheading from './Sectionheading'
import Card2 from './Card2'
import dog  from "../assets/dog.png"
import camera1 from "../assets/camera1.png"
import laptop from "../assets/laptop.png"
import curology from "../assets/curology.png"
import Slider from "react-slick";
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import Btn from './Btn'


const Explore = () => {
 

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
        // rows: 2,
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
    <div>
        <Container>
            <div className='mt-18'>
                <Sectionheading title="Our Products" heading="Explore Our Products"  />
                
                   <Slider {...settings} className='mt-10'>
                    <div>
                     <Card2 
                    img={dog}
                    title="Breed Dry Dog Food"
                    discountprice="100"
                    review="35"
                    />
                    <Card2 
                    img={dog}
                    title="Breed Dry Dog Food"
                    discountprice="100"
                    review="35"
                    />
                    </div>

                    <div>
                   <Card2 
                    img={camera1}
                    title="CANON EOS DSLR Camera"
                    discountprice="360"
                    review="95"
                    />
                    <Card2 
                    img={camera1}
                    title="CANON EOS DSLR Camera"
                    discountprice="360"
                    review="95"
                    />
                    </div>

                   <div>
                   <Card2 
                    img={laptop}
                    title="ASUS FHD Gaming Laptop"
                    discountprice="700"
                    review="325"
                    />
                    <Card2 
                    img={laptop}
                    title="ASUS FHD Gaming Laptop"
                    discountprice="700"
                    review="325"
                    />
                   </div>
                   <div>
                    <Card2 
                    img={curology}
                    title="Curology Product Set "
                    discountprice="500"
                    review="145"
                    />
                     <Card2 
                    img={curology}
                    title="Curology Product Set "
                    discountprice="500"
                    review="145"
                    />
                   </div>

                   <div>
                    <Card2 
                    img={curology}
                    title="Curology Product Set "
                    discountprice="500"
                    review="145"
                    />
                     <Card2 
                    img={curology}
                    title="Curology Product Set "
                    discountprice="500"
                    review="145"
                    />
                   </div>

                   </Slider>
                
                <div className='mt-[76px] flex justify-center items-center'>
                     <Btn btn="View All Products"/>
                </div>
               
            </div>
        </Container>
      
    </div>
  )
}

export default Explore
