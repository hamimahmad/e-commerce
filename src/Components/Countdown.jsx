import React, { useEffect, useState } from 'react'
import { countDownDateAndTime } from 'countdown-date-time';                           


const Countdown = () => {

    const conduct_date = '2025-10-25 16:54:00';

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
    <div className='flex gap-9 items-center'>
      <div>
        <h5 className='text-[14px] font-medium'>Days</h5>
        <h2 className='text-[32px] font-bold'>{count.days}</h2>
      </div>
      <h2 className='text-[#e07575] text-[40px]'>:</h2>
      <div>
        <h5 className='text-[14px] font-medium'>Hours</h5>
        <h2 className='text-[32px] font-bold'>{count.hours}</h2>
      </div>
       <h2 className='text-[#e07575] text-[40px]'>:</h2>
      <div>
        <h5 className='text-[14px] font-medium'>Minutes</h5>
        <h2 className='text-[32px] font-bold'>{count.minutes}</h2>
      </div>
       <h2 className='text-[#e07575] text-[40px]'>:</h2>
        <div>
        <h5 className='text-[14px] font-medium'>Seconds</h5>
        <h2 className='text-[32px] font-bold'>{count.seconds}</h2>
      </div>
    </div>
  )
}

export default Countdown
