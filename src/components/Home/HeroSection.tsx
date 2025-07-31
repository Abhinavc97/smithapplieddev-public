'use client';
import { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  // Array of your video file paths
  const videoSources = [
    '/videos/1.mp4',
    '/videos/2.mp4',
    '/videos/3.mp4',
    '/videos/4.mp4'
    // Add more video paths as needed
  ];

  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const videoRef1 = useRef<HTMLVideoElement>(null);
  const videoRef2 = useRef<HTMLVideoElement>(null);
  const [activeVideo, setActiveVideo] = useState(1); // 1 or 2

  // **UPDATED: Start crossfade before video ends (while still playing)**
  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    const timeLeft = video.duration - video.currentTime;
    
    // Start crossfade 1 second before video ends (while still playing)
    if (timeLeft <= 0.3 && !isTransitioning) {
      setIsTransitioning(true);
      
      // Start next video on the inactive video element
      const nextVideoIndex = currentVideoIndex === videoSources.length - 1 ? 0 : currentVideoIndex + 1;
      const inactiveVideo = activeVideo === 1 ? videoRef2.current : videoRef1.current;
      
      if (inactiveVideo) {
        // Load and start playing next video
        inactiveVideo.src = videoSources[nextVideoIndex];
        inactiveVideo.load();
        
        inactiveVideo.oncanplay = () => {
          inactiveVideo.play().then(() => {
            // Start crossfade immediately (both videos playing)
            setTimeout(() => {
              setCurrentVideoIndex(nextVideoIndex);
              setActiveVideo(activeVideo === 1 ? 2 : 1);
              
              // Reset transition state after fade completes
              setTimeout(() => {
                setIsTransitioning(false);
              }, 500);
            }, 100); // Small delay to ensure video is playing
          }).catch(console.error);
        };
      }
    }
  };

  // **REMOVED: No longer needed since we use timeUpdate**
  const handleVideoEnd = () => {
    // This now just ensures we reset if something goes wrong
    if (!isTransitioning) {
      console.log('Video ended without transition - this should not happen normally');
    }
  };

  // Initialize first video
  useEffect(() => {
    if (videoRef1.current) {
      videoRef1.current.src = videoSources[0];
      videoRef1.current.load();
      videoRef1.current.play().catch(console.error);
    }
  }, []);

  return (
    <section
      id="home"
      className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden -mt-20"
    >
      {/* **UPDATED: Videos with timeUpdate for seamless crossfade** */}
      <video
        ref={videoRef1}
        autoPlay
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ease-in-out"
        style={{ 
          zIndex: 1, 
          opacity: activeVideo === 1 ? 1 : 0 
        }}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleVideoEnd}
        onError={(e) => console.error('Video 1 failed to load:', e)}
      >
        Your browser does not support the video tag.
      </video>

      <video
        ref={videoRef2}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ease-in-out"
        style={{ 
          zIndex: 1, 
          opacity: activeVideo === 2 ? 1 : 0 
        }}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleVideoEnd}
        onError={(e) => console.error('Video 2 failed to load:', e)}
      >
        Your browser does not support the video tag.
      </video>
      
      {/* Fallback background in case video doesn't load */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800" style={{ zIndex: 0 }} />
      

      
      {/* Hero content */}
      <div className="relative max-w-4xl" style={{ zIndex: 20 }}>
        {/* Blue accent bar */}
        <div className="w-16 h-2 bg-brand-blue-400 mx-auto mb-6"></div>
        
        <h1 className="text-5xl md:text-6xl font-bold mb-10 text-white drop-shadow-lg">
          Enabling safety {`that’s`} reliable and resilient
        </h1>
        <p className="text-xl md:text-3xl max-w-3xl mb-8 text-gray-200 font-light mx-auto drop-shadow-lg">
          with our expertise in cooling and containment
        </p>
        
        <div className="flex gap-4 justify-center">
          <a
            href="#technology"
            className="text-md px-6 py-3 bg-brand-blue-400 hover:bg-brand-blue-600 text-white item-center rounded-full transition-all duration-300 font-normal"
          >
            Discover more
          </a>
          
        </div>
      </div>

      {/* Scroll indicator */}
     <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
      <ChevronDown className="w-8 h-8 text-white animate-bounce" />
      </div>
    </section>
  );
}