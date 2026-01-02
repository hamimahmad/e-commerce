import React from 'react'
import Container from './Container'
import delivery from "../assets/delivery.png"
import service from "../assets/service.png"
import money from "../assets/money.png"

const Customer = () => {
  return (
    <div>
      <Container>
        <div className='mt-[136px] lg:flex justify-center items-center lg:pl-0 pl-30 gap-[83px]'>
           <div className='w-[249px] h-[161px]'>
            <div className='flex justify-center items-center'>
                <img src={delivery} alt=""  />
            </div>         
            <h3 className='font-semibold text-[18px] font-pops mt-[24px]  '><span className='block'>FREE AND FAST DELIVERY</span></h3>
            <h4 className='text-[14px] font-pops mt-[8px]'>Free delivery for all orders over $140</h4>
           </div>
            <div className='w-[249px] h-[161px]'>
            <div className='flex justify-center items-center'>
                <img src={service} alt=""  />
            </div>         
            <h3 className='font-semibold text-[18px] font-pops mt-[24px] text-center'><span className='block'>24/7 CUSTOMER SERVICE</span></h3>
            <h4 className='text-[14px] font-pops mt-[8px] text-center'>Friendly 24/7 customer support</h4>
           </div>
           <div className='w-[249px] h-[161px]'>
            <div className='flex justify-center items-center'>
                <img src={money} alt=""  />
            </div>         
            <h3 className='font-semibold text-[18px] font-pops mt-[24px] text-center '><span className='block'>MONEY BACK GUARANTEE</span></h3>
            <h4 className='text-[14px] font-pops mt-[8px] text-center'>We reurn money within 30 days</h4>
           </div>
        </div>
      </Container>
    </div>
  )
}

export default Customer
