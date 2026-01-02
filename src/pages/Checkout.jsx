import React from 'react'
import Container from '../Components/Container'
import BreadCrumb from '../Components/BreadCrumb'
import { BiChevronRightSquare } from "react-icons/bi";
import GamepadSmall from "../assets/GamepadSmall.png"
import MonitorSmall from "../assets/MonitorSmall.png"
import Bkash from "../assets/Bkash.png"
import Visa1 from "../assets/Visa1.png"
import Mastercard1 from "../assets/Mastercard1.png"
import Nagad from "../assets/Nagad.png"
import Btn from '../Components/Btn';

const Checkout = () => {
  return (
    <div>
      <Container>
        <div>
            <BreadCrumb/>
            <h1 className='text-[36px] mt-20'>Billing Details</h1>

            <div className='flex justify-between'>
              <div>
                <div className='mt-[48px]'> 
                    <h2 className='text-[#7D8184]'>First Name*</h2>
                    <input type="name" className='bg-[#F5F5F5] w-[470px] h-[50px] ' />
                </div>
                    <div className='mt-[32px]'> 
                    <h2 className='text-[#7D8184]'>Company Name</h2>
                    <input type="name" className='bg-[#F5F5F5] w-[470px] h-[50px] ' />
                </div>
                  <div className='mt-[32px]'> 
                    <h2 className='text-[#7D8184]'>Street Address*</h2>
                    <input type="name" className='bg-[#F5F5F5] w-[470px] h-[50px] ' />
                </div>
               <div className='mt-[32px]'> 
                    <h2 className='text-[#7D8184]'>Apartment, floor, etc. (optional)</h2>
                    <input type="name" className='bg-[#F5F5F5] w-[470px] h-[50px] ' />
                </div>
                 <div className='mt-[32px]'> 
                    <h2 className='text-[#7D8184]'>Town/City*</h2>
                    <input type="name" className='bg-[#F5F5F5] w-[470px] h-[50px] ' />
                </div>
                <div className='mt-[32px]'> 
                    <h2 className='text-[#7D8184]'>Phone Number*</h2>
                    <input type="name" className='bg-[#F5F5F5] w-[470px] h-[50px] ' />
                </div>
              <div className='mt-[32px]'> 
                    <h2 className='text-[#7D8184]'>Email Address*</h2>
                    <input type="email" className='bg-[#F5F5F5] w-[470px] h-[50px] ' />
                </div>

                <div className='flex gap-4 mt-6'>
                    <div className='text-[24px] hover:bg-red-500'><BiChevronRightSquare /></div>
                    <div><p>Save this information for faster check-out next time</p></div>
                </div>
                </div>




                <div className='mt-20'>
                    <div className='flex gap-6'>
                            <div className=''>
                                <img src={GamepadSmall} alt="" />
                            </div>
                           <div className='flex gap-[210px] items-center '>
                           <div><h2 className=''>LCD Monitor</h2></div>
                            <div><h2>$650</h2></div>
                           </div>
                    </div>
                       <div className='flex gap-6 mt-8'>
                            <div className=''>
                                <img src={MonitorSmall} alt="" />
                            </div>
                           <div className='flex gap-[210px] items-center '>
                           <div><h2 className=''>H1 Gamepad</h2></div>
                            <div><h2>$1100</h2></div>
                           </div>
                    </div>


                    
                    <div className='   '>
                    <div className=' pt-[24px]   '>
                        <div className='flex justify-between'>
                        <h3>Subtotal:</h3>
                        <h3>$1750</h3>
                        </div>
                        <div className='border-b-1 pt-[16px]'></div>
                    </div>
                     <div className=' pt-[24px]   '>
                        <div className='flex justify-between'>
                        <h3>Shipping:</h3>
                        <h3>Free</h3>
                        </div>
                        <div className='border-b-1 pt-[16px]'></div>
                    </div>

                     <div className=' pt-[24px]   '>
                        <div className='flex justify-between'>
                        <h3>Total:</h3>
                        <h3>$1750</h3>
                        </div>
                    </div>
                </div>
                  
                    <div className='mt-8 flex justify-between'>
                           <div className='flex gap-4'>
                            <div className='w-6 h-6 rounded-full border-1 border-black hover:bg-black '></div>
                            <div><h2>Bank</h2></div>
                           </div>

                           <div className=' flex gap-2 '>
                            <img src={Bkash} alt="" />
                            <img src={Visa1} alt="" />
                            <img src={Mastercard1} alt="" />
                            <img src={Nagad} alt="" />
                           </div>
                    </div>

                      <div className='flex gap-4 mt-8'>
                            <div className='w-6 h-6 rounded-full border-1 border-black hover:bg-black '></div>
                            <div><h2>Cash on delivery</h2></div>
                           </div>

                           <div className='flex mt-10 '>
                            <div className='px-4 py-2 border-1'>
                              <input type="text" placeholder='Coupon Code' />
                            </div>
                            <div className=''>
                              <Btn btn="Apply Coupon"/>
                            </div>
                           </div>

                           <div className='mt-10'>
                            <Btn btn="Place Order"/>
                           </div>
                </div>
            </div>

        </div>
      </Container>
    </div>
  )
}

export default Checkout
