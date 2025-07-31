'use client';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import React, { useState } from 'react';


const cards = [
  {
    id: 1,
    image: "/images/abb/products/abb_picto_48x48_08_headset_0344.png",
    title: "Contact Us now",
    desc: "Complete our simple form and a member of the ABB team will get in touch",
    button: "Get in touch",
    link: "/contact"
  },
  {
    id: 2,
    image: "/images/abb/products/abb_picto_48x48_10_people_0446.png",
    title: "Channel partner",
    desc: "Looking where to buy? quickly find a ABB channel partner",
    button: "Find a channel partner",
    link: "/"
  },
  {
    id: 3,
    image: "/images/abb/products/abb_picto_48x48_03_low_voltage_motor_0086.png",
    title: "ABB Optimizer",
    desc: "An online tool that helps you to find the optimal electrical motor for any MEPS worldwide",
    button: "View the ABB Optimizer",
    link: "/"
  },
  {
    id: 4,
    image: "/images/abb/products/abb_picto_48x48_09_paper_stack_0421.png",
    title: "LV Titanium Variable Speed Motor",
    desc: "Click below to view the Product Note",
    button: "View product note",
    link: "/"
  }
];

const ProductPage = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoId = "YNrvyRLBS2Y"; // Replace with your YouTube video ID

  const handlePlayClick = () => {
    setIsVideoPlaying(true);
  };

  const router = useRouter();
  function handleCardClick(link: string): void {
    router.push(link);
  }

  return (
    <div className="w-full bg-white -mt-4">
      {/* YouTube Hero Banner */}
      <div className="w-full bg-white">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="relative w-full" style={{ paddingBottom: '56.25%' /* 16:9 aspect ratio */ }}>
            {!isVideoPlaying ? (
              // Thumbnail with play button overlay
              <div
                className="absolute top-0 left-0 w-full h-full rounded-lg cursor-pointer group overflow-hidden"
                onClick={handlePlayClick}
                style={{
                  backgroundImage: `url(/images/sa/hybrid_cooled_techology.jpg)`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                {/* Dark overlay on hover */}
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-brand-blue-400 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-80 group-hover:scale-110 transition-all duration-300 shadow-2xl">
                    <div className="w-0 h-0 border-l-[16px] border-l-white border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent ml-1"></div>
                  </div>
                </div>
              </div>
            ) : (
              // YouTube iframe
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-lg"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                title="Motors and Generators Overview"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-5 md:py-5 lg:py-5">
        {/* Section Header */}
        <div className="max-w-5xl mb-4">
          <div className="w-16 h-2 bg-brand-blue-400 mt-16 mb-6"></div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-800 mb-14">
            Passive Cooled Emergency Shower
          </h2>
          <h3 className="text-4xl font-semibold text-gray-800 mb-14">
            Instant setup, adaptive cooling, engineered for extreme conditions
          </h3>
          <div className="text-base font-light text-gray-800 mb-10">
            <p className="mb-6 text-black">
              {`Smith's`} breakthrough FastCool™ Safety Tank Showers combine patented passive cooling technology with rugged, high-durability construction in a simple plug-and-play system. Ideal for remote sites, hazardous zones, and extreme climates, they eliminate energy consumption, require no maintenance, and deliver compliant performance—anytime, anywhere.
            </p>

            <p className="mb-6 text-black">
              Industrial customers needed emergency safety systems that perform reliably in extreme heat, require no power, and are effortless to install.
              Smith worked closely with safety officers and plant engineers to develop the FastCool™ Safety Tank Shower—a passively cooled solution that
              sets a new standard for performance in oil & gas, mining, chemical manufacturing, and other high-risk sectors. Its compact footprint and
              plug-and-play design make it easy to install with no wiring, no commissioning, and zero maintenance.

              Our patented cooling technology maintains ANSI Z358.1 compliant water temperatures, even during peak summer without using electricity.
              Built from corrosion-resistant GRP and optional stainless steel, FastCool™ ensures uninterrupted safety readiness and maximum operational uptime.
              For customers with unique site needs, Smith offers custom fabrication to ensure a perfect fit for any environment.
            </p>
          </div>
          <button className="bg-brand-blue-400 hover:bg-brand-blue-500 text-white px-8 py-3 rounded-full text-base font-normal transition-colors">
            Learn how FastCool™ helps you stay compliant, resilient, and ready
          </button>

          <div className="w-16 h-2 bg-brand-blue-400 mt-16 mb-6"></div>
          <h2 className="text-4xl font-semibold text-gray-800 mb-14">
            How can we help?
          </h2>

          {/* Cards Grid - UPDATED WITH FIXES */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cards.map((item) => (
              <div
                key={item.id}
                className="bg-white overflow-hidden transform duration-300 group flex flex-col h-full"
              >
                {/* Card Image */}
                <div className="relative overflow-hidden mb-8">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-max-48 max-h-48 items-start transition-transform duration-300 group"
                  />
                </div>

                {/* Card Content - FLEXBOX LAYOUT FOR EQUAL HEIGHTS */}
                <div className="flex flex-col flex-grow">
                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 transition-colors duration-300 leading-tight mb-4">
                    {item.title}
                  </h3>

                  {/* Description - GROWS TO FILL SPACE */}
                  <h4 className="text-md font-light text-gray-900 transition-colors duration-300 mb-6 flex-grow">
                    {item.desc}
                  </h4>

                  {/* Button Container - PUSHED TO BOTTOM */}
                  <div className="mt-auto">
                    <button
                      onClick={() => handleCardClick(item.link)}
                      className="bg-brand-blue-400 hover:bg-brand-blue-500 text-white px-6 py-3 cursor-pointer rounded-full text-base font-normal transition-colors"
                    >
                      {item.button}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Image src="/images/sa/image.png"
            alt="line graphic left to right"
            width={600}
            height={400}
            className="max-w-5xl h-auto mx-auto"
          />

          <div className="grid grid-cols-2  gap-8 items-start mb-14">
            <div className="relative -ml-5">
              <Image
                src="/images/abb/products/abb_lv-titanium_v2_comp.jpg"
                className="w-full h-auto object-cover top-1/3 transform translate-y-1/2"
                width={400}
                height={300}
                alt="lv titanium"
              />
            </div>

            <div className="bg-white text-black -mr-10">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-14">
                Key Customer Benefits
              </h2>

              <ul className="list-none font-light gap-y-2 leading-relaxed ">
                <li>
                  <strong>• Straightforward installation:</strong> Plug-and-play design allows for fast setup with no electrical connection, making it ideal for both new and retrofit installations.
                </li>
                <li>
                  <strong>• Zero energy consumption:</strong> Patented FastCool™ technology cools water without electricity or moving parts, cutting operating costs and environmental impact.
                </li>
                <li>
                  <strong>• Maintenance-free operation:</strong> No pumps, no compressors, no worries — the system is built for long-term reliability with zero maintenance requirements.
                </li>
                <li>
                  <strong>• Compact and robust:</strong> GRP tank and corrosion-resistant cooling units are engineered for extreme environments with high durability and structural strength.
                </li>
                <li>
                  <strong>• Suitable for any site:</strong> Certified for both hazardous and non-hazardous areas due to its non-electrical operation and robust construction.
                </li>
                <li>
                  <strong>• Clean, modular design:</strong> A sleek, integrated system that requires no external chillers or bulky add-ons — it fits effortlessly into any safety infrastructure.
                </li>
              </ul>
            </div>

          </div>

          <Image src="/images/sa/image (1).png"
            alt="line graphic right to left"
            width={600}
            height={400}
            className="max-w-5xl h-auto mx-auto"
          />

          <div className="w-16 h-2 bg-brand-blue-400 mt-16 mb-6"></div>
          <h2 className="text-5xl font-semibold text-gray-800 mb-14">
            Performance range
          </h2>

          <div className="max-w-4xl">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">
              Smith general performance specification
            </h3>

            <div className="bg-white text-sm mb-28">
              <table className="w-full">
  <tbody>
    <tr className="border-b border-gray-200">
      <td className="py-2 pr-8 text-gray-600 font-normal">Maximum operating temperature</td>
      <td className="py-2 text-gray-600 font-normal">60°C</td>
    </tr>
    <tr className="border-b border-gray-200">
      <td className="py-2 pr-8 text-gray-600 font-normal">Material of construction</td>
      <td className="py-2 text-gray-600 font-normal">GRP / Stainless Steel (optional)</td>
    </tr>
    <tr className="border-b border-gray-200">
      <td className="py-2 pr-8 text-gray-600 font-normal">Shower flow rate</td>
      <td className="py-2 text-gray-600 font-normal">76 liters/min</td>
    </tr>
    <tr className="border-b border-gray-200">
      <td className="py-2 pr-8 text-gray-600 font-normal">Eye/face wash flow rate</td>
      <td className="py-2 text-gray-600 font-normal">12 liters/min</td>
    </tr>
    <tr className="border-b border-gray-200">
      <td className="py-2 pr-8 text-gray-600 font-normal">Tank volume</td>
      <td className="py-2 text-gray-600 font-normal">1200 or 1500 liters</td>
    </tr>
    <tr className="border-b border-gray-200">
      <td className="py-2 pr-8 text-gray-600 font-normal">Dimensions (H {`×`} W {`×`} D)</td>
      <td className="py-2 text-gray-600 font-normal">4100 mm {`×`} 1320 mm {`×`} 1320 mm</td>
    </tr>
    <tr className="border-b border-gray-200">
      <td className="py-2 pr-8 text-gray-600 font-normal">Empty weight</td>
      <td className="py-2 text-gray-600 font-normal">360 kg (including passive cooler)</td>
    </tr>
    <tr className="border-b border-gray-200">
      <td className="py-2 pr-8 text-gray-600 font-normal">Water temperature compliance</td>
      <td className="py-2 text-gray-600 font-normal">Within ANSI Z358.1 limits</td>
    </tr>
  </tbody>
</table>
            </div>
          </div>


        </div>
      </div>
    </div>
  );
};

export default ProductPage;