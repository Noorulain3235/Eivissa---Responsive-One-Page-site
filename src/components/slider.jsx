import React from "react";
import Slider from "react-slick";

export default function Herosection() {
  // Slider settings
  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    fade: true, // smooth fade effect
  };

  // Array of hero images
  const heroImages = [
    "/images (2).jpeg",
    "/images (1).jpeg",
    "/bg2.webp",
  ];

  return (
    <div className="relative w-full h-[450px] md:h-[550px] lg:h-[610px] z-0 overflow-hidden">
      {/* Slider for images */}
      <Slider {...settings}>
        {heroImages.map((img, index) => (
          <div key={index}>
            <img
              src={img}
              alt={`Hero ${index + 1}`}
              className="w-full h-[450px] md:h-[550px] lg:h-[610px] object-cover"
            />
          </div>
        ))}
      </Slider>
    </div>
  )
};  