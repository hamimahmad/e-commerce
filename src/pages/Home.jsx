import React from 'react'
import Header from '../Components/Header'
import NavBar from '../Components/NavBar'
import Banner from '../Components/Banner'
import Flash from '../Components/Flash'
import Category from '../Components/Category'
import Products from '../Components/Products'
import Music from '../Components/Music'
import Explore from '../Components/Explore'
import Arrival from '../Components/Arrival'
import Customer from '../Components/Customer'
import Footer from '../Components/Footer'

const Home = () => {
  return (
   <>

    <Banner/>
    <Flash/>
   <Category/>
   <Products/>
   <Music/>
   <Explore/>
   <Arrival/>
   <Customer/>
   
   </>
  )
}

export default Home
