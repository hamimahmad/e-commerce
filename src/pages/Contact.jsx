import React from 'react'
import Container from '../Components/Container'
import BreadCrumb from '../Components/BreadCrumb'
import phoneicons from "../assets/phoneicons.png"
import iconsmail from "../assets/iconsmail.png"
import Btn from '../Components/Btn'

const Contact = () => {
  return (
    <div>
      <Container>
        <div>
            <BreadCrumb/>
         <div className='flex justify-between mt-20'>
           <div className='w-[340px] h-[457px] shadow-lg pt-10 px-8.5 pb-14.5  '>
            <div className='flex gap-4 items-center' >
                 <img src={phoneicons} alt="" />
                 <h2>Call To Us</h2>
            </div>
            <div className='mt-6'>
                <h2>We are available 24/7, 7 days a week.</h2>
                <h2 className='pt-4'>Phone: +8801611112222</h2>
            </div>
            <div className='border-b-1 mt-8'></div>

          <div className='flex gap-4 items-center mt-8' >
                 <img src={iconsmail} alt="" />
                 <h2>Write To US</h2>
            </div>
            <div className='mt-7'>
                <p>Fill out our form and we will contact you within 24 hours.</p>
                <h2 className='mt-3'>Emails: customer@exclusive.com</h2>
                <h2 className='mt-3'>Emails: support@exclusive.com</h2>
            </div>
            
           </div>




            <div className='w-[800px] h-[457px] shadow-lg px-8 py-10'>
             <div className='flex justify-between '>
                <input type="text" placeholder='Your Name *' className='py-3.5 pr-[60px] pl-4 bg-[#F5F5F5] w-[235px] ' />
                <input type="text" placeholder='Your Email *' className='py-3.5 pr-[60px] pl-4 bg-[#F5F5F5] w-[235px] ' />
                <input type="text" placeholder='Your Phone *' className='py-3.5 pr-[60px] pl-4 bg-[#F5F5F5] w-[235px]' />
             </div>
             <div className='mt-6'>
                <input type="text" placeholder='Your Massage' className=' w-[737px] pt-[13px] pl-[14px] pb-[170px] pr-[608px] bg-[#F5F5F5] ' />
             </div>


             <div className='flex justify-end mt-9'>
                <Btn btn="Send Massage"/>
             </div>
            </div>
         </div>
 
        </div>
      </Container>
    </div>
  )
}

export default Contact
