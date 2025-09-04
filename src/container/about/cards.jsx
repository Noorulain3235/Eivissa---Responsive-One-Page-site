import React from "react";

const TeamCards = () => {
    const teamMembers = [
        {
            id: 1,
            name: "ALEXANDRA JONES",
            title: "Co-Founder",
            description:
                "There is no one who loves pain itself, who seek after it and wants to have it, simply because it is pain...",
            image:
                "/project_7.webp",
        },
        {
            id: 2,
            name: "CHRISTINA MILES",
            title: "Web Designer",
            description:
                "There is no one who loves pain itself, who seek after it and wants to have it, simply because it is pain...",
            image:
                "/project_4.webp",
        },
        {
            id: 3,
            name: "JOHANNA DOE",
            title: "Writer",
            description:
                "There is no one who loves pain itself, who seek after it and wants to have it, simply because it is pain...",
            image:
                "/project_5.webp",
        },
    ];

    const icons = {
        twitter: (
            <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
            >
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.4 1c-.87.52-1.84.9-2.88 1.1A4.48 4.48 0 0 0 16.1 0c-2.5 0-4.5 2-4.5 4.5 0 .35.04.7.12 1.04A12.8 12.8 0 0 1 3 1a4.5 4.5 0 0 0-.61 2.3c0 1.58.8 3 2 3.8a4.47 4.47 0 0 1-2-.55v.06c0 2.2 1.57 4 3.65 4.4a4.52 4.52 0 0 1-2 .08 4.51 4.51 0 0 0 4.2 3.1A9 9 0 0 1 2 19.5 12.8 12.8 0 0 0 9.29 21c7.5 0 11.6-6.2 11.6-11.6 0-.18 0-.36-.01-.53A8.2 8.2 0 0 0 23 3z" />
            </svg>
        ),
        linkedin: (
            <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
            >
                <path d="M4.98 3.5C4.98 5 3.9 6.1 2.5 6.1S0 5 0 3.5C0 2 1.08.9 2.5.9s2.48 1.1 2.48 2.6zM.5 8h4V24h-4V8zM8 8h3.8v2.2h.1c.5-1 1.7-2.2 3.6-2.2 3.8 0 4.5 2.5 4.5 5.8V24h-4v-7.5c0-1.8-.1-4.2-2.6-4.2s-3 2-3 4V24H8V8z" />
            </svg>
        ),
        rss: (
            <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
            >
                <path d="M6.18 18.82a2.18 2.18 0 1 0 0-4.36 2.18 2.18 0 0 0 0 4.36zM2 10v3a9 9 0 0 1 9 9h3c0-6.63-5.37-12-12-12zM2 4v3c9.39 0 17 7.61 17 17h3c0-11.05-8.95-20-20-20z" />
            </svg>
        ),
        message: (
            <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
            >
                <path d="M21 6h-18c-1.1 0-2 .9-2 2v10l4-4h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z" />
            </svg>
        ),
        search: (
            <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
            >
                <path d="M21 20l-5.7-5.7A7.9 7.9 0 0 0 16 9a8 8 0 1 0-8 8 7.9 7.9 0 0 0 5.3-2.1L20 21zM4 9a5 5 0 1 1 10 0A5 5 0 0 1 4 9z" />
            </svg>
        ),
    };

    const SocialIcon = ({ href = "#", type }) => (
        <a
            href={href}
            className="w-10 h-10 bg-slate-700 hover:bg-amber-400 text-white hover:text-slate-800 flex items-center justify-center transition-colors duration-300"
        >
            {icons[type]}
        </a>
    );

    return (
        <div className="min-h-screen py-15 mb-6 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {teamMembers.map((member) => (
                        <div
                            key={member.id}
                            className="bg-white shadow-lg overflow-hidden hover:shadow-xl
               transition-shadow duration-300"
                        >
                            {/* Image */}
                            <div className="h-52 overflow-hidden bg-gray-800 group">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover transition-transform duration-300
                                     group-hover:scale-105 group-hover:opacity-75"
                                />
                            </div>


                            {/* Content */}
                            <div className="bg-amber-400 p-3">
                                <div className="flex">
                                    <h3 className="font-semibold text-base text-slate-800 mb-1">
                                        {member.name} -
                                    </h3>

                                    <p className="text-slate-700 font-medium text-sm ml-1 mt-0.5 italic">
                                        {member.title}
                                    </p>
                                </div>
                                <p className="text-slate-700 text-sm leading-relaxed mb-6">
                                    {member.description}
                                </p>

                                {/* Social Media Icons */}
                                <div className="flex space-x-2">
                                    <SocialIcon type="twitter" />
                                    <SocialIcon type="search" />
                                    <SocialIcon type="linkedin" />
                                    <SocialIcon type="message" />
                                    <SocialIcon type="rss" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TeamCards;
