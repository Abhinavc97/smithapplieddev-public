import React from 'react';
import Link from 'next/link'

const ContactSection = () => {
  return (
    <div className="bg-white relative">
      {/* Background with Pattern Image */}
      <div 
        className="w-max-7xl h-auto bg- bg-center bg-no-repeat relative"
        style={{
          backgroundImage: "url('/images/abb/mobile-contact-us-widget-bg.jpg')"
        }}
      >
        
        {/* Content Container */}
        <div className="relative z-10 flex items-center justify-center min-h-96 px-4 py-16">
          
          {/* White Content Box */}
          <div className="bg-white shadow-xl max-w-3xl w-full p-5 md:p-8">
            
            {/* Two Column Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 mt-6 gap-8 lg:gap-16">
              
              {/* Contact Us Column */}
              <div>
                <h2 className="text-2xl md:text-2xl font-bold text-gray-900 mb-6">
                  Contact us
                </h2>
                <p className="text-lg font-light text-gray-600 mb-4 leading-relaxed">
                  Submit your inquiry and we will contact you
                </p>
                <Link href="/contact">
                <button className="bg-brand-blue-400 hover:bg-brand-blue-500 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 shadow-md hover:shadow-lg">
                  Contact us
                </button>
                </Link>
              </div>

              {/* Find Channel Partner Column */}
              <div>
                <h2 className="text-2xl md:text-2xl font-bold text-gray-900 mb-6">
                  Find a channel partner
                </h2>
                <p className="text-lg font-light text-gray-600 mb-12 leading-relaxed">
                  Quickly find an Smith channel partner
                </p>
                <button className="bg-brand-blue-400 hover:bg-brand-blue-500 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 shadow-md hover:shadow-lg">
                  Find a channel partner
                </button>
              </div>
            </div>

            {/* Footer Link */}
            <div className="mt-12 pt-8 -mb-6">
              <p className="text-gray-600 text-sm">
                Or contact your{' '}
                <a 
                  href="/contact-center" 
                  className="text-gray-700 underline hover:text-gray-900 transition-colors"
                >
                  Smith Contact Center
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;