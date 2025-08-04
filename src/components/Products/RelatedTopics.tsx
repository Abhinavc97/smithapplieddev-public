'use client'
import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Topic {
    id: number;
    image: string;
    title: string;
}
const handleCardClick = (link: string) => {
    // Handle navigation - replace with your routing logic
    console.log('Navigate to:', link);
    // For Next.js: router.push(link)
    // For React Router: navigate(link)
  };

const TopicsGrid: React.FC = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [currentIndex, setCurrentIndex] = useState<number>(0);

    const topics: Topic[] = [
        {
            id: 1,
            image: "/images/abb/products/lv-titanium--vsm.jpg",
            title: "Drivers"
        },
        {
            id: 2,
            image: "/images/abb/products/iec-frontpage-segment-cement.jpg",
            title: "Service"

        },
        {
            id: 3,
            image: "/images/abb/products/iec-frontpage-segment-power.jpg",
            title: "ABB Optimizer"

        },
        {
            id: 4,
            image: "/images/abb/products/iec-frontpage-segment-water-wastewater.jpg",
            title: "Supplier quality"
        },
        {
            id: 5,
            image: "/images/abb/products/iec-frontpage-segment-oilgas.jpg",
            title: "Eco Design for motors and drives"
        },
        {
            id: 6,
            image: "/images/abb/products/iec-frontpage-segment-metals.jpg",
            title: "Transaction motors"
        },
        {
            id: 7,
            image: "/images/abb/products/nema-thumbnail.jpg",
            title: "Cost of ownership"
        }
    ];


    const partners = [
        {
            id: 1,
            image: "/images/abb/products/abb-value-provider-program-237.jpg",
            title: "ABB Value Provider Program",
            description:"ABB Value Providers deliver the authorized offering of sales, support, service and engineering in close co-operation with ABB.",
            link:""
        },
        {
            id: 2,
            image: "/images/abb/products/partners-by-country-237.jpg",
            title: "Partners by country",
            description:"Find the ABB Value Providers, the official members of ABB Value Provider Program.",
            link:""
            

        },
        {
            id: 3,
            image: "/images/abb/products/abb-channel-partner-portal-237.jpg",
            title: "Motors and Generators Channel Partners portal",
            description:"Acces controlled dedicated website with tools and support information for partners when in partnership with ABB",
            link:""

        },
        {
            id: 4,
            image: "/images/abb/products/interested-in-partnership-237.jpg",
            title: "Interested in partnership?",
            description:"Contact Information",
            link:""
        }
    ];

    const itemsPerPage: number = 4;
    const totalPages: number = Math.ceil(topics.length / itemsPerPage);

    const scrollToIndex = (index: number) => {
        const scrollContainer = scrollRef.current;
        if (scrollContainer) {
            const cardWidth: number = scrollContainer.scrollWidth / topics.length;
            const scrollPosition: number = (index as number) * (cardWidth as number) * (itemsPerPage as number);

            scrollContainer.scrollTo({
                left: scrollPosition,
                behavior: 'smooth'
            });
            setCurrentIndex(index);
        }
    };

    const scrollNext = (): void => {
        const nextIndex: number = currentIndex < totalPages - 1 ? currentIndex + 1 : 0;
        scrollToIndex(nextIndex);
    };

    const scrollPrev = (): void => {
        const prevIndex: number = currentIndex > 0 ? currentIndex - 1 : totalPages - 1;
        scrollToIndex(prevIndex);
    };

    return (
        <div className="w-full bg-white">
            <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-16 md:py-14">

                {/* Section Header */}
                <div className="mb-12">
                    <div className="w-16 h-2 bg-brand-blue-400 mb-6"></div>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                        Related Topics
                    </h2>
                </div>

                {/* Scrollable Grid Container */}
                <div className="relative">

                    {/* Navigation Arrows */}
                    <button
                        onClick={scrollPrev}
                        className="absolute left-0 top-1/3 transform -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 bg-gray-400 border-gray-300 rounded-full flex items-center justify-center transition-all duration-200 shadow-md"
                    >
                        <ChevronLeft className="w-5 h-5 text-white" />
                    </button>

                    <button
                        onClick={scrollNext}
                        className="absolute right-0 top-1/3 transform -translate-y-1/2 translate-x-4 z-10 w-10 h-10 bg-gray-400 border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 shadow-md"
                    >
                        <ChevronRight className="w-5 h-5 text-white" />
                    </button>

                    {/* Scrollable Cards Container */}
                    <div
                        ref={scrollRef}
                        className="flex overflow-x-auto scrollbar-hide  pb-4"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {topics.map((item: Topic) => (
                            <div
                                key={item.id}
                                className="flex-none w-64 bg-white group hover:bg-gray-200 cursor-pointer p-2"
                            >
                                {/* Card Image */}
                                <div className="relative overflow-hidden mb-4">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-auto h-auto inset-0 object-cover transition-transform duration-300"
                                    />

                                </div>

                                {/* Card Content */}
                                <div className="pr-4 ">
                                    <h3 className="text-xl font-semibold text-gray-900 leading-tight transition-colors duration-200 ">
                                        {item.title}
                                    </h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Dot Indicators */}
                <div className="flex justify-center mt-8 mb-24 space-x-2">
                    {Array.from({ length: totalPages }).map((_, index: number) => (
                        <button
                            key={index}
                            onClick={() => scrollToIndex(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-200 ${index === currentIndex
                                ? 'bg-gray-700'
                                : 'bg-gray-300 hover:bg-gray-400'
                                }`}
                        />
                    ))}
                </div>


                {/* Section Header */}
                <div className="mb-12">
                    <div className="w-16 h-2 bg-brand-blue-400 mb-6"></div>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                        Channel partners
                    </h2>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 -ml-3 -mt-6 mb-16">
                    {partners.map((item) => (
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
                                    className="w-auto h-auto object-cover transition-transform duration-300 group"
                                />
                            </div>

                            {/* Card Content */}
                            <div className="p-4">

                                {/* Title */}
                                <h3 className="text-xl font-semibold text-gray-900 transition-colors duration-300 leading-tight -mt-6 mb-3">
                                    {item.title}
                                </h3>

                                <h3 className="text-md font-light text-gray-900 transition-colors duration-300">
                                    {item.description}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>


            </div>



            <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
        </div>
    );
};

export default TopicsGrid;