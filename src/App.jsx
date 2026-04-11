



import React, { useState } from 'react'
import './App.css'
import NavBar from './Components/NavBar'
import Banner from './Components/Banner'
import PricingCards from './Components/PricingCards'
import Steps from './Components/Steps'
import About from './Components/About'
import Advertise from './Components/Advertise'
import Cards from './Components/Cards'
import Cart from './Cart'
import { ToastContainer } from 'react-toastify'
import Footer from './Components/Footer'


function App() {
   const [cartItems,setCartItems]=useState([]);
  const [section,setSection]=useState('Products')
 const handleToggle=(sectionName)=>{
setSection(sectionName);
console.log(section)
 }

  return (
    <>
      
<NavBar cartItems={cartItems}></NavBar>
<Banner></Banner>

<main>

  <About></About>

<div className='text-center m-3'>
  <h2 className='text-[#101727] font-extrabold text-[48px]'>Premium Digital Tools</h2>
<p className='text-[#627382] text-[16px]'>Choose from our curated collection of premium digital products designed <br />to boost your productivity and creativity.</p>
</div>
<div className='flex justify-center items-center '>

{/* Toggle Buttons */}
  <button className='border  border-gray-200 p-0.5 bg-base-200 h-fit flex items-center rounded-full'>
  <div onClick={()=>{handleToggle('Products')}} className={` h-fit rounded-full p-4 border-0
    ${(section === 'Products') ? 'bg-linear-to-r  from-[#4F39F6] to-[#9514FA] text-white' : ' text-gray-700'}`} >Products</div>
  <div onClick={()=>{handleToggle('Cart')}} className={` h-fit rounded-full p-4 border-0 font-bold
    ${(section === 'Cart') ? 'bg-linear-to-r  from-[#4F39F6] to-[#9514FA] text-white' : ' text-gray-700'}`} >Carts({cartItems.length})</div>
</button>
</div>
{section === 'Products' ? <PricingCards cartItems={cartItems} setCartItems={setCartItems}></PricingCards> : <Cart cartItems={cartItems} setCartItems={setCartItems}></Cart>}



<Steps></Steps>
<div className='text-center pb-15 lg:pb-30 mt-15 md:mt-25 lg:mt-30'>
  <h2 className='font-extrabold text-[48px]'>Simple, Transparent Pricing</h2>
<p className='text-[16px] mb-5 text-[#627382]'>Choose the plan that fits your needs. Upgrade or downgrade anytime.</p>
<Cards></Cards>
</div>


<Advertise></Advertise>
</main>
<Footer></Footer>
         <ToastContainer></ToastContainer>
    </>
  )
}

export default App
