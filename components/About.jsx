import React from 'react'
import Image from 'next/image'
import {montserrat}  from '../app/font'
import {jersey}  from '../app/font'
const About = () => {
  return (
    <div className=' flex w-full items-center justify-around'>
    <div className='flex justify-around bg- p-[40px] gap-[100px] items-center '>
        <div className={`${montserrat.className} flex flex-col gap-[15px]`}>
            <h2 className={`${jersey.className} text-[40px] text-[#F09B06]`}>ABOUT US</h2>
            <p className="text-[20px] w-[48vw]">
                        Elan Fits began after I dedicated four years to learning the craft of shoemaking — and I’m 
                        still continuously growing in my skills. On August 10th, 2023, I officially established my 
                        brand and named it <strong>ELAN FITS</strong>.
            </p>
            <p className="text-[20px] w-[48vw]">
                        At Elan Fits, we create a wide range of handcrafted footwear, including slides, platforms, 
                        sandals, and shoes for both men and women. Every piece is made with a commitment to using 
                        only high-quality leather and materials, ensuring durability, comfort, and timeless style.
            </p>
            
        </div>
        <div>
            <Image
                src="/salamah.jpg"
                width={600}
                height={300}
                alt='salamah'
            
            />
        </div>
    </div>
    </div>
  )
}

export default About