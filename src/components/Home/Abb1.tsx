import React from 'react';

const abb1 = () => {
  return (
    <div className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-16 md:py-20 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_7fr] gap-1 lg:gap-2 items-start">
          {/* Left Content */}
          <div className="bg-white lg:pr-4">
            <div className="w-12 h-2 bg-red-500 mb-6 "></div>
            <h1 className="text-5xl md:text-5xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight ">
              Q2 2025
            </h1>
            <p className="text-sm md:text-sm font-bold text-gray-700 mb-8 leading-relaxed ">
              {`ABB's`} 2025 Q2 numbers at a glance
            </p>
            <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full font-medium transition-colors">
              Learn more
            </button>
          </div>

          {/* Right Content - Financial Results */}
          <div className="relative ">
            <img
              src="/images/abb/home/abb.gif"
              className="w-full h-auto object-cover"
              alt="Q2 2025 Financial Results"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default abb1;