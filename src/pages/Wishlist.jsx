import React from 'react'
import Container from '../Components/Container'
import Card3 from '../Components/Card3'
import bag from "../assets/bag.png"
import Sectionheading from '../Components/Sectionheading'
import laptop from "../assets/laptop.png"
import Card4 from '../Components/Card4'
import keyboard from "../assets/keyboard.png"
import monitor from "../assets/monitor.png"
import controller from "../assets/controller.png"

const Wishlist = () => {
  return (
    <div>
      <Container>
        <div className='mt-20'>
            <div>
             <div className='flex justify-between'>
                <div>
                    <h2 className='text-[20px]'>Wishlist (2)</h2>
                </div>
                <div>
                    <button className='px-10 py-4 border-1 rounded-[5px] '>Move All To Bag</button>
                </div>
            </div>
 
         <div className='flex justify-between mt-20'> 
            <Card3 
             img={bag}
             title="Gucci duffle bag"
             discountprice="960"
             price="1160"
            />
           <Card3 
             img={bag}
             title="Gucci duffle bag"
             discountprice="960"
             price="1160"
            />
           <Card3 
             img={bag}
             title="Gucci duffle bag"
             discountprice="960"
             price="1160"
            />
         <Card3 
             img={bag}
             title="Gucci duffle bag"
             discountprice="960"
             price="1160"
            />
         </div>
            </div>

            <div className='mt-20'>
                <div className='flex justify-between'>
               <Sectionheading
                title="Just For You"
                />
                <div>
                    <button className='px-10 py-4 border-1 rounded-[5px] '>See All</button>
                </div>
                </div>

                <div className='mt-20 flex justify-between'>
                   <Card4
                    img={laptop}
                    title="ASUS FHD Gaming Laptop"
                    discountprice="960"
                    price="1160"
                    review="65"
                   />
                 <Card4
                    img={monitor}
                    title="ASUS FHD Gaming Laptop"
                    discountprice="960"
                    price="1160"
                    review="65"
                   />
                  <Card4
                    img={controller}
                    title="ASUS FHD Gaming Laptop"
                    discountprice="960"
                    price="1160"
                    review="65"
                   />
                   <Card4
                    img={keyboard}
                    title="ASUS FHD Gaming Laptop"
                    discountprice="960"
                    price="1160"
                    review="65"
                   />
                </div>
            </div>
        </div>
      </Container>
    </div>
  )
}

export default Wishlist
