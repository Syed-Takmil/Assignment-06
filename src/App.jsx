



import React, { useState } from 'react'
import './App.css'
import NavBar from './Components/NavBar'
import Banner from './Components/Banner'
import PricingCards from './Components/PricingCards'
import Steps from './Components/Steps'


function App() {
  const [section,setSection]=useState('Products')
 const handleToggle=(sectionName)=>{
setSection(sectionName);
 }

  return (
    <>
      
<NavBar></NavBar>
<Banner></Banner>
<div className='bg-linear-to-r w-full from-[#4F39F6] to-[#9514FA] grid gap-5 grid-cols-1 px-20 py-15 justify-center items-center text-center md:grid-cols-3  mb-15 md:mb-25 lg:mb-30 text-[#FFFF]'>
  <div className='border-r'>
    <h2 className='text-[#FFFFFF] font-extrabold text-[60px] '>  50K+</h2>
    <p className='text-[24px] text-[#FFFFFF]/80 font-medium '> Active Users</p>

  </div>
  
  <div className='border-r'>
  <h2 className='text-[#FFFFFF] font-extrabold text-[60px] '>200+</h2>
    <p className='text-[24px] text-[#FFFFFF]/80 font-medium '> Premium Tools</p>
  </div>
  <div >
    <h2 className='text-[#FFFFFF] font-extrabold text-[60px] '>4.9</h2>
    <p className='text-[24px] text-[#FFFFFF]/80 font-medium '>Rating</p>
  </div>
  </div>

<div className='text-center m-3'>
  <h2 className='text-[#101727] font-extrabold text-[48px]'>Premium Digital Tools</h2>
<p className='text-[#627382] text-[16px]'>Choose from our curated collection of premium digital products designed <br />to boost your productivity and creativity.</p>
</div>
<div className='flex justify-center items-center '>

{/* Toggle Buttons */}
  <button className='border-2 border-gray-200 p-0.5 bg-base-200 h-fit flex items-center rounded-full'>
  <div onClick={handleToggle('Products')} className=' btn h-fit rounded-full p-4 bg-linear-to-r  from-[#4F39F6] to-[#9514FA] text-white'>Products</div>
  <div onClick={handleToggle('Cart')} className=' rounded-full p-4'>Carts(0)</div>
</button>
</div>
<PricingCards></PricingCards>
<Steps></Steps>
        
    </>
  )

}

export default App
