import About from '@/components/About'
import Hero from '@/components/Hero'
import Navbar from '@/components/Navbar'
import Products from '@/components/Products'
import React from 'react'

const page = () => {
  return (
    <div>
      <div className=' '><Navbar /></div>
      
      <Hero/>
      <About/>
      <Products/>
    </div>
  )
}

export default page