import React, { useState } from 'react'
import Container from './Container'
import Flex from './Flex'
import List from './List'
import ListItem from './ListItem'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import banner from "../assets/banner.png"
import { IoIosArrowForward } from "react-icons/io";
import { BiCategory } from "react-icons/bi";



const Banner = () => {

  const settings = {
        dots: true,
        infinite: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
    appendDots: dots => (
      <div>
        <ul className='absolute -top-15 lg:-top-19 lg:left-[40%] left-[35%]  '> {dots} </ul>
      </div>
    ),
    customPaging: ()  => (
      <div className='w-[12px] h-[12px]  rounded-full bg-[#7f7f7f] flex gap-[12px]'>
        
      </div>
    )
  };

  const [showCategory,setShowCategory] = useState(false)

  function handleCategory()  {
    setShowCategory(!showCategory)
    
  }

    return (
        <div className='border-t-2 border-gray-300 mt-[16px] '>
            <Container>
                <div className='lg:flex'>
                    <BiCategory className='lg:hidden text-4xl pt-3' onClick={handleCategory} />
                    <div className= {` ${showCategory ? "block" : "hidden"} lg:block lg:w-[217px] lg:h-[344px] lg:pl-0 pl-4`} >
                        <List className=" text-[16px] border-r-2 border-gray-300 font-normal ">
                            <div className=''>
                            <div className="flex gap-[51px] ">
                              <ListItem className="pt-[40px]">Woman’s Fashion</ListItem>
                              <div className='pt-[50px]'>
                                <IoIosArrowForward />
                              </div>
                            
                            </div>
                            <div className="flex gap-[75px] ">
                              <ListItem className="pt-[16px]">Men’s Fashion</ListItem>
                              <div className='pt-[25px]'>
                                <IoIosArrowForward />
                              </div>
                            </div>
                            <ListItem className="pt-[16px]">Electronics</ListItem>
                            <ListItem className="pt-[16px]">Home & Lifestyle</ListItem>
                            <ListItem className="pt-[16px]">Medicine</ListItem>
                            <ListItem className="pt-[16px]">Sports & Outdoor</ListItem>
                            <ListItem className="pt-[16px]">Baby’s & Toys</ListItem>
                            <ListItem className="pt-[16px]">Groceries &  </ListItem>
                            <ListItem className="pt-[16px]">Health & Beauty</ListItem>
                            </div>
                        </List>
                    </div>
                  

                    <div className=' lg:w-[892px] mt-2  lg:mt-10 ml-0 lg:ml-[49px]  '>
                        <Slider {...settings}>
                            <div>
                                <img src={banner} alt="" />
                            </div>
                            <div>
                                <img src={banner} alt="" />
                            </div>
                             <div>
                                <img src={banner} alt="" />
                            </div>
                            <div>
                                <img src={banner} alt="" />
                            </div>
                           <div>
                                <img src={banner} alt="" />
                            </div>

                        </Slider>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Banner
