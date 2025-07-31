'use client';
import React, { useState } from 'react';
import Image from 'next/image';

const toolsData = [
  {
    id: 1,
    image: "/images/abb/jn1598-abb-synrm-still013b9f191f3c1f463c09537ff0000433538.png",
    title: "Drive and motor selector",
    description: "Instead of flipping through paper catalogs or databases of datasheets, find the drive, softstarter or motor you need based on a series of simple questions.",
    buttonText: "Find the right drive and motor for your organization",
    link: "/"
  },
  {
    id: 2,
    image: "/images/abb/abb-optimizer92f191f3c1f463c09537ff0000433538.png", 
    title: "ABB Optimizer",
    description: "An online tool that helps you to find the optimal electrical motor for any MEPS worldwide, ensuring compliance and efficiency for your specific requirements.",
    buttonText: "Use ABB Optimizer",
    link: "/"
  },
  {
    id: 3,
    image: "/images/abb/hero_banner_v3_motorse1f191f3c1f463c09537ff0000433538.jpg",
    title: "ABB Access 24/7",
    description: "Get instant access to technical documentation, software downloads, and support resources whenever you need them, available around the clock.",
    buttonText: "Access ABB 24/7 portal",
    link: "/"
  },
  {
    id: 4,
    image: "/images/abb/abb_smart_sensor_service_guy1df291f3c1f463c09537ff0000433538.jpg",
    title: "ABB Ability™ Smart Sensor for motors",
    description: "Monitor motor health and performance in real-time with wireless sensors that provide predictive maintenance insights and reduce downtime.",
    buttonText: "Learn about Smart Sensors",
    link: "/"
  }
];

const ToolsAndServices = () => {
  const [selectedCard, setSelectedCard] = useState<number | null>(null);

  const toggleCard = (cardId: number) => {
    setSelectedCard(selectedCard === cardId ? null : cardId);
  };

  const selectedTool = toolsData.find(tool => tool.id === selectedCard);

  return (
    <div className="w-full bg-white py-10">
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
        {/* Section Header */}
        <div className="mb-16">
          <div className="w-16 h-2 bg-brand-blue-400 mb-6"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            Tools and services
          </h2>
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {toolsData.map((tool) => (
            <div key={tool.id} className=" bg-white hover:bg-gray-100 group">
              {/* Card Image */}
              <div className="relative w-auto h-32 mb-6 overflow-hidden">
                <Image
                  src={tool.image}
                  alt={tool.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Card Title */}
              <h3 className=" text-xl text-center font-bold text-gray-900 mb-4 leading-tight">
                {tool.title}
              </h3>

              {/* Clickable Chevron */}
              <button
                onClick={() => toggleCard(tool.id)}
                className="w-full flex justify-center focus:outline-none"
              >
                <svg
                  className={`w-6 h-6 transform transition-all duration-300 ${
                    selectedCard === tool.id 
                      ? 'rotate-180 text-brand-blue-400' 
                      : 'rotate-0 text-gray-400 hover:text-brand-blue-400'
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* Central Featured Description Area */}
        <div
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            selectedCard 
              ? 'max-h-96 opacity-100' 
              : 'max-h-0 opacity-0 mt-0'
          }`}
        >
          {selectedTool && (
            <div className="bg-white">
              <div className="max-w-5xl text-start">
                {/* Featured Description */}
                <p className="text-gray-700 text-lg text-start leading-relaxed mb-8">
                  {selectedTool.description}
                </p>

                {/* Featured Button */}
                <button className="bg-white border border-gray-300 hover:border-gray-500 hover:bg-gray-200 text-gray-800  px-8 py-3 rounded-full text-base font-semibold transition-all duration-300 shadow-sm">
                  {selectedTool.buttonText}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ToolsAndServices;