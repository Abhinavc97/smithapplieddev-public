'use client';
import Link from 'next/link';
import React from 'react';


const AbbProduct1 = () => {
    return (
        <div className="w-full bg-white">
            <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-5 md:py-5 lg:py-5">

                {/* Section Header */}
                <div className="max-w-5xl mb-4">
                    <div className="w-16 h-2 bg-brand-blue-400 mt-16 mb-6"></div>
                    <h2 className="text-4xl md:text-6xl font-bold text-gray-800 mb-14">
                        Emergency Tank Showers
                    </h2>
                    <h3 className="text-4xl font-semibold text-gray-800 mb-14">
                        Transforming safety with precision-engineered tanks and passive cooling innovation
                    </h3>

                    <div className="text-base font-light text-gray-800 mb-10">

                        <p className="mb-6 text-black">
                            Welcome to Smith Applied Solutions, your trusted source for next-generation emergency tank showers engineered for performance and resilience. Our passive and hybrid-cooled systems are built to operate flawlessly in extreme conditions—without relying on external power—making safety more reliable, sustainable, and future-ready.
                        </p>

                        <ul className="list-none space-y-1">
                            <li>
                                <strong>• Full Climate Resilience:</strong> Designed for high-heat and off-grid environments, our systems ensure thermal readiness no matter the weather.
                            </li>
                            <li>
                                <strong>• Passive & Hybrid Cooling:</strong> Choose from zero-power passive systems or hybrid solutions that combine chiller and passive cooling for maximum control.
                            </li>
                            <li>
                                <strong>• Maintenance-Free Operation:</strong> Engineered with simplicity and durability in mind, our systems require little to no ongoing upkeep.
                            </li>
                            <li>
                                <strong>• Compliance Without Compromise:</strong> Fully ANSI and OSHA compliant, delivering safe water temperatures even in the harshest environments.
                            </li>
                            <li>
                                <strong>• Scalable Safety Solutions:</strong> Whether {`it's`} a remote facility or a large industrial site, our modular systems adapt to your safety needs with ease.
                            </li>
                        </ul>
                    </div>

                    <Link href="/contact">
                    <button className="bg-brand-blue-400 hover:bg-brand-blue-500 text-white px-8 py-3 rounded-full text-base font-normal transition-colors">
                        Contact our sales team to find the perfect solution for your needs
                    </button>
                    </Link>

                </div>
            </div>
        </div>
    );
};

export default AbbProduct1;