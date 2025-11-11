import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <div>
      <div className=' w-auto h-[120px] bg-primery-50 flex justify-between  items-center px-10'>

        <div className=' font-bold text-3xl text-white'>Rebalance<p><span className=' text-primery-100'>XRP</span> DEMO</p></div>
        <div className=' flex gap-20'>

          <div className=' font-bold text-2xl text-white 
                          hover:text-primery-100 hover:scale-105 duration-150 '
                          ><Link to={'/'}>Home</Link></div>
                          
          <div className=' font-bold text-2xl text-white 
                          hover:text-primery-100 hover:scale-105 duration-150 '
                          ><Link to={'/Rebalancing'}>Rebalance</Link></div>
        </div>

        <div className=' font-bold text-2xl text-white 
                          hover:text-primery-100 hover:scale-105 duration-150 '
                          ><Link to={'/login'}>Handbook</Link></div>
      </div></div>
  )
}

export default Nav