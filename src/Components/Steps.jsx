


import React from 'react';
import User from '../Components/assets/user.png';
 import Package from '../Components/assets/package.png';
import rocket from '../Components/assets/rocket.png';

const Steps = () => {
    return (
        <div className='bg-[#F9FAFC] w-full min-h-screen py-16 text-center'>
            <div className='container w-10/12 mx-auto text-center'>
                <h2 className='text-[48px] font-extrabold'>Get Started in 3 Steps</h2>
                  <p className='text-[16px] font-regular text-[#627382]'>  Start using premium digital tools in minutes, not hours.
                </p>
            </div>
                <div className='grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7  p-5 w-11/12 mx-auto mt-10'>
                {/* Card-01 */}
                <div className="card w-full transition-all duration-400 hover:-translate-y-2 hover:shadow-2xl shadow-xl p-4 grid items-center  justify-center">
                    <div className="card-body  p-4 grid justify-center items-center gap-4 ">
                            <div className=' bg-gradient-to-r  from-[#4F39F6] to-[#9514FA] font-semibold  rounded-full p-3 w-fit text-white ml-80 md:ml-60'>01</div>
                      <span className='rounded-full bg-purple-200 p-3 w-fit mx-auto grid items-center  justify-center'>  <img className='w-fit
                      grid items-center  justify-center' src={User} alt="User" /></span>
                        <h2 className="font-bold text-2xl ">Create Account</h2>
                        <p className='text-[#627382] text-[16px] '>Sign up for free in seconds. No credit card required to get started.</p>
                        </div>
                </div>
                {/* Card-02 */}
                <div className="card shadow-xl p-4 text-center grid items-center  justify-center
                transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                    <div className="card-body p-4 grid justify-center items-center gap-4">
                            <div className='  bg-gradient-to-r  from-[#4F39F6] to-[#9514FA] font-semibold  rounded-full p-3 w-fit text-white ml-80 md:ml-60'>02</div>
                        
                       <span  className='rounded-full bg-purple-200 p-3 w-fit  mx-auto grid items-center  justify-center'>
                         <img className='w-fit
                      grid items-center  justify-center' src={Package} alt="Package" />
                       </span>
                        <h2 className=" font-bold text-2xl">Choose Products</h2>
                        <p className='text-[#627382] text-[16px]'>Browse our catalog and select the tools that fit your needs. </p>
                        </div>
                </div>
                {/* Card-03 */}
                <div className="card shadow-xl pb-10 p-5 text-center grid items-center  justify-center
                transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                    <div className="card-body p-4 grid justify-center items-center gap-4">
                        <div className=' bg-gradient-to-r  from-[#4F39F6] to-[#9514FA] font-semibold  rounded-full p-3 w-fit text-white ml-80 md:ml-60'>03</div>
                        <span className='rounded-full  bg-purple-200 p-3 w-fit  mx-auto grid justify-items-center items-center  justify-center'>
                            <img className='w-fit
                      grid items-center  justify-center' src={rocket} alt="Rocket" />
                        </span>
                        <h2 className=" font-bold text-2xl">Start Creating</h2>
                        <p className='text-[#627382] text-[16px]'>Download and start using your premium tools immediately.</p>
                        </div>
                </div>
                </div>
        </div>
    );
};

export default Steps;