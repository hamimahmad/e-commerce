import React from 'react'

const Btn = ({btn}) => {
  return (
    <div>
      <button className='px-12 py-4 bg-primary text-white font-medium font-pops tracking-[1px] rounded-[5px] cursor-pointer'>{btn}</button>
    </div>
  )
}

export default Btn
