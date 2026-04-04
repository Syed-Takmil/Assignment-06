



import React from 'react'
import './App.css'
import NavBar from './Components/NavBar'
import Banner from './Components/Banner'
import PricingCards from './Components/PricingCards'


function App() {
 

  return (
    <>
      
<NavBar></NavBar>
<Banner></Banner>
<div className='flex justify-center items-center '>
  <button className='border-amber-50 p-3 bg-base-300  flex items-center gap-3 rounded-full'>
  <div className=' rounded-full   p-4 flex-1'>Products</div>
  <div className='p-4 rounded-full'>Carts(0)</div>
</button>
</div>
<PricingCards></PricingCards>
        
    </>
  )
  
}

export default App
