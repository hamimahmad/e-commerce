import React from 'react'
import Container from './Container'

import Sectionheading from './Sectionheading';
import Card from './Card';
import Cart from "../assets/Cart.png"
import bag from "../assets/bag.png"
import speaker from "../assets/speaker.png"
import tabil from "../assets/tabil.png"
import Btn from './Btn';

const Products = () => {

    
    return (
        <>
            <Container>
                <div className='mt-[70px]'>
                  <div className='flex justify-between'>
                  <Sectionheading title="This Month" heading="Best Selling Products" />
                  <div className='lg:mt-10 items-center '>
                     <Btn btn="View All" />
                  </div>
                  </div>

                 <div className='mt-15 lg:flex gap-7.5 justify-center  '>
                <Card
                   img={Cart}
                   title="The north coat"
                   price="360"
                   discountprice="260"
                   review="65"
                   />
                 <Card
                   img={bag}
                   title="Gucci duffle bag"
                   price="1160"
                   discountprice="960"
                   review="65"
                   />
                    <Card
                   img={speaker}
                   title="RGB liquid CPU Cooler"
                   price="170"
                   discountprice="160"
                   review="65"
                   />
                 <Card
                   img={tabil}
                   title="Small BookShelf"
                   
                   discountprice="360"
                   review="65"
                   />
                 </div>
                </div>
                
            </Container>
        </>
    )
}

export default Products
