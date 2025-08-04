'use client';
import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation'; // Use this for App Router
import { slideConfigurations, type Slide } from '../../data/slideData';

interface Props {
  routeKey?: string;
  customSlides?: Slide[];
}

const DynamicHeroSlideshowBanner: React.FC<Props> = ({ 
  routeKey,
  customSlides 
}) => {
  const pathname = usePathname(); // App Router hook
  
  const getSlides = (): Slide[] => {
    // Priority 1: Custom slides passed as prop
    if (customSlides) return customSlides;
    
    // Priority 2: Route key passed as prop  
    if (routeKey && slideConfigurations[routeKey]) {
      return slideConfigurations[routeKey];
    }
    
    // Priority 3: Current pathname
    if (pathname && slideConfigurations[pathname]) {
      return slideConfigurations[pathname];
    }
    
    // Fallback: Default slides
    return slideConfigurations.default || [];
  };

  const slides = getSlides();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const slideDuration = 5000;

  useEffect(() => {
    setCurrentSlide(0);
    setProgress(0);
  }, [slides]);

  useEffect(() => {
    if (slides.length <= 1) return;
    
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setProgress(0);
    }, slideDuration);

    return () => clearInterval(slideTimer);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;
    
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + (100 / (slideDuration / 100));
      });
    }, 100);

    return () => clearInterval(progressTimer);
  }, [currentSlide, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  if (!slides?.length) return null;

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
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>
        </div>
      ))}

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
          <div className="max-w-6xl">
            <div className="w-20 h-3 bg-brand-blue-400 mb-8"></div>
            <p className="text-white text-3xl md:text-3xl mb-3 font-regular">
              {slides[currentSlide].category}
            </p>
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-start whitespace-break-spaces mb-8">
              {slides[currentSlide].title}
            </h1>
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
      {slides.length > 1 && (
        <div className="absolute bottom-28 left-1/2 transform -translate-x-1/2">
          <div className="flex space-x-5">
            {slides.map((_, index) => (
              <div
                key={index}
                className="relative cursor-pointer"
                onClick={() => goToSlide(index)}
              >
                <div className="w-16 md:w-12 h-1 bg-white bg-opacity-50"></div>
                <div 
                  className={`absolute top-0 left-0 h-1 bg-black transition-all duration-100 ${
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
      )}
    </div>
  );
};

export default DynamicHeroSlideshowBanner;