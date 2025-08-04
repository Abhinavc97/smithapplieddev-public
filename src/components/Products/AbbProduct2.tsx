'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

const products = [
  {
    id: 1,
    image: "/images/abb/products/modular-induction-motor-image---smallc4f8a8f3c1f463c09537ff0000433538.jpg",
    title: "Passive Cooled Emergency Shower",
    link: "/showers/passiveshower"
  },
  {
    id: 2,
    image: "/images/abb/products/iec-lv.jpg",
    title: "IEC Low voltage motors",
    link: "/products/productpage"
  },
  {
    id: 3,
    image: "/images/abb/products/nema-thumbnail.jpg",
    title: "NEMA Low voltage motors",
    link: "/products/productpage"
  },
  {
    id: 4,
    image: "/images/abb/products/generators.jpg",
    title: "Generators",
    link: "/products/productpage"
  },
  {
    id: 5,
    image: "/images/abb/products/synchronous-condensers282f94f3c1f463c09537ff0000433538.jpg",
    title: "Synchronous condensers",
    link: "/products/productpage"
  },
  {
    id: 6,
    image: "/images/abb/products/synchronous-motors-water-irrigation-1-1-(2).jpg",
    title: "Synchronous motors",
    link: "/products/productpage"
  },
  {
    id: 7,
    image: "/images/abb/products/abb-mv-titanium-2.png",
    title: "MV Titanium",
    link: "/products/productpage"
  },
  {
    id: 8,
    image: "/images/abb/products/f_00000029.jpg",
    title: "IMD - ABB Integrated Motor Drives",
    link: "/products/productpage"
  },
  {
    id: 9,
    image: "/images/abb/products/abb_im_hero_thumb.jpg",
    title: "LV Titanium variable speed motor",
    link: "/products/productpage"
  }


];


const AbbProduct2 = () => {
  const router = useRouter();
  function handleCardClick(link: string): void {
    router.push(link);
  }

  return (
    <div className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-5 md:py-5 lg:py-5">

        {/* Section Header */}
        <div className="max-w-5xl mb-12">
          <div className="w-12 h-2 bg-brand-blue-400 mt-16 mb-6"></div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-5">
            Product portfolio
          </h2>
        </div>
        {/* Cards Grid */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-4">
          {products.map((item) => (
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

export default AbbProduct2;