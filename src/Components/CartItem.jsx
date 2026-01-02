import React from 'react'
import monitorsmall from "../assets/MonitorSmall.png"
import icon from "../assets/icon.png"
import { useDispatch } from "react-redux";
import {QuantityDecreement, QuantityIncreement, removeReducer, SubTotalReducer} from "../ProductSlices/ProductSlices"
import { IoIosArrowUp } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import Item from 'antd/es/list/Item';





const CartItem = ({productImage,title,price,id,quan}) => {

  let dispatch = useDispatch();


  const handleRemove = ()=> {
       dispatch(removeReducer(id))
  }

  const handleIncrement = ()=> {
    dispatch(QuantityIncreement(id))
    dispatch(SubTotalReducer())
  }

  const handleDecrement = ()=> {
    dispatch(QuantityDecreement(id))
    dispatch(SubTotalReducer())
  }


  return (
    <div>
           <div className='py-6 px-10 shadow-sm flex justify-between mt-10 items-center '>
                       <div className=''>
                           <div className='flex gap-5 items-center '>
                               <div className='relative'>
                                   <img src={icon} alt="" className='absolute top-[-4px] left-[-9px] cursor-pointer' onClick={handleRemove} />
                                   <img src={productImage} alt="" className='w-15 h-15' />
                               </div>
                               
                               <h3 className=''>{title.slice(0,12)}</h3>
                           </div>
                       </div>
                       <h3>{price}</h3>
                       <div>
                       <div name="" id="" className='px-4 py-2 border-1 rounded-[5px] flex gap-4  items-center'>
                           <h2 className='font-pops'>{quan}</h2>
                           <div>
                            <IoIosArrowUp className='cursor-pointer' onClick={handleIncrement} />
                            <IoIosArrowDown className='cursor-pointer' onClick={handleDecrement} />
                           </div>
                       </div>
                       </div>
                       <h3>{Number(quan * price).toFixed(2)}</h3>
                      </div>
    </div>
  )
}

export default CartItem
