import React from 'react';

const abb1 = () => {
  return (
    <div className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-16 md:py-20 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_7fr] gap-1 lg:gap-2 items-start">
          {/* Left Content */}
          <div className="bg-white lg:pr-4">
            <div className="w-12 h-2 bg-brand-blue-400 mb-6 "></div>
            <h1 className="text-5xl md:text-5xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight ">
              Mission
            </h1>
            <p className="text-md md:text-md font-bold text-gray-700 mb-8 leading-relaxed ">
              No power, no maintenance, and zero downtime
            </p>
            <button className="bg-brand-blue-400 hover:bg-brand-blue-500 text-white px-8 py-3 rounded-full font-medium transition-colors">
              Learn more
            </button>
          </div>

          {/* Right Content - Financial Results */}
          <div className="relative ">
            <img
              src="/images/sa/zerobelieve.gif" //"/images/abb/home/abb.gif"
              className="w-full h-auto object-cover"
              alt="zero belief"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default abb1;