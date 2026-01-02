import React from 'react'
import { RiDeleteBinLine } from "react-icons/ri";
import { GrCart } from "react-icons/gr";

import Flex from "./Flex"

const Card3 = ({img,title,discountprice,price}) => {
  return (
    <div>
     <div className="w-[270px] h-[335px] group ">
            <div className="relative overflow-hidden">
            <img src={img} alt="" />
            <div className="absolute top-0 left-0 w-full">
                <div className="absolute top-3 right-3 h-[76px]  ">
                    <div className="w-[34px] h-[34px] bg-white rounded-full flex pl-1 items-center  ">
                         <RiDeleteBinLine className='w-[24px] h-[24px]' />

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
         </div>
    </div>
  )
}

export default Card3
