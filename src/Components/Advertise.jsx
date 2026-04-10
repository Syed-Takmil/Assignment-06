

import React from 'react';

const Advertise = () => {
    return (
        <div className='px-15 py-25 gap-4 grid justify-center items-center bg-linear-to-r w-full from-[#4F39F6] to-[#9514FA] text-center text-white'>
  <h2 className='font-extrabold text-[40px]'>Ready to Transform Your Workflow?</h2>
  <p className='text-[16px] text-[#FFFF]/90'>Join thousands of professionals who are already using Digitools to work smarter.
  <br />
Start your free trial today.</p>
   <div className='flex justify-center items-center mt-6 gap-3'>
   <span className="bg-white h-full rounded-full btn">
     <button className='px-1 py-2  font-semibold text-[16px]
bg-linear-to-r from-[#4F39F6] to-[#9514FA]
bg-clip-text text-transparent
'>Explore Products</button>
   </span>
   <button className='font-semibold text-[16px] border btn btn-outline btn-primary border-white text-white h-fit rounded-full px-2 py-2 '>View Pricing</button>
   </div>
  <p className='text-[16px] text-[#FFFF]/80'>14-day free trial • No credit card required • Cancel anytime</p>

</div>
    );
};

export default Advertise;