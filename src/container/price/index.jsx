import React from "react";
import Pricing from "./charts";

function App() {
  return (
    <div className="relative bg-[#283a56] justify-center items-center text-center py-20  px-4">
         <h1 className="text-xl md:text-3xl text-amber-400 py-2 font-semibold  font-sans md:mt-10">
                        PRICING TABLE
                    </h1>
                     <p className="text-xs md:text-sm max-w-2xl text-white mx-auto py-3  ">
                        We are Eivissa, a digital & branding agency based in London, United Kingdom. We operate around the world and work with businesses to solve their communication challenges. Believe in the potential of creative thinking to build your online reputation.
                    </p>
      <Pricing />
    </div>
  );
}

export default App;
