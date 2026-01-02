import React from 'react'
import Container from './Container'
import music from "../assets/music.png"
import  { useEffect, useState } from 'react'
import { countDownDateAndTime } from 'countdown-date-time';  

 

const Music = () => {


  const conduct_date = '2025-09-25 16:54:00';

    const [count,setCount] = useState({})

    useEffect(()=>{
        const updateCountdown = () => {
            const countDown = countDownDateAndTime(conduct_date);
              setCount(countDown)
        }
        updateCountdown()
        const interval = setInterval(updateCountdown,1000)
        return () => clearInterval(interval)
    },[])


  return (
    <>
      <Container>
        <div className='mt-[140px] h-[500px] relative bg-[url(assets/music.png)] '>
          {/* <img src={music} alt="" className='' /> */}
          <div className='absolute top-0 left-0'>
            <h2 className='font-semibold text-[#00FF66] ml-14 mt-17.5'>Categories</h2>
            <h1 className='font-semibold text-[48px] text-white ml-14 mt-7.5'>Enhance Your <span className='block'>Music Experience</span></h1>

        <div className='flex gap-6 items-center ml-14 mt-8'>
      <div className='bg-white w-[62px] h-[62px] rounded-full'>
        <h2 className=' font-semibold  pt-3 text-center '>{count.hours}</h2>
        <h5 className='text-[11px] font-normal font-pops text-center '>Hours</h5>
      </div>
      <div className='bg-white w-[62px] h-[62px] rounded-full'>
        <h2 className='font-semibold  pt-3 text-center '>{count.days}</h2>
        <h5 className='text-[11px] font-normal font-pops text-center'>Days</h5>
      </div>
      <div className='bg-white w-[62px] h-[62px] rounded-full'>
        <h2 className='font-semibold  pt-3 text-center'>{count.minutes}</h2>
        <h5 className='text-[11px] font-normal font-pops text-center'>Minutes</h5>
      </div>
        <div className='bg-white w-[62px] h-[62px] rounded-full'>
           <h2 className='font-semibold  pt-3 text-center'>{count.seconds}</h2>
        <h5 className='text-[11px] font-normal font-pops text-center'>Seconds</h5>
      </div>
    </div>
       <button className='px-12 py-4 bg-[#00ff66] text-white font-medium font-pops tracking-[1px] rounded-[5px] mt-10 ml-14'>Buy Now!</button>

          </div>

        </div>
      </Container>
    </>
  )
}

export default Music
