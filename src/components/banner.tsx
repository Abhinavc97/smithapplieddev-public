'use client';

import { Nothing_You_Could_Do } from "next/font/google";


const nycd = Nothing_You_Could_Do({ subsets: ['latin'], weight: ['400'] });

export default function ZeroBeliefOrbit() {
  return (
    <section className="pt-16 pb-4 bg-white text-center relative overflow-hidden">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
        We Believe in Zero
      </h2>

      {/* Flex container with negative margin to pull content up */}
      <div className="flex flex-col md:flex-row items-center justify-center md:justify-start max-w-7xl mx-auto px-4 -mt-8">
        
        {/* Orbiting ZERO on Left */}
        <div className="relative w-[600px] h-[400px] overflow-visible">
          {/* Center ZERO - adjusted position */}
         <div className={`absolute top-[200px] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-4xl text-blue-700 ${nycd.className}`}>
            ZERO
        </div>

          {/* Orbit Layer - scaled and repositioned */}
          <svg viewBox="0 0 600 600" className="w-full h-[600px] absolute top-[-100px] left-0">
            <defs>
              <path
                id="orbit"
                d="M200,300 A100,100 0 1,1 400,300 A100,100 0 1,1 200,300"
                fill="none"
              />
            </defs>

            <g className="animate-spin-slow origin-[300px_300px]">
              <g transform="rotate(0 300 300)">
                <text fill="#f97316" fontSize="20" fontWeight="bold">
                  <textPath href="#orbit" startOffset="50%" textAnchor="middle">
                    Operation Cost
                  </textPath>
                </text>
              </g>
              <g transform="rotate(120 300 300)">
                <text fill="#f97316" fontSize="20" fontWeight="bold">
                  <textPath href="#orbit" startOffset="50%" textAnchor="middle">
                    Power
                  </textPath>
                </text>
              </g>
              <g transform="rotate(240 300 300)">
                <text fill="#f97316" fontSize="20" fontWeight="bold">
                  <textPath href="#orbit" startOffset="50%" textAnchor="middle">
                    Maintenance
                  </textPath>
                </text>
              </g>
            </g>
          </svg>
        </div>

        <div className="max-w-md text-left -mt-4 md:mt-0">
          <p className="text-gray-600 text-2xl">
            Our passive cooling tech enables emergency systems with 
            ZERO power,
            ZERO maintenance, 
            ZERO operational costs.
            A breakthrough in safety design.
          </p>
        </div>
      </div>
    </section>
  );
}