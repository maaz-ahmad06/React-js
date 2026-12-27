import React from 'react'
import { CiShoppingCart } from 'react-icons/ci'

const Navbar = ({cartQuantity = 0}) => {
  return (
    <div>
      <nav className='bg-white shadow-md px-5 py-4'>
        <div className='relative border w-fit'>
          <CiShoppingCart size={25}/>
          <span className={`absolute -top-2 -right-2 ${cartQuantity > 99 ? "text-xs" : "text-[10px]"} bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center`}>
            {cartQuantity > 99 ? "99+" : cartQuantity}
          </span>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
