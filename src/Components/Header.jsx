import React from 'react'
import Container from './Container'

const Header = () => {
  return (
    <>
      <header className='bg-black py-3'>
        <Container>
          <div className='text-white flex' >
            <h5 className='w-[80%] flex justify-end'>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! <a href="#" className=''>ShopNow</a></h5>
            <div className='w-[20%] flex justify-end'>
                <select name="" id="">
                    <option value="">English</option>
                     <option value="">Bangla</option>
                </select>
            </div>
        </div>
        </Container>
      </header>
    </>
  )
}

export default Header
