import React from "react";
import Slider from "../../components/slider";
import Cards from "../../container/about/cards";


export default function event() {
    return (
        <>
            <div className="relative w-full h-[450px] md:h-[550px] lg:h-[610px] z-0 overflow-hidden justify-center
            items-center">
                <Slider />
                <div className="absolute inset-0 flex flex-col py-5
                      text-center text-white px-2 mt-3.5 ">

                    <h1 className="text-xl md:text-3xl text-amber-400 py-2 font-semibold  font-sans ">
                        Latest Events
                    </h1>
                    <p className="text-xs md:text-sm max-w-2xl mx-auto py-2  ">
                        We are Eivissa, a digital & branding agency based in London, United Kingdom. We operate around the world and work with businesses to solve their communication challenges. Believe in the potential of creative thinking to build your online reputation.
                    </p>
                      <div className="py-0  z-0">
                        <Cards/>
                      </div>
                    
                </div>

               
               


            </div>
        </>
    )
};