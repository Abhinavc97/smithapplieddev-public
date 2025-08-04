'use client';
import React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { portfolioConfigurations, type Product, type PortfolioSection } from '../../data/productsGridData';

interface Props {
  routeKey?: string;
  customPortfolio?: PortfolioSection;
  category?: string; // Filter products by category
}

const DynamicProductPortfolio: React.FC<Props> = ({ 
  routeKey,
  customPortfolio,
  category 
}) => {
  const router = useRouter();
  const pathname = usePathname();
  
  const getPortfolio = (): PortfolioSection => {
    // Priority 1: Custom portfolio passed as prop
    if (customPortfolio) return customPortfolio;
    
    // Priority 2: Route key passed as prop  
    if (routeKey && portfolioConfigurations[routeKey]) {
      return portfolioConfigurations[routeKey];
    }
    
    // Priority 3: Current pathname
    if (pathname && portfolioConfigurations[pathname]) {
      return portfolioConfigurations[pathname];
    }
    
    // Fallback: Default portfolio
    return portfolioConfigurations.default;
  };

  const portfolio = getPortfolio();
  
  // Filter products by category if specified
  const filteredProducts = category 
    ? portfolio.products.filter(product => product.category === category)
    : portfolio.products;

  const handleCardClick = (link: string): void => {
    router.push(link);
  };

  const accentColor = portfolio.accentColor || 'bg-brand-blue-400';
  const gridCols = portfolio.gridCols || 'lg:grid-cols-4';

  return (
    <div className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-5 md:py-5 lg:py-5">
        
        {/* Section Header */}
        <div className="max-w-5xl mb-12">
          <div className={`w-12 h-2 ${accentColor} mt-16 mb-6`}></div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-5">
            {portfolio.title}
          </h2>
          {portfolio.subtitle && (
            <p className="text-xl text-gray-600 mb-4">
              {portfolio.subtitle}
            </p>
          )}
        </div>

        {/* Cards Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 ${gridCols} gap-x-3 gap-y-4`}>
          {filteredProducts.map((item: Product) => (
            <div
              key={item.id}
              onClick={() => handleCardClick(item.link)}
              className="bg-white hover:bg-gray-100 overflow-hidden cursor-pointer transform duration-300 group"
            >
              {/* Card Image */}
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-40 object-cover transition-transform duration-300 group mb-1"
                />
              </div>

              {/* Card Content */}
              <div className="p-4">
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 transition-colors duration-300 text-center leading-tight">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default DynamicProductPortfolio;