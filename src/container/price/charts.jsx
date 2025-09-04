import React from "react";

const plans = [
  {
    name: "BASIC PACK",
    price: "$ 99,99",
    features: ["1 DOMAIN", "1 USER", "Unlimited Pages", "1GB Storage", "100 GB TRAFFIC"],
  },
  {
    name: "STANDARD PACK",
    price: "$ 199,99",
    features: ["10 DOMAINS", "5 USERS", "Unlimited Pages", "1GB Storage", "100 GB TRAFFIC"],
  },
  {
    name: "PREMIUM PACK",
    price: "$ 299,99",
    features: ["20 DOMAINS", "10 USERS", "Unlimited Pages", "2GB Storage", "200 GB TRAFFIC"],
  },
];

export default function Pricing() {
  return (
    <div className="bg-[#283a56] py-12 px-4 ">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 ">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="bg-[#1f3247] border border-[#4f678e]  hover:shadow-lg text-center p-6 flex 
            flex-col justify-between "
          >
            {/* Plan Name */}
            <h2 className="text-white font-bold  text-xl mb-4">{plan.name}</h2>
             <div  className="border-t border-[#4f678e] pt-2"></div>
            {/* Price */}
            <p className="text-amber-400 font-bold text-2xl mb-6">{plan.price}</p>

            {/* Features */}
            <ul className="text-white space-y-3 mb-6">
              {plan.features.map((feature, i) => (
                <li key={i} className="border-t border-[#4f678e] pt-2">
                  {feature}
                </li>
              ))}
            </ul>

            {/* Button */}
            <div className="justify-center items-center">
                 <button className="bg-amber-400 text-black font-semibold py-2 px-2 w-36  
            rounded shadow hover:bg-amber-450 transition">
              SIGN UP NOW
            </button>
            </div>
           
          </div>
        ))}
      </div>
    </div>
  );
}
