'use client';

import { useEffect, useState } from 'react';

export default function ProductHero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const fadeOpacity = Math.max(0, 1 - scrollY / 400); // tune 400 for fade speed

  return (
    <div className="relative h-screen overflow-hidden z-0">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black to-black opacity-80" />
      <div
        className="fixed top-0 left-0 w-full h-screen z-0 transition-opacity duration-300 pointer-events-none"
        style={{
          opacity: fadeOpacity,
          backgroundImage: 'url(/images/catalog-hero.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute bottom-20 left-10 text-white">
        </div>
      </div>
      
      {/* Bouncy Scroll Arrow */}
      <div 
        className="absolute bottom-26 left-1/2 transform -translate-x-1/2 z-10 cursor-pointer"
        style={{ opacity: fadeOpacity }}
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <div className="flex flex-col items-center">
          
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full blur-lg bg-blue-400 opacity-60 animate-gentle-bounce" />
            
            {/* Arrow container with bounce animation */}
            <div className="relative animate-bounce">
              <svg 
                width="60" 
                height="80" 
                viewBox="0 0 24 32" 
                fill="none" 
                className="text-white drop-shadow-lg"
                style={{
                  filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.8))'
                }}
              >
              
                {/* Arrow head */}
                <polyline 
                  points="8,20 12,24 16,20" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

    <style jsx>{`
        @keyframes gentle-bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        
        .animate-gentle-bounce {
          animation: gentle-bounce 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}