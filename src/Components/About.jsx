

import React from 'react';

const About = () => {
    return (
       
            <div className='bg-linear-to-r w-full from-[#4F39F6] to-[#9514FA] grid gap-5 grid-cols-1 px-20 py-15 justify-center items-center text-center md:grid-cols-3  mb-15 md:mb-25 lg:mb-30 text-[#FFFF]'>
  <div className='border-b md:border-r md:border-b-0 p-2'>
    <h2 className='text-[#FFFFFF] font-extrabold text-[60px] '>  50K+</h2>
    <p className='text-[24px] text-[#FFFFFF]/80 font-medium '> Active Users</p>

  </div>
  
  <div className='border-b md:border-r md:border-b-0 p-2'>
  <h2 className='text-[#FFFFFF] font-extrabold text-[60px] '>200+</h2>
    <p className='text-[24px] text-[#FFFFFF]/80 font-medium '> Premium Tools</p>
  </div>
  <div >
    <h2 className='text-[#FFFFFF] font-extrabold text-[60px] '>4.9</h2>
    <p className='text-[24px] text-[#FFFFFF]/80 font-medium '>Rating</p>
  </div>
  </div>
        
    );
};

export default About;