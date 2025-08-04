// src/components/DynamicDetailedProductPage.tsx

'use client';
import { useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import React, { useState } from 'react';
import { detailedProductConfigurations, type DetailedProductContent } from '../../data/detailedProductData';

interface Props {
  routeKey?: string;
  customContent?: DetailedProductContent;
}


const staticHelpCards = [
  {
    id: 1,
    image: "/images/abb/products/abb_picto_48x48_08_headset_0344.png",
    title: "Contact Us now",
    desc: "Complete our simple form and a member of the ABB team will get in touch",
    button: "Get in touch",
    link: "/contact"
  },
  {
    id: 2,
    image: "/images/abb/products/abb_picto_48x48_10_people_0446.png",
    title: "Channel partner",
    desc: "Looking where to buy? quickly find a ABB channel partner",
    button: "Find a channel partner",
    link: "/"
  },
  {
    id: 3,
    image: "/images/abb/products/abb_picto_48x48_03_low_voltage_motor_0086.png",
    title: "ABB Optimizer",
    desc: "An online tool that helps you to find the optimal electrical motor for any MEPS worldwide",
    button: "View the ABB Optimizer",
    link: "/"
  },
  {
    id: 4,
    image: "/images/abb/products/abb_picto_48x48_09_paper_stack_0421.png",
    title: "LV Titanium Variable Speed Motor",
    desc: "Click below to view the Product Note",
    button: "View product note",
    link: "/"
  }
];

const DynamicDetailedProductPage: React.FC<Props> = ({ 
  routeKey,
  customContent 
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const getContent = (): DetailedProductContent => {
    // Priority 1: Custom content passed as prop
    if (customContent) return customContent;
    
    // Priority 2: Route key passed as prop  
    if (routeKey && detailedProductConfigurations[routeKey]) {
      return detailedProductConfigurations[routeKey];
    }
    
    // Priority 3: Current pathname
    if (pathname && detailedProductConfigurations[pathname]) {
      return detailedProductConfigurations[pathname];
    }
    
    // Fallback: Default content
    return detailedProductConfigurations.default;
  };

  const content = getContent();
  const accentColor = content.accentColor || 'bg-brand-blue-400';
  const hoverColor = accentColor.includes('blue') ? 'hover:bg-brand-blue-500' : 
                   accentColor.includes('red') ? 'hover:bg-red-600' : 
                   accentColor.includes('green') ? 'hover:bg-green-600' :
                   'hover:opacity-90';

  const handlePlayClick = () => {
    setIsVideoPlaying(true);
  };

  const handleCardClick = (link: string): void => {
    router.push(link);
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
                  backgroundImage: `url(${content.videoThumbnail})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                {/* Dark overlay on hover */}
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`w-14 h-14 ${accentColor} rounded-full flex items-center justify-center opacity-0 group-hover:opacity-80 group-hover:scale-110 transition-all duration-300 shadow-2xl`}>
                    <div className="w-0 h-0 border-l-[16px] border-l-white border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent ml-1"></div>
                  </div>
                </div>
              </div>
            ) : (
              // YouTube iframe
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-lg"
                src={`https://www.youtube.com/embed/${content.videoId}?autoplay=1`}
                title={content.videoTitle || content.title}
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
          <div className={`w-16 h-2 ${accentColor} mt-16 mb-6`}></div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-800 mb-14">
            {content.title}
          </h2>
          <h3 className="text-4xl font-semibold text-gray-800 mb-14">
            {content.subtitle}
          </h3>
          <div className="text-base font-light text-gray-800 mb-10">
            {content.description.map((paragraph, index) => (
              <p key={index} className="mb-6 text-black">
                {paragraph}
              </p>
            ))}
          </div>
          
          {content.ctaLink ? (
            <button 
              onClick={() => router.push(content.ctaLink!)}
              className={`${accentColor} ${hoverColor} text-white px-8 py-3 rounded-full text-base font-normal transition-colors`}
            >
              {content.ctaText}
            </button>
          ) : (
            <button className={`${accentColor} ${hoverColor} text-white px-8 py-3 rounded-full text-base font-normal transition-colors`}>
              {content.ctaText}
            </button>
          )}

          {/* Static "How can we help?" Section */}
          <div className={`w-16 h-2 ${accentColor} mt-16 mb-6`}></div>
          <h2 className="text-4xl font-semibold text-gray-800 mb-14">
            How can we help?
          </h2>

          {/* Static Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {staticHelpCards.map((item) => (
              <div
                key={item.id}
                className="bg-white overflow-hidden transform duration-300 group flex flex-col h-full"
              >
                {/* Card Image */}
                <div className="relative overflow-hidden mb-8">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-max-48 max-h-48 items-start transition-transform duration-300 group"
                  />
                </div>

                {/* Card Content - FLEXBOX LAYOUT FOR EQUAL HEIGHTS */}
                <div className="flex flex-col flex-grow">
                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 transition-colors duration-300 leading-tight mb-4">
                    {item.title}
                  </h3>

                  {/* Description - GROWS TO FILL SPACE */}
                  <h4 className="text-md font-light text-gray-900 transition-colors duration-300 mb-6 flex-grow">
                    {item.desc}
                  </h4>

                  {/* Button Container - PUSHED TO BOTTOM */}
                  <div className="mt-auto">
                    <button
                      onClick={() => handleCardClick(item.link)}
                      className={`${accentColor} ${hoverColor} text-white px-6 py-3 cursor-pointer rounded-full text-base font-normal transition-colors`}
                    >
                      {item.button}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Optional Graphics */}
          {content.showGraphics && (
            <Image 
              src="/images/sa/image.png"
              alt="line graphic left to right"
              width={600}
              height={400}
              className="max-w-5xl h-auto mx-auto"
            />
          )}

          {/* Benefits Section */}
          <div className="grid grid-cols-2 gap-8 items-start mb-14">
            <div className="relative -ml-5">
              <Image
                src={content.benefitsImage}
                className="w-full h-auto object-cover my-auto"
                width={300}
                height={200}
                alt={content.benefitsTitle}
              />
            </div>

            <div className="bg-white text-black -mr-10">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-14">
                {content.benefitsTitle}
              </h2>

              <ul className="list-none font-light gap-y-2 leading-relaxed">
                {content.benefits.map((benefit, index) => (
                  <li key={index}>
                    <strong>• {benefit.title}:</strong> {benefit.description}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Optional Graphics */}
          {content.showGraphics && (
            <Image 
              src="/images/sa/image (1).png"
              alt="line graphic right to left"
              width={600}
              height={400}
              className="max-w-5xl h-auto mx-auto"
            />
          )}

          {/* Performance/Specifications Section */}
          <div className={`w-16 h-2 ${accentColor} mt-16 mb-6`}></div>
          <h2 className="text-5xl font-semibold text-gray-800 mb-14">
            {content.performanceTitle}
          </h2>

          <div className="max-w-4xl">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">
              {content.performanceSubtitle}
            </h3>

            <div className="bg-white text-sm mb-28">
              <table className="w-full">
                <tbody>
                  {content.specifications.map((spec, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="py-2 pr-8 text-gray-600 font-normal">{spec.property}</td>
                      <td className="py-2 text-gray-600 font-normal">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DynamicDetailedProductPage;