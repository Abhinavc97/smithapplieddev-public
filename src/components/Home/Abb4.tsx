import React from 'react';

const OverlappingContentSection = () => {
  return (
    <div className="w-full bg-white relative overflow-hidden min-h-screen">
      
      <div className="mb-60">
      {/* Single Background Image */}
      <img src="/images/abb/home/Did_you_know_KV_200819_tescik 2_16x9 copy.jpg"
      className="absolute left-20 top-1/4 transform -translate-y-1/2 w-65/100 h-auto"
      alt=""/>
        
     

      {/* Content Container */}
      <div className="relative z-10 flex items-center justify-end min-h-screen px-8 py-20 mr-16">
        
        {/* Central Content Box */}
        <div className="bg-white max-w-2xl w-full p-8 md:p-12">
          {/* Red Accent Line */}
          <div className="w-12 h-1 bg-brand-blue-400 mb-6"></div>
          
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            Did you know?
          </h2>
          
          {/* Content Paragraph */}
          <p className="text-normal text-gray-600 leading-relaxed mb-12">
            How can an electric propulsion system save 1,000,000 tons of fuel and 
            contribute to a more sustainable future? How does a cable tie developed 
            in 1958 contribute to the latest Mars expedition? And what does the 
            monitoring of industrial motors have in common with a conventional 
            fitness tracker? Here, we take you through some of the most interesting 
            facts and trivia of our {`company's`} portfolio – with short, easy to 
            understand explanations.
          </p>
          
          {/* Button Container - Right Aligned */}
          <div className="flex justify-end">
            <button className="bg-brand-blue-400 hover:bg-brand-blue-500 border-2 border-brand-blue-400 hover:border-brand-blue-500 text-white px-6 py-2 rounded-full font-medium transition-all duration-300 ">
              Learn more
            </button>
          </div>
        </div>
      </div>
      </div>

        <div>
        {/* Single Background Image */}
      <img src="/images/abb/home/gen-3-car-4_16x9 copy.jpg"
      className="absolute right-20 top-3/4 transform -translate-y-1/2 w-3/4 h-auto" alt=""/>
        
     

      {/* Content Container */}
      <div className="relative z-10 flex items-center justify-start min-h-screen px-8 py-20 ml-16">
        
        {/* Central Content Box */}
        <div className="bg-white max-w-2xl w-full p-8 md:p-12">
          {/* Red Accent Line */}
          <div className="w-12 h-1 bg-brand-blue-400 mb-6"></div>
          
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            Discover ABB FIA Formula E World Championship
          </h2>
          
          {/* Content Paragraph */}
          <p className="text-normal text-gray-600 leading-relaxed mb-6">
            Explore how ABB and the world’s most exciting electric motorsport series, ABB Formula E, are driving progress in technology that will help in the race for the energy transition.
          </p>
          
          {/* Button Container - Right Aligned */}
          <div className="flex justify-end">
            <button className="bg-brand-blue-400 hover:bg-brand-blue-500 border-2 border-brand-blue-400 hover:border-brand-blue-500 text-white px-6 py-2 rounded-full font-medium transition-all duration-300 ">
              Learn more
            </button>
          </div>
        </div>
      </div>
      </div>



    </div>

    

    

  );
};

export default OverlappingContentSection;