import React from 'react'
import Flex from "./Flex"
import { BsEye } from "react-icons/bs";

import { FaStar } from "react-icons/fa";
import { GrCart } from "react-icons/gr";

const Card4 = ({img,title,discountprice,price,review}) => {
  return (
    <div>
          <div>
     <div className="w-[270px] h-[335px] group ">
            <div className="relative overflow-hidden">
            <img src={img} alt="" />
            <div className="absolute top-0 left-0 w-full">
                <div className="absolute top-3 right-3 h-[76px]  ">
                    <div className="w-[34px] h-[34px] bg-white rounded-full flex pl-1 items-center  ">
                         <BsEye className="w-[24px] h-[24px]" />

                    </div>
                </div>
            </div>
            <div className="font-pops font-medium bg-black text-white py-2 text-center w-full absolute -bottom-10 group-hover:bottom-0 duration-150 ease-in-out ">
                <div className='flex gap-2 justify-center'>
                    <GrCart className='text-[22px]' />
                    <a href="#">Add to cart</a>
                </div>
                
            </div>
            </div>
            
           <h2 className="font-pops text-[18px] tracking-[0.5px] font-semibold mt-4">{title}</h2>
           <Flex className="flex gap-3 font-[Poppins] text-[16px] font-medium mt-2">
            <h3 className="text-[#db4444]">${discountprice}</h3>
            <h3 className="text-[#7f7f7f] line-through">${price}</h3>
           </Flex>
             <div className="flex gap-1 items-center mt-2">
                       
                       <FaStar className="text-[#FFAD33] " />
                       <FaStar className="text-[#FFAD33]" />
                       <FaStar className="text-[#FFAD33]" />
                       <FaStar className="text-[#FFAD33]" />
                       <FaStar className="text-[#FFAD33]" />
                       <p className="ml-2 text-[#7f7f7f] text-[14px] font-semibold">({review})</p>
                      </div>
         </div>
    </div>
    </div>
  )
}

export default Card4
