import React, { useEffect, useState } from 'react'
import Container from '../Components/Container'
import Frame1 from "../assets/Frame1.png"
import Frame2 from "../assets/Frame2.png"
import Frame3 from "../assets/Frame3.png"
import Frame4 from "../assets/Frame4.png"
import Frame5 from "../assets/Frame5.png"
import { FaStar } from "react-icons/fa";
import { FiPlus } from "react-icons/fi";
import { FaMinus } from "react-icons/fa";
import Btn from '../Components/Btn'
import { CiHeart } from "react-icons/ci";
import delivery1 from "../assets/delivery1.png"
import r1 from "../assets/r1.png"
import Sectionheading from '../Components/Sectionheading'
import Card from '../Components/Card'
import controller from "../assets/controller.png"
import keyboard from "../assets/keyboard.png"
import monitor from "../assets/monitor.png"
import chair from "../assets/chair.png"
import BreadCrumb from '../Components/BreadCrumb'
import { useParams } from 'react-router'
import { Rate } from 'antd';









const Productdetails = () => {

   let {id} = useParams();

  const [products,setProducts]  = useState([]);

  const [productsImages,setProductsImages] = useState([]);

  const [review,setReview] = useState(0);

 
    useEffect(()=>{
     fetch( `https://dummyjson.com/products/${id}`)
    .then(res => res.json())
     .then((data)=>{
      setProducts(data);
      console.log(data)
      setProductsImages(data.images);
      setReview(data.review)

       
     });
    },[])

   console.log(products)

  return (
    <div>
      <Container>
        <div>
           <BreadCrumb/>

              <div className='flex justify-between items-center'>
                <div className='flex gap-7.5 mt-20  '>
               <div>
                  {productsImages.map((image) => {
                    return <img src={image} alt='' className='w-[170px] h-[138px] my-5' />
                    
                  })

                  }
              </div>
              <div>
                <img src={products.thumbnail} alt="" className='w-[500px]' />
              </div>
            </div>
             

             <div className='mt-19  '>
              <h1 className='text-[24px] font-semibold '>{products.title}</h1>
              <div className='flex gap-4 items-center mt-4 '>
                <div className='flex gap-2'>
                 <Rate allowHalf defaultValue={2.5} />
                </div>
                <div className='text-gray-500 '>({products.reviews ? products.reviews.length : 0})</div>
                <div>|</div>
                <div className='text-[#00FF66]'>In Stock</div>
              </div>
              <h1 className='text-[25px] mt-3'>$192.00</h1>
              <p className='text-[14px] w-[373px] pt-4'>PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install & mess free removal Pressure sensitive.</p>
              <div className='border-b-1 border-gray-800 pt-4'></div>

              <div className='mt-[20px] flex items-center gap-6'>
                <h2 className='text-[20px] '>Colours:</h2>
                <div className='flex gap-2'>
                  <div className='w-5 h-5 rounded-full bg-[#E07575] three '></div>
                  <div className='w-5 h-5 rounded-full bg-[#E07575] three  '></div>
                </div>
              </div>

              <div className='mt-6 flex gap-6 items-center'>
                <h2 className='text-[20px]'>Size:</h2>
                <div className='flex gap-4 '>
                  <div className='px-2 py-2 border-1 rounded-[7px] hover:bg-red-500 hover:text-white'>XS</div>
                   <div className='px-3 py-2 border-1 rounded-[7px] hover:bg-red-500 hover:text-white'>S</div>
                    <div className='px-2.5 py-2 border-1 rounded-[7px] hover:bg-red-500 hover:text-white '>M</div>
                     <div className='px-3.5 py-2 border-1 rounded-[7px] hover:bg-red-500 hover:text-white'>L</div>
                      <div className='px-2 py-2 border-1 rounded-[7px] hover:bg-red-500 hover:text-white'>XL</div>
                </div>
              </div>

              <div className='mt-5 flex gap-4'>
                <div className=' w-[159px] border-2 flex justify-between items-center px-5.5 py-3  '>
                     <div className=''>
                      <FaMinus className='text-[20px]   ' />
                     </div>
                  
                  <h1 className='text-[20px]' >2</h1>
                   <FiPlus className='text-[20px]' />
                </div>
                 <Btn btn="Buy Now"/>
                  
                <div className=' w-10  rounded-[7px] px-0.5 pt-3 border-2'>
                    <CiHeart className='text-[30px]' />
                </div>
              </div>

              <div className='mt-5 border-2'>
                <div className='flex gap-4  pt-4 pl-4 pr-13 '>
                  <img src={delivery1} alt="" className='' />
                  <div>
                    <h1 className='font-medium'>Free Delivery</h1>
                    <h3 className='text-[16px] font-medium font-pops'>Enter your postal code for Delivery Availability</h3>
                    <div className='border-b-2'></div>
                  </div>
                </div>
                <div className='border-b-2 pt-4'></div>
                <div>
                  <div className='flex gap-4  pt-4 pl-4 pr-13 pb-4 '>
                  <img src={r1} alt="" className='' />
                  <div className=''>
                    <h1 className='font-medium'>Return Delivery</h1>
                    <h3 className='text-[16px] font-medium font-pops '>Free 30 Days Delivery Returns. Details</h3>
                  </div>
                </div>
                </div>
              </div>
              
             </div>

              </div>


           <div className='mt-[140px]'>
             <div>
                <Sectionheading title="Related Item" />
             </div>
            <div className='flex justify-between mt-10'>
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

            </div>

           </div>



            
        </div>
      </Container>
    </div>
  )
}

export default Productdetails
