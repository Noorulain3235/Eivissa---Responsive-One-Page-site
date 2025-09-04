import React from "react";
import { Link } from "react-router-dom";
import Slider from "./slider";

export default function Herosection() {


  return (
    <div className="relative w-full h-[450px] md:h-[550px] lg:h-[610px] z-0 overflow-hidden">
      {/* Slider for images */}
           <Slider/>  

      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center 
                      text-center text-white px-4">
        <img src="/home_text.webp" alt="" className="mb-10" />
        <h1 className="text-3xl md:text-6xl font-semibold mt-2 font-sans italic">
          We love web design
        </h1>
        <span className="text-3xl md:text-6xl">+</span>
        <h1 className="text-3xl md:text-6xl font-semibold mt-2 font-sans italic">
          3D Animation
        </h1>

        <Link
          to="/"
          className="block mt-5 md:mt-20 font-semibold md:font-medium w-[200px]
                     text-sm text-center bg-transparent border-2 border-white
                     text-white py-3 hover:border-amber-300 hover:text-amber-300 transition"
        >
          DISCOVER NOW
        </Link>
      </div>
    </div>
  );
}
