'use client';
import React from 'react';

const NewsCardsGrid = () => {
  const newsData = [
    {
      id: 1,
      image: "images/abb/home/abb_emax3-circuit-breaker_16x9.avif",
      category: "Electrification",
      title: "SACE Emax 3: Solving whats next",
      desc: "ABB has revealed the next generation of its flagship air circuit breaker. Aimed at large facilities with high power demands, including data centers, advanced manufacturing sites and critical infrastructure including hospitals and airports, Emax 3 is designed to address increased concerns about grid stability, cybersecurity, and the surging power needs of Artificial Intelligence (AI) in data centers.  ",
      link: "#"
    },
    {
      id: 2,
      image: "/images/abb/home/ABB Motion key visual_whitepaper_2025_16x9.avif", 
      category: "Motion",
      title: "Whitepaper: Achieving the COP28 UAE Consensus",
      desc:"ABB has set out the scale of the challenge facing the global industrial sector and emphasizes the critical role of industrial energy efficiency in meeting rising energy demand while strengthening energy security & affordability and driving industrial competitiveness. With 45% of the world’s electricity converted by industrial electric motors into motion, industrial energy efficiency is a part of the solution that cannot be overlooked.",
      link: "#"
    },
    {
      id: 3,
      image: "/images/abb/home/Making a world of difference_16x9.avif",
      category: "Process Automation", 
      title: "Making a world of difference",
      desc:"We automate, electrify, and digitalize the largest and most complex infrastructures on our planet – to make a world of difference through process automation.",
      link: "#"
    },
    {
      id: 4,
      image: "/images/abb/home/Tile image Exhibition_16x9.avif",
      category: "Robotics & Discrete Automation", 
      title: "Virtual Exhibition",
      desc:"ABB Robotics is a pioneer in robotics, machine automation and digital services, providing innovative solutions for a diverse range of industries, from automotive to electronics to logistics.",
      link: "#"
    }
   
  ];

   

  const handleCardClick = (link: string) => {
    // Handle navigation - replace with your routing logic
    console.log('Navigate to:', link);
    // For Next.js: router.push(link)
    // For React Router: navigate(link)
  };

  return (
    <div className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-16 md:py-20 lg:py-15">
        
        {/* Section Header */}
        <div className="mb-12 text-center">
          <div className="w-12 h-2 bg-brand-blue-400 mb-6 mx-auto"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 ">
            Meet our business areas
          </h2>
          <h3 className="max-w-3xl text-2xl font-light text-gray-800 mx-auto">
            Electrification, Motion, Process Automation and Robotics & Discrete Automation: discover
            how our four business areas and the 19 divisions they comprise push the boundaries of technology, 
            driving innovation and value for customers every day.
            </h3>
            <div className="py-8">
            <button className=" bg-brand-blue-400 hover:bg-brand-blue-500 text-white px-8 py-3 rounded-full font-medium transition-colors">
            Learn more
        </button>
        </div>
        </div>
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="w-12 h-2 bg-brand-blue-400 mb-6"></div>
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-6 ">
            ABB innovations at work
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-0 gap-y-6 -ml-3">
          {newsData.map((item) => (
            <div
              key={item.id}
              onClick={() => handleCardClick(item.link)}
              className="bg-white hover:bg-gray-100 overflow-hidden cursor-pointer transform duration-300 group"
            >
              {/* Card Image */}
              <div className="relative overflow-hidden p-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover transition-transform duration-300 group"
                />
              </div>
              
              {/* Card Content */}
              <div className="p-4 -mt-3">
                {/* Category and Date */}
                <div className="flex items-center text-xs text-gray-500 mb-2">
                  <span className="font-normal text-gray-900">{item.category}</span>
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 transition-colors duration-300 leading-tight mb-3">
                  {item.title}
                </h3>
                <h4 className="text-l font-normal text-gray-600 transition-colors duration-300 leading-normal mb-5"> 
                    {item.desc}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsCardsGrid;