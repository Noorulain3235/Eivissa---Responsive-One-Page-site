import React from "react";
import { Link } from "react-router-dom";

export default function WhatWeDo() {
    const services = [
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                    className="w-28 h-24 mx-auto bi bi-laptop" viewBox="0 0 16 16">
                    <path d="M13.5 3a.5.5 0 0 1 .5.5V11H2V3.5a.5.5 0 0 1 .5-.5zm-11-1A1.5 1.5 0 0 0 1 3.5V12h14V3.5A1.5 1.5 0 0 0 13.5 2zM0 12.5h16a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 12.5" />
                </svg>
            ),
            title: "BRAND IDENTITY",
            description:
                "Eodem modo typi, quisty nunc nobis videtur parum clarits, it solemnes fiant futurum laris dolore magna utims et aliquam erat.",
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                    className="w-24 h-20 mx-auto bi bi-leaf-fill" viewBox="0 0 16 16">
                    <path d="M1.4 1.7c.217.289.65.84 1.725 1.274 1.093.44 2.885.774 5.834.528 2.02-.168 3.431.51 4.326 1.556C14.161 6.082 14.5 7.41 14.5 8.5q0 .344-.027.734C13.387 8.252 11.877 7.76 10.39 7.5c-2.016-.288-4.188-.445-5.59-2.045-.142-.162-.402-.102-.379.112.108.985 1.104 1.82 1.844 2.308 2.37 1.566 5.772-.118 7.6 3.071.505.8 1.374 2.7 1.75 4.292.07.298-.066.611-.354.715a.7.7 0 0 1-.161.042 1 1 0 0 1-1.08-.794c-.13-.97-.396-1.913-.868-2.77C12.173 13.386 10.565 14 8 14c-1.854 0-3.32-.544-4.45-1.435-1.124-.887-1.889-2.095-2.39-3.383-1-2.562-1-5.536-.65-7.28L.73.806z" />
                </svg>
            ),
            title: "WEB DESIGN",
            description:
                "Eodem modo typi, quisty nunc nobis videtur parum clarits, it solemnes fiant futurum laris dolore magna utims et aliquam erat.",
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                    className="w-24 h-20 mx-auto bi bi-volume-up-fill" viewBox="0 0 16 16">
                    <path d="M11.536 14.01A8.47 8.47 0 0 0 14.026 8a8.47 8.47 0 0 0-2.49-6.01l-.708.707A7.48 7.48 0 0 1 13.025 8c0 2.071-.84 3.946-2.197 5.303z" />
                    <path d="M10.121 12.596A6.48 6.48 0 0 0 12.025 8a6.48 6.48 0 0 0-1.904-4.596l-.707.707A5.48 5.48 0 0 1 11.025 8a5.48 5.48 0 0 1-1.61 3.89z" />
                    <path d="M8.707 11.182A4.5 4.5 0 0 0 10.025 8a4.5 4.5 0 0 0-1.318-3.182L8 5.525A3.5 3.5 0 0 1 9.025 8 3.5 3.5 0 0 1 8 10.475zM6.717 3.55A.5.5 0 0 1 7 4v8a.5.5 0 0 1-.812.39L3.825 10.5H1.5A.5.5 0 0 1 1 10V6a.5.5 0 0 1 .5-.5h2.325l2.363-1.89a.5.5 0 0 1 .529-.06" />
                </svg>
            ),
            title: "DEVELOPMENT",
            description:
                "Eodem modo typi, quisty nunc nobis videtur parum clarits, it solemnes fiant futurum laris dolore magna utims et aliquam erat.",
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                    className="w-24 h-20 mx-auto bi bi-wechat" viewBox="0 0 16 16">
                    <path d="M11.176 14.429c-2.665 0-4.826-1.8-4.826-4.018 0-2.22 2.159-4.02 4.824-4.02S16 8.191 16 10.411c0 1.21-.65 2.301-1.666 3.036a.32.32 0 0 0-.12.366l.218.81a.6.6 0 0 1 .029.117.166.166 0 0 1-.162.162.2.2 0 0 1-.092-.03l-1.057-.61a.5.5 0 0 0-.256-.074.5.5 0 0 0-.142.021 5.7 5.7 0 0 1-1.576.22M9.064 9.542a.647.647 0 1 0 .557-1 .645.645 0 0 0-.646.647.6.6 0 0 0 .09.353Zm3.232.001a.646.646 0 1 0 .546-1 .645.645 0 0 0-.644.644.63.63 0 0 0 .098.356" />
                    <path d="M0 6.826c0 1.455.781 2.765 2.001 3.656a.385.385 0 0 1 .143.439l-.161.6-.1.373a.5.5 0 0 0-.032.14.19.19 0 0 0 .193.193q.06 0 .111-.029l1.268-.733a.6.6 0 0 1 .308-.088q.088 0 .171.025a6.8 6.8 0 0 0 1.625.26 4.5 4.5 0 0 1-.177-1.251c0-2.936 2.785-5.02 5.824-5.02l.15.002C10.587 3.429 8.392 2 5.796 2 2.596 2 0 4.16 0 6.826m4.632-1.555a.77.77 0 1 1-1.54 0 .77.77 0 0 1 1.54 0m3.875 0a.77.77 0 1 1-1.54 0 .77.77 0 0 1 1.54 0" />
                </svg>
            ),
            title: "24/7 SUPPORT",
            description:
                "Eodem modo typi, quisty nunc nobis videtur parum clarits, it solemnes fiant futurum laris dolore magna utims et aliquam erat.",
        },
    ];

    return (
        <>
            <section className="bg-[#283a56] py-16 text-center px-4">
                {/* Title */}
                <h2 className="text-2xl md:text-3xl font-semibold text-amber-400">
                    WHAT WE DO
                </h2>
                <p className="text-white mt-4 max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
                    We are Eivissa, a digital & branding agency based in London, United Kingdom.
                    We operate around the world and work with businesses to solve their communication challenges.
                    Believe in the potential of creative thinking to build your online reputation.
                </p>

                {/* Services Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:px-28 mt-12 max-w-7xl mx-auto">
                    {services.map((service, index) => (
                        <div key={index} className="text-center">
                            <div className="relative md:h-32 bg-amber-400 flex justify-center items-center rounded-md p-5">
                                {service.icon}
                                <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-4 h-4 bg-amber-400 rotate-45"></div>
                            </div>
                            <h3 className="text-amber-400 font-semibold text-base mt-6">
                                {service.title}
                            </h3>
                            <p className="text-white text-sm mt-3 leading-relaxed px-2">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Discover Now Button */}
                <div className="flex items-center gap-4 justify-center mt-10 md:mt-20">
                    <div className="flex-1 border-t-2 border-amber-400 max-w-xs"></div>
                    <Link
                        to="/"
                        className="font-semibold text-sm text-center bg-amber-400 shadow-gray-800 hover:shadow-lg 
                     
                     text-gray-800 hover:text-gray-800 py-3 px-6 hover:border-amber-400 transition"
                    >
                        REQUEST A QUOTE NOW!
                    </Link>
                    <div className="flex-1 border-t-2 border-amber-400 max-w-xs"></div>
                </div>
            </section>


            <div className="w-full h-[250px] md:h-[300px] lg:h-[350px] sticky top-0 z-0">


                <img
                    src="/images.jpeg"
                    alt="Hero"
                    className="absolute w-full h-full object-cover"
                />

                <div className="absolute inset-0 flex flex-col items-center justify-center 
                      text-center text-white px-4 ">
                    <p className="md:w-[60%]">
                        "Your time is limited, so don't waste it living someone else's life.
                        Don't be trapped by dogma - which is living with the results of other
                        people's thinking. Don't let the noise of others' opinions drown out
                        your own inner voice. And most important, have the courage to follow
                        your heart and intuition."
                    </p>
                    <p className="text-amber-400">
                        - Steve Jobs -
                    </p>
                </div>
            </div>

        </>
    );
}
