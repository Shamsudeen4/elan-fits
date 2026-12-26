
"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { jersey, montserrat } from "../app/font";

const images = ["/mainhero.png", "/caro1.jpg", "/caro1.jpg","/caro2.jpg","/caro3.jpg","/caro4.jpg","/caro5.jpg","/caro6.jpg", "/caro7.jpg"];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000); // change image every 3s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#F09B06] h-[85vh] flex items-center justify-center">
      <div className="p-[10px] flex items-center gap-[200px]">
        {/* LEFT SIDE */}
        <div className="flex flex-col gap-[50px] items-start">
          <div className="flex flex-col gap-[10px]">
            <h1
              className={`${jersey.className} leading-[90px] text-[100px] w-[39vw] text-[white]`}
            >
              Handcrafted Leather Footwear for All
            </h1>
            <p
              className={`${montserrat.className} text-[38px] text-[white]`}
            >
              Timeless. Durable. Beautiful.
            </p>
          </div>
          <button className="text-[#F09B06] text-[25px] bg-[white] px-[20px] py-[10px] rounded-[10px] border-2 border-[white] hover:text-[white] hover:bg-[#F09B06] hover:px-[24px] hover:py-[15px] transition-all duration-300 ease-linear cursor-pointer">
            Shop Now
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex gap-[60px]">
          {/* Side stacked images */}
          <div className="flex flex-col gap-[140px]">
            <Image
              className="relative right-[180px] rounded-full border-[3px] border-[white]"
              src="/hero1.png"
              width={100}
              height={100}
              alt="hero1"
            />
            <Image
              className="relative right-[30px] rounded-full border-[3px] border-[white]"
              src="/hero3.png"
              width={100}
              height={100}
              alt="hero3"
            />
            <Image
              className="relative right-[170px] rounded-full border-[3px] border-[white]"
              src="/hero2.png"
              width={100}
              height={100}
              alt="hero2"
            />
          </div>

          {/* Slideshow */}
          <div className="relative w-[400px] h-[600px] overflow-hidden rounded-[20px] border-4 border-[white] shadow-xl">
            {images.map((src, index) => (
              <Image
                key={index}
                src={src}
                alt={`slide-${index}`}
                fill
                className={`object-cover absolute top-0 left-0 transition-all duration-1000 ease-in-out
                  ${index === current ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
                priority={index === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
