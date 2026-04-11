


import React from 'react';
import  Instagram from '../Components/assets/Instagram.png';
import  Facebook from '../Components/assets/Facebook.png';
import  Twitter from '../Components/assets/fi_5968958.png';
const Footer = () => {
    return (
        <div className='bg-[#101727] m-0 p-11 text-[#FFF]'>
     <div className='flex flex-wrap pt-20 px-12 gap-7 pb-10 justify-between justify-items-center items-center border-b-2 border-gray-700'>
        <div>
            <h2 className='font-extrabold text-[30px]'>DigiTools</h2>
            <p className='text-[16px] text-[#FFFFFF]/70'>Premium digital tools for creators,  <br /> professionals, and businesses. Work smarter <br /> with our suite of powerful tools.</p>
        </div>
        <ul className='text-[#FFFF]/70 text-[16px]'>
            <li className='text-[#FFFFFF]
            text-[20px] font-medium'>Product</li>
            <li>Features</li>
            <li>Pricing</li>
            <li>Templates</li>
            <li>Integrations</li>
        </ul>
        <ul className='text-[#FFFF]/70 text-[16px]'>
            <li className='text-[#FFFFFF] text-[20px] font-medium'>Resources</li>
            <li>Documentation</li>
            <li>Help Center</li>
            <li>Community</li>
            <li>Contact</li>
        </ul>
        <ul className='text-[#FFFF]/70 text-[16px]'>
            <li className='text-[#FFFFFF]
            text-[20px] font-medium'>Company</li>
            <li>About</li>
            <li>Blog</li>
            <li>Careers</li>
            <li>Press</li>
        </ul>
        
        
        <div className='text-[20px] font-medium grid gap-6 items-center'>
            <h2>Social Links</h2>
            <div className='flex gap-4'>
               <span className='rounded-full bg-white p-3'> 
                <img src={Instagram} alt="Instagram" /></span>
               <span className='rounded-full bg-white p-3   '> 
                <img src={Facebook} alt="Facebook" /></span>
            <span className='rounded-full bg-white p-3'>
                    <img src={Twitter} alt="Twitter" />
            </span>
            </div>
        </div>
        </div>     
          
          <span className=' text-[#FFFFFF]/70 text-[14px] mt-10 px-12 flex flex-col md:flex-row gap-5 justify-between items-center'>
            <p >© 2026 DigiTools. All rights reserved.</p>
            <ul className='flex gap-4'>
               <a href=""> <li>Privacy Policy </li></a>
           <a href="">
                 <li> Terms of Service   </li>
           </a>
              <a href="">
                  <li>  Cookies</li>
              </a>
            </ul>
          </span>
        </div>
    );
};

export default Footer;