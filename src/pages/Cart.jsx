import React from 'react'
import Container from '../Components/Container'
import Btn from '../Components/Btn'
import BreadCrumb from '../Components/BreadCrumb'
import CartItem from '../Components/CartItem'
import { useSelector } from 'react-redux'



const Cart = () => {

  
 const Product = useSelector((state)=> state.Allproducts.cart);
 const Subtotal = useSelector((state)=> state.Allproducts.Subtotal);

 
  


  return (
    <div>
      <Container>
        <div>
          <BreadCrumb/>

            <div className='mt-20'>
               <div className='py-6 px-10 shadow-sm flex justify-between'>
                <h3>Product</h3>
                <h3>Price</h3>
                <h3>Quantity</h3>
                <h3>Subtotal</h3>
               </div>
              {
                Product.map((item,idx)=>{
                  return(
                <CartItem
                  id={item.id}
                  key={idx} 
                  productImage={item.thumbnail}
                  title={item.title}
                  price={item.price}
                  quan={item.quan}
                  />
                  )
                })
                
              }
              
               <div className='mt-6 flex justify-between'>
                <button className='py-4 px-12 border-1 rounded-[5px] font-medium '>Return To Shop</button>
                 <button className='py-4 px-12 border-1 rounded-[5px] font-medium '>Update Cart</button>
               </div>
            </div>


            <div className='mt-20 flex justify-between '>
                <div className=' w-[50%] flex gap-4' >
                    <div className=' w-[300px] h-[56px] pt-[16px] pl-[24px] pr-[70px] border-1 rounded-[5px]'>
                         <input type="text" placeholder='Coupon Code'  />
                    </div>
                    <Btn btn="Apply Coupon" />
                </div>


                <div className=' w-[50%] border-2 '>
                    <h2 className='text-[20px] font-medium pt-[32px] pl-[24px]'>Cart Total</h2>
                    <div className=' pt-[24px] pl-[24px] pr-[24px] '>
                        <div className='flex justify-between'>
                        <h3>Subtotal:</h3>
                        <h3>${Number(Subtotal).toFixed(2)}</h3>
                        </div>
                        <div className='border-b-1 pt-[16px]'></div>
                    </div>
                     <div className=' pt-[24px] pl-[24px] pr-[24px] '>
                        <div className='flex justify-between'>
                        <h3>Shipping:</h3>
                        <h3>Free</h3>
                        </div>
                        <div className='border-b-1 pt-[16px]'></div>
                    </div>

                     <div className=' pt-[24px] pl-[24px] pr-[24px] '>
                        <div className='flex justify-between'>
                        <h3>Total: {Number(Subtotal).toFixed(2)}</h3>
                        <h3></h3>
                        </div>
                         <div className=' flex justify-center items-center pt-[16px] pb-[32px]'>
                             <Btn btn="Procees to checkout"/>
                         </div>
                    </div>
                </div>
            </div>
        </div>
      </Container>
    </div>
  )
}

export default Cart
