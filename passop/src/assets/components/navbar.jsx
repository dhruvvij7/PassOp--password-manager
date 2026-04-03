import React from 'react'

const navbar = () => {
  return (

      <nav className=' bg-slate-900 px-4 sm:px-10'>
        <div className=' text-lg flex items-center justify-between p-4 py-5 h-20 mycontainer text-white'>

        <div className="logo font-bold text-2xl ">
          <span className='text-green-500'>  &lt;</span>
          
          Pass
          <span className='text-green-500'>OP/&gt;</span>
          </div>
        {/* <ul>
            <li className='flex gap-4' >
                <a className='hover:font-bold' href="#">Home</a>
                <a className='hover:font-bold' href="#">about</a>
                <a className='hover:font-bold' href="#">contact</a>
                <a className='hover:font-bold' href="#">services</a>
            </li>
        </ul> */}
        <button>
          <a href="https://github.com" target="_blank" rel='noopener noreferrer'>
            <img className='invert' src="/github.png" alt="github" />
          </a>
        </button>
        </div>
      </nav>
   
  )
}

export default navbar
