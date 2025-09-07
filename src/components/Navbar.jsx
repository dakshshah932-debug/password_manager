import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-slate-800 text-white'>
      <div className="mycontainer flex items-center justify-between px-6 md:px-10 lg:px-20 py-2 flex-wrap gap-4">
        
        {/* Logo */}
        <div className='logo font-bold text-2xl'>
          <span className='text-green-500'>&lt;</span>
          Pass
          <span className='text-green-500'>OP/&gt;</span>
        </div>

        {/* Github Button */}
        <div>
          <button className='flex items-center gap-2 bg-green-700 border border-white rounded-full font-bold cursor-pointer px-4 py-2'>
            <img className='invert w-6' src="icons/github.svg" alt="Github logo" />
            Github
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
