'use client';
import React, { useState, useEffect } from 'react';

const HeroSlideshowBanner = () => {
  const slides = [
    {
      id: 1,
      image: "/images/abb/products/lv-exploding.jpg",
      category: "LV Titanium Variable Speed Motors",
      title: "Smarter speed control, better efficiency, seamless performance",
      buttonText: "Discover LV Titanium",
      buttonLink: "/products/lv-titanium"
    },
    {
      id: 2,
      image: "/images/abb/products/abb_tie-campaign_website_banner_1280x720_dw_0218_v19ea201f5c1f463c09537ff0000433538.jpg", 
      category: "Top Industrial Efficiency",
      title: "Achieving energy efficiency for large motor-driven systems ",
      buttonText: "Read more",
      buttonLink: "/products/robotics"
    },
    {
      id: 3,
      image: "/images/abb/products/abb_mvt_portrait_grey_4.png",
      category: "MV Titanium",
      title: "Medium voltage, speed-controlled motor concept",
      buttonText: "Learn More",
      buttonLink: "/products/power-grid"
    },
    {
      id: 4,
      image: "/images/abb/products/sp4_banner_notext.jpg",
      category: "Powering the world safely,reliably and sustainably",
      title: "ABB NEMA Motors division",
      buttonText: "Learn More",
      buttonLink: "/products/marine"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const slideDuration = 5000; // 5 seconds per slide

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setProgress(0);
    }, slideDuration);

    return () => clearInterval(slideTimer);
  }, [slides.length]);

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 0;
        }
        return prev + (100 / (slideDuration / 100));
      });
    }, 100);

    return () => clearInterval(progressTimer);
  }, [currentSlide]);

  const goToSlide = (index: React.SetStateAction<number>) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  return (
    <div className="relative w-full h-[75vh] overflow-hidden bg-white -mt-2">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-8 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          
          {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>
        </div>
      ))}

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
          <div className="max-w-6xl">
            {/* Red Accent Line */}
            <div className="w-20 h-3 bg-red-500 mb-8"></div>
            
            {/* Category */}
            <p className="text-white text-3xl md:text-3xl mb-3 font-regular">
              {slides[currentSlide].category}
            </p>
            
            {/* Main Title */}
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-start whitespace-break-spaces mb-8">
              {slides[currentSlide].title}
            </h1>
            
            {/* CTA Button */}
            <button
              onClick={() => window.location.href = slides[currentSlide].buttonLink}
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 px-6 py-2 rounded-full font-medium transition-all duration-300 text-md"
            >
              {slides[currentSlide].buttonText}
            </button>
          </div>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="absolute bottom-28 left-1/2 transform -translate-x-1/2">
        <div className="flex space-x-5">
          {slides.map((_, index) => (
            <div
              key={index}
              className="relative cursor-pointer"
              onClick={() => goToSlide(index)}
            >
              {/* Background bar */}
              <div className="w-16 md:w-12 h-1 bg-white bg-opacity-50"></div>
              
              {/* Progress bar */}
              <div 
                className={`absolute top-0 left-0 h-1 bg-black  transition-all duration-100 ${
                  index === currentSlide ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  width: index === currentSlide 
                    ? `${progress}%` 
                    : index < currentSlide 
                      ? '100%' 
                      : '0%'
                }}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroSlideshowBanner;