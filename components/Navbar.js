import { montserrat } from '@/app/font';
import React from 'react';
import Image from 'next/image';
const Navbar = () => {
  return (
    <div className='  flex items-center bg-[white] justify-around gap-[160px] py-[30px]'>
      <Image 
        src='/logo.png'
        width={150}
        height={55}
        alt="Logo"
      />
      <ul className={`${montserrat.className} flex  gap-[30px] text-[15px]   list-none font-semibold`}>
        <li className=' hover:text-[#F09B06] cursor-pointer'>Home</li>
        <li className=' hover:text-[#F09B06] cursor-pointer'>Products</li>
        <li className=' hover:text-[#F09B06] cursor-pointer'>Testimonials</li>
        <li className=' hover:text-[#F09B06] cursor-pointer'>About</li>
        <li className=' hover:text-[#F09B06] cursor-pointer'>Contact</li>
      </ul>
      <button className={`${montserrat.className} transition-all duration-300 cursor-pointer hover:text-[#F09B06] hover:bg-[white] border-[2px] border-[#F09B06] bg-[#F09B06] text-[white] px-[20px] py-[10px]  border-0 rounded-[10px]`}>Shop Now</button>
    </div>
  );
}

export default Navbar;
