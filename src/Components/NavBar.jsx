



import { Menu } from 'lucide-react';
import React, { useState, useEffect } from 'react';

const NavBar = () => {
    const data=
    {
  "navbar": [
    {
      "id": 1,
      "name": "Products",
      "path": "/products"
    },
    {
      "id": 2,
      "name": "Features",
      "path": "/features"
    },
    {
      "id": 3,
      "name": "Pricing",
      "path": "/pricing"
    },
    {
      "id": 4,
      "name": "Testimonials",
      "path": "/testimonials"
    },
    {
      "id": 5,
      "name": "FAQ",
      "path": "/faq"
    }
  ]
}
const[navItems, setNavItems] = useState([]);
const[isMenuOpen, setIsMenuOpen] = useState(false);
useEffect(() => {
  setNavItems(data.navbar)
}, []);

const links = navItems.map(item => <a key={item.id} href={item.path} className="btn btn-ghost">{item.name}</a>);
console.log(navItems);
const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen);

  } 
    return (
        <div>
            
            <div className="navbar bg-base-100 shadow-sm p-4 flex justify-between">

  <div className="flex relative justify-center items-center ">
     <span className=' btn btn-ghost  md:hidden'>
        <Menu onClick={handleMenuClick}></Menu>
   
        </span>
             {isMenuOpen && (
                <div className={`md:hidden transition-all duration-300
                dropdown-content menu p-2 absolute shadow bg-base-100 rounded-box ${isMenuOpen ? 'top-13' : 'top-12'} w-52`}>
                    {links}
                </div>
            )}
    <a className=" font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#9514FA] via-[#4F39F6] to-pink-500
 text-3xl ">DigiTools</a>
  </div>

  <div className='md:flex gap-3 mr-5 hidden mx-auto dropdown'>
{links}
  </div>

  <div className="flex-none">
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
        <div className="indicator">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /> </svg>
          <span className="badge badge-sm indicator-item">8</span>
        </div>
      </div>
      <div
        tabIndex={0}
        className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow">
        <div className="card-body">
          <span className="text-lg font-bold">8 Items</span>
          <span className="text-info">Subtotal: $999</span>
          <div className="card-actions">
            <button className="btn btn-primary btn-block">View cart</button>
          </div>
        </div>
      </div>
    </div>
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
        </div>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <a className="justify-between">
            Profile
            <span className="badge">New</span>
          </a>
        </li>
        <li><a>Settings</a></li>
        <li><a>Logout</a></li>
      </ul>
    </div>
  </div>
</div>
        </div>
    );
};

export default NavBar;