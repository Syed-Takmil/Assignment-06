



import React from 'react';
import playBtn from '../Components/Assets/play.png';
import banner from '../Components/Assets/banner.png';
import dot from '../Components/Assets/dot.png';
const Banner = () => {
    return (
        <>
            <div className="hero  min-h-screen md:p-4 mx-auto w-11/12 ">
  <div className="hero-content flex-col lg:flex-row-reverse gap-x-25">
 <img
      src={banner}
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div className='grid gap-4'>
       <span className='w-fit flex justify-center items-center gap-2 bg-[#E1E7FF] p-3 rounded-full'>
        <img src={dot} alt="" srcset="" />
         <button className='bg-linear-to-r  from-[#4F39F6] to-[#9514FA]  bg-clip-text text-transparent
      '>New: AI-Powered Tools Available</button>
       </span>
      <h1 className="text-5xl font-bold">Supercharge Your
         <br /> Digital Workflow</h1>
      <p className="text-[#627382]">
  Access premium AI tools, design assets, templates, and productivity <br />
software—all in one place. Start creating faster today. <br />
Explore Products
      </p>
    <div className='flex gap-3'>
          <button className="btn btn-primary rounded-full p-3 bg-linear-to-r  from-[#4F39F6] to-[#9514FA]">Explore Products</button>
      <button className="btn btn-outline border-[#9514FA] rounded-full p-3 text-[#9514FA]"> <img src={playBtn} alt=""  /> Watch Demo</button>
    </div>

    </div>

  </div>
</div>
        </>
    );
};

export default Banner;