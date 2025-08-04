'use client'
import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Highlight {
    id: number;
    image: string;
    title: string;
}

const HighlightsGrid: React.FC = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [currentIndex, setCurrentIndex] = useState<number>(0);

    const highlights: Highlight[] = [
        {
            id: 1,
            image: "/images/abb/products/lv-titanium--vsm.jpg",
            title: "ABB unifies motor and drive in a streamlined plug-and-play platform"
        },
        {
            id: 2,
            image: "/images/abb/products/iec-frontpage-segment-cement.jpg",
            title: "Space-saving system targets energy costs and carbon footprint"

        },
        {
            id: 3,
            image: "/images/abb/products/iec-frontpage-segment-power.jpg",
            title: "ABB Motors & Generators China Celebrates Anniversaries with Energy Efficiency Milestone"
           
        },
        {
            id: 4,
            image: "/images/abb/products/iec-frontpage-segment-water-wastewater.jpg",
            title: "ABB General Performance motors - the EU's 'right now' choice"
        },
        {
            id: 5,
            image: "/images/abb/products/iec-frontpage-segment-oilgas.jpg",
            title: "Revolutionary marine propulsion systems for sustainable shipping"
        },
        {
            id: 6,
            image: "/images/abb/products/iec-frontpage-segment-metals.jpg",
            title: "Next-generation industrial automation solutions"
        },
        {
            id: 7,
            image: "/images/abb/products/nema-thumbnail.jpg",
            title: "Renewable energy solutions for a sustainable future"
        },
        {
            id: 8,
            image: "/images/abb/products/synchronous-motors-water-irrigation-1-1-(2).jpg",
            title: "Digital services transforming industrial operations"
        }
    ];

    const itemsPerPage: number = 4;
    const totalPages: number = Math.ceil(highlights.length / itemsPerPage);

    const scrollToIndex = (index: number) => {
        const scrollContainer = scrollRef.current;
        if (scrollContainer) {
            const cardWidth: number = scrollContainer.scrollWidth / highlights.length;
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
            <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-16 md:py-20">

                {/* Section Header */}
                <div className="mb-12">
                    <div className="w-16 h-2 bg-brand-blue-400 mb-6"></div>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                        Highlights
                    </h2>
                </div>

                {/* Scrollable Grid Container */}
                <div className="relative">

                    {/* Navigation Arrows */}
                    <button
                        onClick={scrollPrev}
                        className="absolute left-0 top-1/4 transform -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 bg-gray-400 border-gray-300 rounded-full flex items-center justify-center transition-all duration-200 shadow-md"
                    >
                        <ChevronLeft className="w-5 h-5 text-white" />
                    </button>

                    <button
                        onClick={scrollNext}
                        className="absolute right-0 top-1/4 transform -translate-y-1/2 translate-x-4 z-10 w-10 h-10 bg-gray-400 border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 shadow-md"
                    >
                        <ChevronRight className="w-5 h-5 text-white" />
                    </button>

                    {/* Scrollable Cards Container */}
                    <div
                        ref={scrollRef}
                        className="flex overflow-x-auto scrollbar-hide  pb-4"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {highlights.map((item: Highlight) => (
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
                                <div className="pr-4 mb-16">
                                    <h3 className="text-xl font-semibold text-gray-900 leading-tight transition-colors duration-200 ">
                                        {item.title}
                                    </h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Dot Indicators */}
                <div className="flex justify-center mt-8 space-x-2">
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


            </div>

            

            <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
        </div>
    );
};

export default HighlightsGrid;