'use client';

import { useState } from 'react';
import Link from 'next/link'

export default function ProductPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [expandedSections, setExpandedSections] = useState({
    features: false,
    documentation: false,
    environmental: false,
    warranty: false,
  });

  const productImages = [
    "/images/passive-cooled.png",
    "/images/passive-cooled.png", 
    "/images/passive-cooled.png",
  ];

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section as keyof typeof prev]
    }));
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation Breadcrumb */}
      <div className="bg-black px-6 py-4 border-b border-gray-800">
        <nav className="max-w-7xl mx-auto">
          <ol className="flex items-center space-x-2 text-sm text-gray-300">
            <li><Link href="/" className="hover:text-blue-400 transition">Home</Link></li>
            <li className="text-gray-500">»</li>
            <li><Link href="/products" className="hover:text-blue-400 transition">Products</Link></li>
            <li className="text-gray-500">»</li>
            <li><Link href="/products/emergency-showers" className="hover:text-blue-400 transition">Emergency Showers</Link></li>
            <li className="text-gray-500">»</li>
            <li className="text-blue-400">Passive Cooled Safety Tank Shower</li>
          </ol>
        </nav>
      </div>

      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column - Images */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="bg-gray-900 rounded-lg p-8 aspect-square flex items-center justify-center">
              <img
                src={productImages[selectedImage]}
                alt="Passive Cooled Safety Tank Shower"
                className="max-w-full max-h-full object-contain"
              />
            </div>
            
            {/* Thumbnail Navigation */}
            <div className="flex space-x-4">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                    selectedImage === index 
                      ? 'border-blue-500' 
                      : 'border-gray-700 hover:border-gray-500'
                  }`}
                >
                  <img
                    src={image}
                    alt={`View ${index + 1}`}
                    className="w-full h-full object-cover bg-gray-800"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column - Product Info */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-bold text-white mb-4">
                Passive Cooled Safety Tank Shower
              </h1>
              
              <div className="text-lg text-blue-400 font-semibold mb-6">
                PC-ST-001
              </div>
              
              <div className="text-gray-300 text-lg leading-relaxed mb-8">
               Passively cooled safety tank shower is equipped with our patented FastCool™ passive cooling technology to provide electricity-free and maintenance-free cooling. 
               It uses night cold temperature to dissipate the heat gained during daytime via heat pipe system and keeps the overall temperature below ANSI Z358.1 requirement of 380 C.
            The Cooling system for shower tank is designed to keep the water temperature below 380 C even during the hottest summer.
            Passive cooling is a very cost-effective solution for safety tank shower application where it eliminates the requirement of chiller and electricity. 
            The product is suitable to install in both hazardous and non-hazardous areas due to no electrical parts involved.
              </div>

              {/* Key Features */}
              <div className="space-y-3 mb-8">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-300">Zero power consumption with passive cooling technology</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-300">15-minute continuous flow capacity</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-300">Maintains water temperature between 60-100°F (16-38°C)</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-300">Corrosion-resistant stainless steel construction</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-300">Meets ANSI Z358.1 and EN 15154 safety standards</span>
                </div>
              </div>

              <button className="w-50 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg transition duration-300 text-base">
                Get a Quote
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Sections */}
        <div className="mt-16 space-y-4">
          
          {/* Features and Specifications */}
          <div className="border border-gray-800 rounded-base">
            <button
              onClick={() => toggleSection('features')}
              className="w-full px-6 py-4 bg-gray-900 hover:bg-gray-800 transition flex items-center justify-between rounded-base"
            >
              <span className="text-base font-semibold">Features and Specifications</span>
              {expandedSections.features ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <polyline points="18,15 12,9 6,15"></polyline>
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <polyline points="6,9 12,15 18,9"></polyline>
                </svg>
              )}
            </button>
            {expandedSections.features && (
              <div className="px-6 py-6 bg-gray-950">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold text-blue-400 mb-3">Technical Specifications</h4>
                    <ul className="space-y-2 text-gray-300">
                      <li><strong>Flow Rate:</strong> 20 GPM (76 L/min)</li>
                      <li><strong>Tank Capacity:</strong> 300 gallons (1,136 L)</li>
                      <li><strong>Operating Pressure:</strong> 30 PSI (2.1 bar)</li>
                      <li><strong>Inlet Size:</strong> 1.5 inch NPT</li>
                      <li><strong>Drain Size:</strong> 3 inch NPT</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-400 mb-3">Physical Dimensions</h4>
                    <ul className="space-y-2 text-gray-300">
                      <li><strong>Height:</strong> 96 inch (244 cm)</li>
                      <li><strong>Width:</strong> 48 inch (122 cm)</li>
                      <li><strong>Depth:</strong> 36 inch (91 cm)</li>
                      <li><strong>Weight:</strong> 2,400 lbs (1,089 kg) filled</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Documentation */}
          <div className="border border-gray-800 rounded-base">
            <button
              onClick={() => toggleSection('documentation')}
              className="w-full px-6 py-4 bg-gray-900 hover:bg-gray-800 transition flex items-center justify-between rounded-base"
            >
              <span className="text-lg font-semibold">Documentation</span>
              {expandedSections.documentation ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <polyline points="18,15 12,9 6,15"></polyline>
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <polyline points="6,9 12,15 18,9"></polyline>
                </svg>
              )}
            </button>
            {expandedSections.documentation && (
              <div className="px-6 py-6 bg-gray-950">
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-900 rounded">
                    <span>Installation Manual</span>
                    <button className="text-blue-400 hover:text-blue-300">Download PDF</button>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-900 rounded">
                    <span>Technical Datasheet</span>
                    <button className="text-blue-400 hover:text-blue-300">Download PDF</button>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-900 rounded">
                    <span>Maintenance Guide</span>
                    <button className="text-blue-400 hover:text-blue-300">Download PDF</button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Environmental and Compliance */}
          <div className="border border-gray-800 rounded-base">
            <button
              onClick={() => toggleSection('environmental')}
              className="w-full px-6 py-4 bg-gray-900 hover:bg-gray-800 transition flex items-center justify-between rounded-base"
            >
              <span className="text-lg font-semibold">Environmental and Compliance</span>
              {expandedSections.environmental ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <polyline points="18,15 12,9 6,15"></polyline>
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <polyline points="6,9 12,15 18,9"></polyline>
                </svg>
              )}
            </button>
            {expandedSections.environmental && (
              <div className="px-6 py-6 bg-gray-950">
                <div className="space-y-4 text-gray-300">
                  <p><strong>Operating Temperature Range:</strong> -40°F to 120°F (-40°C to 49°C)</p>
                  <p><strong>Certifications:</strong> ANSI Z358.1, EN 15154, CSA B45.1</p>
                  <p><strong>Materials:</strong> 316L Stainless Steel, FDA-approved components</p>
                  <p><strong>Environmental Rating:</strong> IP65 weather protection</p>
                </div>
              </div>
            )}
          </div>

          {/* Warranty Information */}
          <div className="border border-gray-800 rounded-base">
            <button
              onClick={() => toggleSection('warranty')}
              className="w-full px-6 py-4 bg-gray-900 hover:bg-gray-800 transition flex items-center justify-between rounded-base"
            >
              <span className="text-lg font-semibold">Warranty Information</span>
              {expandedSections.warranty ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <polyline points="18,15 12,9 6,15"></polyline>
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <polyline points="6,9 12,15 18,9"></polyline>
                </svg>
              )}
            </button>
            {expandedSections.warranty && (
              <div className="px-6 py-6 bg-gray-950">
                <div className="space-y-4 text-gray-300">
                  <p><strong>Standard Warranty:</strong> 5 years on structure, 2 years on cooling system</p>
                  <p><strong>Extended Warranty:</strong> Available up to 10 years</p>
                  <p><strong>Coverage:</strong> Manufacturing defects, material failures, workmanship issues</p>
                  <p><strong>Support:</strong> 24/7 technical support and field service available</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}