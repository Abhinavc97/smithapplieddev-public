// components/DynamicProductPage.tsx - Simplified component
'use client';
import Link from 'next/link';
import React from 'react';
import { usePathname } from 'next/navigation';
import { productPageConfigurations, type ProductPageContent } from '../../data/productsInfoData';

interface Props {
  routeKey?: string;
  customContent?: ProductPageContent;
}

const DynamicProductPage: React.FC<Props> = ({ 
  routeKey,
  customContent 
}) => {
  const pathname = usePathname();
  
  const getContent = (): ProductPageContent => {
    if (customContent) return customContent;
    if (routeKey && productPageConfigurations[routeKey]) {
      return productPageConfigurations[routeKey];
    }
    if (pathname && productPageConfigurations[pathname]) {
      return productPageConfigurations[pathname];
    }
    return productPageConfigurations.default;
  };

  const content = getContent();
  const accentColor = content.accentColor || 'bg-brand-blue-400';
  const hoverColor = accentColor.includes('blue') ? 'hover:bg-brand-blue-500' : 
                   accentColor.includes('red') ? 'hover:bg-red-600' : 
                   'hover:opacity-90';

  return (
    <div className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-5 md:py-5 lg:py-5">
        <div className="max-w-5xl mb-4">
          <div className={`w-16 h-2 ${accentColor} mt-16 mb-6`}></div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-gray-800 mb-14">
            {content.title}
          </h2>
          
          <h3 className="text-4xl font-semibold text-gray-800 mb-14">
            {content.subtitle}
          </h3>
          
          <div className="text-base font-light text-gray-800 mb-10">
            <p className="mb-6 text-black">
              {content.description}
            </p>
            
            <ul className="list-none space-y-1">
              {content.features.map((feature, index) => (
                <li key={index}>
                  <strong>• {feature.title}:</strong> {feature.description}
                </li>
              ))}
            </ul>
          </div>
          
          <Link href={content.ctaLink}>
            <button className={`${accentColor} ${hoverColor} text-white px-8 py-3 rounded-full text-base font-normal transition-colors`}>
              {content.ctaText}
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DynamicProductPage;
