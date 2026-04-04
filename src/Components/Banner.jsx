



import React from 'react';

import banner from '../Components/Assets/banner.png';
const Banner = () => {
    return (
        <>
            <div className="hero  min-h-screen p-4 mx-auto w-11/12">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src={banner}
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
        <button>New: AI-Powered Tools Available</button>
      <h1 className="text-5xl font-bold">Supercharge Your
         <br /> Digital Workflow</h1>
      <p className="">
  Access premium AI tools, design assets, templates, and productivity
software—all in one place. Start creating faster today.
      </p>
    <div className='flex gap-3'>
          <button className="btn btn-primary">Explore Products</button>
      <button className="btn btn-outline">Watch Demo</button>
    </div>
    </div>
  </div>
</div>
        </>
    );
};

export default Banner;