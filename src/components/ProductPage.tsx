'use client';
import React, { useState } from 'react';

const productpage = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoId = "YNrvyRLBS2Y"; // Replace with your YouTube video ID
  
  const handlePlayClick = () => {
    setIsVideoPlaying(true);
  };

  return (
    <div className="w-full bg-white -mt-4">
      {/* YouTube Hero Banner */}
      <div className="w-full bg-white">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="relative w-full" style={{ paddingBottom: '56.25%' /* 16:9 aspect ratio */ }}>
            {!isVideoPlaying ? (
              // Thumbnail with play button overlay
              <div 
                className="absolute top-0 left-0 w-full h-full rounded-lg cursor-pointer group overflow-hidden"
                onClick={handlePlayClick}
                style={{
                  backgroundImage: `url(/images/abb/products/abb_lv-titanium_v2_comp.jpg)`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                {/* Dark overlay on hover */}
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-80 group-hover:scale-110 transition-all duration-300 shadow-2xl">
                    <div className="w-0 h-0 border-l-[16px] border-l-white border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent ml-1"></div>
                  </div>
                </div>
                
                
              </div>
            ) : (
              // YouTube iframe
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-lg"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                title="Motors and Generators Overview"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-5 md:py-5 lg:py-5">
        {/* Section Header */}
        <div className="max-w-5xl mb-4">
          <div className="w-16 h-2 bg-red-500 mt-16 mb-6"></div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-800 mb-14">
           LV Titanium Variable Speed Motors
          </h2>
          <h3 className="text-4xl font-semibold text-gray-800 mb-14">
            Plug-and-play installation with built-in speed control
          </h3>
          <div className="text-base font-light text-gray-800 mb-10">
            <p className="mb-6 text-black">
              {`ABB’s`} groundbreaking LV Titanium Variable Speed Motors combine an advanced drive module and 
              highly efficient motor in a straightforward plug-and-play platform. Ideal for fans, pumps, compressors 
              and many other applications, they cut energy consumption, reduce emissions and save money.
             </p> 

            <p className="mb-6 text-black">
              Industrial customers asked for motors that will save energy and cut emissions, and are very simple to install. 
              ABB worked closely with OEMs and end users to develop the LV Titanium, a Variable Speed Motor that will set new standards
              for performance in food and beverage, water treatment, chemical processing, and many other sectors. Compact size and 
              plug-and-play functionality make the LV Titanium very easy to install, with no commissioning needed. IE5 ultra-premium 
              efficiency reduces energy consumption, while robust, cast-iron frames ensure high reliability, uninterrupted operation
              and minimized downtime. The LV Titanium offers a range of connections, and is easy to integrate with PLCs and other 
              control devices. For customers sourcing higher volumes, ABB offers customization services to tailor the motors for a
              perfect match with the application.

            </p>
            
          </div>
          <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full text-base font-normal transition-colors">
            Discover how LV Titanium could benefit your operations
          </button>

          <div className="w-16 h-2 bg-red-500 mt-16 mb-6"></div>
          <h2 className="text-4xl font-semibold text-gray-800 mb-14">
           How can we help?
          </h2>




        </div>
      </div>
    </div>
  );
};

export default productpage;