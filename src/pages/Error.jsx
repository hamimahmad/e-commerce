import React from 'react'
import Container from '../Components/Container'
import BreadCrumb from '../Components/BreadCrumb'
import Btn from '../Components/Btn'

const Error = () => {
  return (
    <div>
      <Container>
        <div>
            <BreadCrumb/>
            <div className='text-center pt-28 '>
                <h1 className='text-[100px]'>404 Not Found</h1>
                <h2 className='pt-10'>Your visited page not found. You may go home page.</h2>
            </div>
            <div className=' flex justify-center items-center pt-24'><Btn btn="Back to home page"/></div>
        </div>
      </Container>
    </div>
  )
}

export default Error
