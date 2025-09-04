
import React from 'react';

const Card = ({ imageSrc, title, category }) => {
  return (
    <div
      className={`relative group    overflow-hidden cursor-pointer  bg-white text-gray-800
      `}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden h-48 sm:h-64 lg:h-56 xl:h-64">
        <img
          src={imageSrc}
          alt={title}
          className="w-full h-full object-fill transition-transform duration-300 group-hover:scale-105"
        />
        {/* Optional: Image Overlay on hover */}
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity
         duration-300"></div>
      </div>

      {/* Text Content */}
      <div
        className={`p-4 transition-colors duration-300 text-center bg-amber-400 group-hover:bg-[#283a56]
             group-hover:text-white
        `}
      >
        <h3 className="text-sm">{title}</h3>
        <p className="text-xs opacity-80">{category}</p>
      </div>
    </div>
  );
};

export default Card;