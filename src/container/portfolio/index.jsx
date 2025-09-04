import React from "react";
import Card from "../../constant/index"

export default function portfolio() {
    return (
        <>
            <section className="bg-amber-400 relative py-10 ">
                <div className=" text-center px-5 md:px-12 ">
                  <h1 className="text-3xl md:text-4xl font-semibold text-[#283a56] mb-8 tracking-wide">
                   OUR PORTFOLIO
                  </h1>
                    </div>
                    <div className="py-2 mt-4 px-0 w-full">
                      <Card/>
                    </div>

              
            </section>
        </>
    )
};