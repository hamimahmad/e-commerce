import React from 'react'
import Flex from './Flex'

const Sectionheading = ({title,heading}) => {
  return (
    <div className=' '>
          <div className='lg:flex items-center  gap-4 '>
            <div className='w-5 h-10 bg-[#DB4444] rounded-[3px]'></div>
            <h6 className='text-[#db4444] leading-5 text-[18px] tracking-[1px] font-semibold font-pops'>{title}</h6>
          </div>

        <div>
          <h2 className='text-[36px] leading-12 tracking-[3px] font-semibold lg:mt-6 mt-0 font-inter'>{heading}</h2>
        </div>
      
    </div>
  )
}

export default Sectionheading
