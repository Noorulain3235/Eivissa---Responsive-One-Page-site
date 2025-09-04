import React from "react";
import { motion } from "framer-motion";
import Cards from './cards'

const AboutSection = () => {
    const skills = [
        { name: "Web Development", percent: 85 },
        { name: "Web Design", percent: 75 },
        { name: "WordPress", percent: 71 },
        { name: "JavaScript", percent: 90 },
    ];

    return (
        <>
            <section className="bg-[#283a56] relative text-white py-20 px-6 md:px-12">
                {/* Header */}
                <div className="text-center mb-10 max-w-3xl mx-auto">
                    <h1 className="text-amber-400 text-base md:text-3xl mb-7 font-semibold">ABOUT US</h1>
                    <p className="text-lg text-gray-300">
                        We are Eivissa, a digital & branding agency based in London, United
                        Kingdom. We operate around the world and work with businesses to solve
                        their communication challenges. Believe in the potential of creative
                        thinking to build your online reputation.
                    </p>
                </div>

                {/* Content */}
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {/* Our Philosophy */}
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Our philosophy</h3>
                        <p className="text-gray-300 mb-4">
                            <span className="bg-yellow-400 text-gray-800 px-1">
                                Nullam felis dictum
                            </span>{" "}
                            eu pede mollis pretium. Cras nisi nisi aenean vulputate eleifend
                            tellus velismisle ets instris vulputate velit esse{" "}
                            <span className="bg-yellow-400 text-gray-800 px-1">
                                molestie consequat
                            </span>{" "}
                            velis illum dolore eu feugiat at futurum.
                        </p>
                        <ul className="text-gray-300 space-y-2">
                            <li>+ Wisi enim adl minim veniam nostrud</li>
                            <li>+ Eleifed tellus et velisis ilus quis dapibus</li>
                            <li>+ Nibh euismod tincidunt ut laoreet</li>
                            <li>+ Eodem modo typi, quisty nunc nobis</li>
                        </ul>
                    </div>

                    {/* Our Mission */}
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Our Mission</h3>
                        <p className="text-gray-300 mb-6">
                            Nullam dictum felis eu pede mollis pretium. Cras nisi nisi aenean
                            vulputate eleifend tellus velismisle ets instris vulputate velit esse
                            molestie consequat, velis illum dolore eu feugiat at futurum.
                        </p>
                        <div className="flex items-start gap-3">
                            <span className="text-yellow-400 text-4xl leading-none">❝</span>
                            <p className="italic text-gray-300">
                                Eodem modo typi, quisty nunc nobis viduntur parum clarits, it
                                solemnes fiant futurum laris dolore magna utims et aliquam erat
                                ipsum sit amet, consectetur adipisci elit wisi euismod.
                            </p>
                        </div>
                    </div>

                    {/* Our Skills */}
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Our Skills</h3>
                        <div className="space-y-4">
                            {skills.map((skill, index) => (
                                <div key={index} className="w-full bg-gray-300 h-10 relative">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${skill.percent}%` }}
                                        transition={{ duration: 1 }}
                                        className="h-10 bg-yellow-400 flex items-center px-3"
                                    >
                                        <span className="text-gray-900 font-semibold text-sm">
                                            {skill.name} ( {skill.percent}% )
                                        </span>
                                    </motion.div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom quote */}
                <div className="border-l-4 border-yellow-400 mt-12 pl-4 max-w-4xl mx-auto">
                    <p className="italic text-gray-300">
                        Lorem Ipsum is simply dummy text of the printing and typesetting
                        industry. Lorem Ipsum has been the industry's standard dummy text
                        ever since the 1500s, when an unknown printer took a galley of type
                        and scrambled it to make a type specimen book...
                    </p>
                </div>
                <Cards/>
            </section>



             <div className="w-full h-[250px] md:h-[300px] lg:h-[350px] sticky top-0 z-0">


                <img
                    src="/ft img2.jpeg"
                    alt="Hero"
                    className="absolute w-full h-full object-cover "
                />

                <div className="absolute inset-0 flex flex-col items-center justify-center 
                      text-center text-white px-4 ">
                    <p className="md:w-[60%]">
                       "Night, the beloved. Night, when words fade and things come alive. When the destructive analysis of day is done, and all that is truly important becomes whole and sound again. When man reassembles his fragmentary self and grows with the calm of a tree."
                    </p>
                    <p className="text-amber-400">
                        - Antoine de Saint-Exupéry -
                    </p>
                </div>
            </div>




        </>
    );
};

export default AboutSection;
