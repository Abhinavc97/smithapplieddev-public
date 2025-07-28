'use client';
import React from 'react';


const AbbProduct1 = () => {
    return (
        <div className="w-full bg-white">
            <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-5 md:py-5 lg:py-5">

                {/* Section Header */}
                <div className="max-w-5xl mb-4">
                    <div className="w-16 h-2 bg-red-500 mt-16 mb-6"></div>
                    <h2 className="text-4xl md:text-6xl font-bold text-gray-800 mb-14">
                        Motors and Generators
                    </h2>
                    <h3 className="text-4xl font-semibold text-gray-800 mb-14">
                        Transforming industry with energy-efficient motors and reliable power generators
                    </h3>

                    <div className="text-base font-light text-gray-800 mb-10">

                        <p className="mb-6 text-black">
                            Welcome to {`ABB's`} Motors and Generators, your ultimate destination for high-efficiency motors and dependable power generators. With an unwavering commitment to sustainability and efficiency, we offer a comprehensive range of solutions designed to energize the transformation of industries, enabling a more productive, sustainable future.
                        </p>

                        <ul className="list-none space-y-1">
                            <li>
                                <strong>• Comprehensive Range:</strong> Our wide range of electric motors and industrial generators meets the diverse needs of businesses across industries.
                            </li>
                            <li>
                                <strong>• Energy Efficiency:</strong> Our energy-efficient motors are designed to lower operational costs and reduce environmental impact.
                            </li>
                            <li>
                                <strong>• High Performance:</strong> Experience the reliability and performance of our ABB motors and ABB generators.
                            </li>
                            <li>
                                <strong>• Tailored Solutions:</strong> We offer motors and generators that cater to specific industrial needs, from synchronous to asynchronous motors, and more.
                            </li>
                            <li>
                                <strong>• Unmatched After-sales Service:</strong> Benefit from our excellent motor service and maintenance that ensures the longevity of your investment.
                            </li>
                        </ul>
                    </div>

                    <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full text-base font-normal transition-colors">
                    Contact our sales team to find the perfect solution for your needs
                    </button>

                </div>
            </div>
        </div>
    );
};

export default AbbProduct1;