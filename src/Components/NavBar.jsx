import React, { useState } from 'react'
import Container from './Container'
import logo from "../assets/logo.png"
import List from './List'
import ListItem from './ListItem'
import Flex from './Flex'
import { CiHeart } from "react-icons/ci";
import { GrCart } from "react-icons/gr";
import { CiSearch } from "react-icons/ci";
import { FaBars } from "react-icons/fa";
import { NavLink } from 'react-router';
import { useSelector } from 'react-redux'





const NavBar = () => {

    const data = useSelector((state)=> state.Allproducts.cart);

    const add = useSelector((state)=> state.Allproducts.heart)

    const [show,setShow] = useState(false)
     function handleclick() {
        setShow(!show)
     }
    return (
        <nav className='mt-10 '>
            <Container>
                <Flex className=" relative justify-between items-center" >
                    <div>
                        <NavLink to="/Checkout">
                                  <img src={logo} alt="" />
                        </NavLink>
                            
                    
                        
                    </div>
                    
                      <div className={` ${!show ? "hidden" : "block"} bg-gray-900 lg:bg-transparent p-5 lg:p-0 lg:flex gap-10 items-center text-white lg:text-black  absolute lg:static top-10 left-0 w-full lg:w-auto z-10`}>
                         <div>
                        <List className="lg:flex gap-12 text-[20px] leading-10 lg:leading-6">
                            <ListItem className="one">
                                <NavLink to="/">
                                       Home
                                </NavLink>
                           </ListItem>
                               <ListItem className="one">
                                <NavLink to="/shop">
                                       Shop
                                </NavLink>
                           </ListItem>
                            <ListItem className="two">
                                <NavLink to="/Contact">
                                        Contact
                                </NavLink>
                                    
                                </ListItem>
                                <NavLink to="/About">
                                     <ListItem className="one">About</ListItem>
                                </NavLink>
                            
                            <NavLink to="/Singup">
                                    <ListItem className="two">Sign Up</ListItem>
                            </NavLink>
                            
                        </List>
                    </div>

                    <div className='lg:flex gap-[24px] '>
                       <Flex className=" lg:flex items-center  ">
                        <div className='  relative'>
                            <input className=' w-[243px]  text-[15px] py-[7px] pl-5 pr-3 bg-[#F5F5F5] text-black mt-3 lg:mt-0' type="text" placeholder='What are you looking for?' />
                            <CiSearch className='absolute top-2 right-3 text-[20px] text-black  mt-3 lg:mt-0 ' />
                        </div>
                        </Flex>
                        
                       <Flex className=" lg:flex text-[28px] gap-4 mt-3 lg:mt-0">
                            

                          <NavLink to="/wishlist">
                           <div className='relative cursor-pointer'>
                            <CiHeart  />
                            <span className=' absolute top-[-20px] left-[20px] px-2 py-1 bg-red-500 text-white rounded-full text-xs '>{add.length}</span>
                            </div>
                            </NavLink>

                            <NavLink to="/cart">
                           <div className='relative cursor-pointer'>
                            <GrCart  />
                            <span className=' absolute top-[-20px] left-[20px] px-2 py-1 bg-red-500 text-white rounded-full text-xs '>{data.length}</span>
                            </div>
                            </NavLink>

                        </Flex>
                    
                    </div>

                  </div>

                    
                  <FaBars  onClick={handleclick} className='lg:hidden block ' />

                </Flex>
            </Container>
        </nav>
    )
}

export default NavBar
