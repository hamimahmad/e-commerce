import React from 'react'
import Container from './Container'
import Sectionheading from './Sectionheading'
import playstation from "../assets/playstation.png"
import women from "../assets/women.png"
import wireless from "../assets/wireless.png"
import perfume from "../assets/perfume.png"

const Arrival = () => {
  return (
    <div>
      <Container>
        <dir className="mt-[168px]">
          <div className=' lg:flex justify-center items-center'>
              <Sectionheading title="Featured" heading="New Arrival" />
          </div>
          <div className='mt-15 lg:flex justify-between'>
            <img src={playstation} alt="" />
            <div className=''>
                <img src={women} alt="" />
                <div className='lg:flex lg:justify-between lg:pl-0 pl-30  mt-[32px]'>
                  <img src={wireless} alt="" />
                  <img src={perfume} alt="" />
                </div>
            </div>
          </div>
        </dir>
      </Container>
    </div>
  )
}

export default Arrival
