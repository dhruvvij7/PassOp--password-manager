import { useState } from 'react'
import './App.css'
import Navbar from './assets/components/navbar'
import Manager from './assets/components/Manager'
import Footer from './assets/components/footer'
function App() {

  return (
    <div className='flex flex-col min-h-screen'>

    <Navbar />
    <div className="bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]">

    <Manager />
    <Footer  />
    </div>
  
    </div>
  )
}

export default App
