import React, { useEffect, useState } from 'react'
import Container from '../Components/Container'

import List from '../Components/List'
import ListItem from '../Components/ListItem'
import Pagination from '../Components/Pagination'
import Skeleton from '../Components/Skeleton'
import BreadCrumb from '../Components/BreadCrumb'
import {  useDispatch } from 'react-redux'
import { filterReducer, ProductReducer } from '../ProductSlices/ProductSlices'




const Shop = () => {
 const [products,setProducts]  = useState([])

 const [loading,setLoading] = useState(false)

 const [value,setValue]  = useState(6)

 const [category,setCategory] = useState([])

 const dispatch = useDispatch()



  useEffect(()=>{
   fetch('https://dummyjson.com/products')
  .then(res => res.json())
   .then((data)=>{
    setProducts(data.products)
    setLoading(true)
    dispatch(ProductReducer(data.products))
   });
  },[])
  
  useEffect(()=>{
    const uniqueCategories = [...new Set(products.map(item => item.category))];
    setCategory(uniqueCategories)
  },[products])
  
  function handlefilter(item) {
   const filterItems = products.filter((categoryItem)=> categoryItem.category == item)
   dispatch(filterReducer(filterItems))
  }
 
  function handleAllproducts() {
    dispatch(ProductReducer(products))
  }

  return (
    <div className='border-t-2 border-gray-700 mt-4'>
      <Container>
           <BreadCrumb/>
        <div className=' flex  mt-[50px]  ' >
            <div className='w-[25%]  '>
                <h2 className='font-bold text-[20px] font-pops'>Shop by Category</h2>
                <div className='' >
                    <List className="text-[16px] font-pops ">

                        <ListItem className="pt-[15px] select-none " onClick={handleAllproducts} >All products</ListItem> 
                        { category.map((item,idx)=>(
                          <ListItem key={idx} className="pt-[15px] select-none " onClick={()=> handlefilter(item)} >{item}</ListItem>
                        ))

                        }
                    </List>
                </div>

                <div className='mt-10'>
                    <h2 className='text-[20px] font-bold font-pops'>Shop by Color</h2>
                    <div className='flex gap-2.5 mt-[15px]'>
                        <div className='w-[11px] h-[11px] rounded-full bg-black mt-2 '></div>
                        <h4 className=''>Color 1</h4>
                    </div>
                  <div className='flex gap-2.5 mt-[15px]'>
                        <div className='w-[11px] h-[11px] rounded-full bg-red-600 mt-2'></div>
                        <h4 className=''>Color 2</h4>
                    </div>
                     <div className='flex gap-2.5 mt-[15px]'>
                        <div className='w-[11px] h-[11px] rounded-full bg-[#00FF38] mt-2'></div>
                        <h4 className=''>Color 3</h4>
                    </div>
                </div>


            </div>

            <div className=' w-[75%] relative '>
               <div className='flex justify-end items-center gap-4 '>
                <h3>shop:</h3>
                <select name="" id="" onChange={(e)=> setValue(e.target.value)} className='px-4 py-2 border-1 rounded-[5px]'>
                  <option value="6">6</option>
                  <option value="9">9</option>
                  <option value="12">12</option>
                </select>

               </div>
              
              <div className='flex flex-wrap-reverse gap-5 mt-[30px]'>
                {  
                  loading ?
                 (<Pagination itemsPerPage={value} />)
                  : (
                    <>
                    <Skeleton/>
                    <Skeleton/>
                    <Skeleton/>
                    <Skeleton/>
                    <Skeleton/>
                    <Skeleton/>
                    </>
                  ) 
                }

                
              </div>

            </div>
        </div>
      </Container>
    </div>
  )
}

export default Shop
