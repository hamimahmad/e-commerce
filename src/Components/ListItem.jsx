import React from 'react'

const ListItem = ({children,className,onClick}) => {
  return (
  <li className={` leading-6 cursor-pointer capitalize ${className}`} onClick={onClick} >
   {children}
  </li>
  )
}

export default ListItem
