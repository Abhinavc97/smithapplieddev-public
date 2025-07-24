'use client';
import React from 'react';

const NewsCardsGrid = () => {
  const newsData = [
    {
      id: 1,
      image: "/images/abb/Q2_2025_results_PR_thumbnails_3-large.jpg",
      category: "Group press release",
      date: "Jul 17, 2025",
      title: "Q2 2025 results",
      link: "/news/q2-2025-results"
    },
    {
      id: 2,
      image: "/images/abb/Icon_of_the_Seas_-_Image_credit_Royal_Caribbean_Group-large.jpg", 
      category: "Group press release",
      date: "Jul 4, 2025",
      title: "ABB signs 15-year fleet service agreement with Royal Caribbean Group",
      link: "/news/royal-caribbean-agreement"
    },
    {
      id: 3,
      image: "/images/abb/DSC03166-edited-robots_closer-large.jpg",
      category: "Group press release", 
      date: "Jul 2, 2025",
      title: "ABB strengthens China robotics leadership with three new robot families",
      link: "/news/china-robotics-leadership"
    }
   
  ];

    const storyData= [
         {
      id: 1,
      image: "/images/abb/AdobeStock_295900594-Small_16x9.avif",
      category: "Web Story",
      date: "Jun 28, 2025", 
      title: "Revolutionary transport solutions for sustainable mobility",
      link: "/news/transport-solutions"
    },
    {
      id: 2,
      image: "/images/abb/banner-abb-bodyfly-2_16x9.avif",
      category: "Web Story",
      date: "Jun 25, 2025",
      title: "Next-generation wind turbine technology breakthrough",
      link: "/news/wind-turbine-breakthrough"
    },
    {
      id: 3,
      image: "/images/abb/pride-thumbnail_16x9.avif",
      category: "Web Story",
      date: "Jun 20, 2025",
      title: "Building a diverse and inclusive workforce for the future",
      link: "/news/diverse-workforce"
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
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-16 md:py-20 lg:py-4">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="w-12 h-2 bg-red-500 mb-6"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Latest news and stories
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 -ml-3">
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
                  className="w-full h-48 object-cover transition-transform duration-300 group mb-1"
                />
              </div>
              
              {/* Card Content */}
              <div className="p-4">
                {/* Category and Date */}
                <div className="flex items-center text-xs text-gray-500 mb-4">
                  <span className="font-normal text-gray-900">{item.category}</span>
                  <span className="mx-2">•</span>
                  <span>{item.date}</span>
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 transition-colors duration-300 leading-tight">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* See All Button */}
        <div className="text-center py-8">
          <button 
            onClick={() => handleCardClick('/news')}
            className="bg-white hover:bg-gray-300 border-2 text-gray-700 px-6 py-3 rounded-full font-medium transition-colors duration-300"
          >
            See all press releases
          </button>
        </div>

         {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {storyData.map((item) => (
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
                  className="w-full h-48 object-cover transition-transform duration-300 group mb-1"
                />
              </div>
              
              {/* Card Content */}
              <div className="p-4">
                {/* Category and Date */}
                <div className="flex items-center text-xs text-gray-500 mb-4">
                  <span className="font-normal text-gray-900">{item.category}</span>
                  <span className="mx-2">•</span>
                  <span>{item.date}</span>
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 transition-colors duration-300 leading-tight">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>


        {/* See All Button */}
        <div className="text-center py-8">
          <button 
            onClick={() => handleCardClick('/news')}
            className="bg-white hover:bg-gray-300 border-2 text-gray-700 px-6 py-3 rounded-full font-medium transition-colors duration-300"
          >
            See all stories
          </button>
        </div>

      </div>
    </div>
  );
};

export default NewsCardsGrid;