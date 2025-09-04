import React from 'react';

export default function TestimonialSection() {
    const testimonials = [
        {
            name: "ALEXANDRA JONES",
            role: "Co-Founder - Retro Times",
            quote: "Suspendisse posuere dignissim erat ac sodales. In nec eros risus. Integer fringilla euismod aliquet. Aliquam egestas, massa tempor tincidunt fringilla, justo massa faucibus mi, ut placerat velit diam."
        },
        {
            name: "CHRISTINA MILES",
            role: "CEO - Eivissa",
            quote: "Suspendisse posuere dignissim erat ac sodales. In nec eros risus. Integer fringilla euismod aliquet. Aliquam egestas, massa tempor tincidunt fringilla, justo massa faucibus mi, ut placerat velit diam."
        },
        {
            name: "AICHA DIXON",
            role: "Writer - WorldWide",
            quote: "Suspendisse posuere dignissim erat ac sodales. In nec eros risus. Integer fringilla euismod aliquet. Aliquam egestas, massa tempor tincidunt fringilla, justo massa faucibus mi, ut placerat velit diam."
        }
    ];

    return (
        <section className="bg-[#283a56] relative py-20 px-5 md:px-12">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-semibold text-amber-400 mb-8 tracking-wide">
                        WHAT PEOPLE THINK
                    </h2>
                    <div className="max-w-4xl mx-auto ">
                        <p className="text-gray-300  text-lg leading-relaxed mb-4">
                            We are Eivissa, a digital & branding agency based in London, United Kingdom. We operate
                            around the world and work with businesses to solve their communication challenges.
                            Believe in the potential of creative thinking to build your online reputation.
                        </p>

                    </div>

                    {/* Decorative line */}
                    <div className="w-20 h-0.5 bg-gray-600 mx-auto mt-12"></div>
                </div>

                {/* Testimonials Grid */}
                <div className="grid md:grid-cols-3 gap-5 md:gap-8 mt-20">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="flex flex-col items-center">
                            {/* Quote Card */}
                            <div className="relative bg-transparent border-2 border-white 
                            rounded-lg p-8 mb-8 ">
                                <blockquote className="text-white text-base leading-relaxed text-center">
                                    "{testimonial.quote}"
                                </blockquote>

                                {/* Speech bubble tail */}
                                <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2">
                                    <div className="w-6 h-6 mt-1 bg-[#283a56] border-l-2 border-b-2 border-white
                                     transform rotate-315"></div>
                                </div>
                            </div>

                            {/* Attribution */}
                            <div className="text-center">
                                <h3 className="text-amber-400 font-semibold text-lg tracking-wider mb-2">
                                    {testimonial.name}
                                </h3>
                                <p className="text-amber-400 text-sm italic">
                                    {testimonial.role}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}