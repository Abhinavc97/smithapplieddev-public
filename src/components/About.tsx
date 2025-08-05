'use client';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import React, { useState } from 'react';

const About = () => {
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);
    const videoId = "YNrvyRLBS2Y"; // Replace with your YouTube video ID

    // Business Areas Data Array
    const businessAreas = [
        {
            id: 1,
            title: "Electrification",
            backgroundImage: "/images/abb/AdobeStock_492486644_9x16.jpg",
            link: "/"
        },
        {
            id: 2,
            title: "Motion",
            backgroundImage: "/images/abb/V-Bahn3SBahnWinter_9x16.jpg",
            link: "/"
        },
        {
            id: 3,
            title: "Process Automation",
            backgroundImage: "/images/abb/officedesktop_9x16.jpg",
            link: "/"
        },
        {
            id: 4,
            title: "Robotics & Discrete Automation",
            backgroundImage: "/images/abb/IndustryRobot_9x16.jpg",
            link: "/"
        }
    ];

    // Two-Column Sections Data Array
    const twoColumnSections = [
        {
            id: 1,
            title: "Innovation & Technology",
            description: "At Smith Applied, we leverage cutting-edge technology and innovative engineering to develop solutions that not only meet today's challenges but anticipate tomorrow's needs. Our research and development team continuously explores new materials, processes, and technologies to stay at the forefront of industrial innovation.",
            image: "/images/sa/Web Home_Navigation.png",
            imageAlt: "Innovation and Technology",
            ctaText: "Learn about our technology",
            ctaLink: "/technology",
            layout: "text-left" // text on left, image on right
        },
        {
            id: 2,
            title: "Global Reach & Local Expertise",
    
            description: "While our technology reaches global markets, our approach remains personal and localized. We understand that each region has unique challenges, regulations, and requirements. Our team of experts works closely with local partners and customers to ensure our solutions are perfectly tailored to their specific needs.",
           
            image: "/images/sa/cabinet.png",
            imageAlt: "Global Reach",
            ctaText: "Find local support",
            ctaLink: "/contact",
            layout: "image-left" // image on left, text on right
        },
        {
            id: 3,
            title: "Sustainability Commitment",
            
            description: "Environmental responsibility is at the core of everything we do. From our zero-energy cooling solutions to our sustainable manufacturing processes, we're committed to reducing industrial environmental impact. Our FastCool™ technology represents just the beginning of our journey toward completely carbon-neutral industrial solutions.",
           
            image: "/images/sa/hybrid_cooled_techology.jpg",
            imageAlt: "Sustainability",
            ctaText: "Our sustainability story",
            ctaLink: "/sustainability",
            layout: "text-left"
        },
        {
            id: 4,
            title: "Quality & Reliability",
           
            description: "Our products are built to perform reliably in the most demanding environments. Through rigorous testing, quality control, and continuous improvement, we ensure that every solution we deliver meets the highest standards of performance and durability. When safety and reliability are critical, you can count on Smith Applied.",
            
            image: "/images/sa/portableshower1.png",
            imageAlt: "Quality and Reliability",
            ctaText: "Quality standards",
            ctaLink: "/quality",
            layout: "image-left"
        }
    ];

    // Social Media Data Array
    const socialMediaLinks = [
        {
            id: 1,
            name: "LinkedIn",
            url: "https://www.linkedin.com/company/smith-applied",
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
            )
        },
        {
            id: 2,
            name: "Instagram",
            url: "https://www.instagram.com/smithapplied",
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
            )
        },
        {
            id: 3,
            name: "X (Twitter)",
            url: "https://twitter.com/smithapplied",
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
            )
        },
        {
            id: 4,
            name: "YouTube",
            url: "https://www.youtube.com/@smithapplied",
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
            )
        }
    ];

    const router = useRouter();
    function handleCardClick(link: string): void {
        router.push(link);
    }

    const handleSocialClick = (url: string): void => {
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="w-full bg-white">
            <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-5 md:py-5 lg:py-5">

                {/* Section Header */}
                <div className="max-w-5xl mb-4">
                    <div className="w-16 h-2 bg-brand-blue-400 mt-16 mb-6"></div>
                    <h2 className="text-6xl font-bold text-gray-800 mb-14">
                        About Smith Applied
                    </h2>
                    <p className="text-2xl font-light text-gray-800 mb-14">
                        Smith Applied is a community of creative and passionate engineers who thrive on innovation.
                        Our mission is to deliver green, sustainable, and efficient solutions to various industries.
                        Recognizing the {`industry's`} commitment to sustainability, we envision providing cooling
                        solutions that leave a minimal or zero CO2 footprint. At the heart of our approach lies the
                        pathbreaking FastCool passive cooling technology, which achieves cooling without relying on
                        electricity.Together, we forge a path toward a greener and more sustainable future.
                    </p>
                    <div className="w-full max-w-4xl mx-auto">
                        <iframe
                            width="100%"
                            height="500"
                            src={`https://www.youtube.com/embed/UFKUAU99AoE`}
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>

                    <div className="flex flex-col lg:flex-row items-center gap-20 mt-32">

                        {/* Profile Image - Left Side */}
                        <div className="flex-shrink-0">
                            <div className="w-60 h-60 rounded-full overflow-hidden shadow-lg ml-10">
                                <Image
                                    src="/images/sa/dev_smith.jpeg" // Replace with your image path
                                    alt="Dave Smith, President"
                                    width={420}
                                    height={420}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        {/* Quote Content - Right Side */}
                        <div className="flex-1 text-center lg:text-left">
                            <blockquote className="text-2xl font-bold text-gray-700 leading-relaxed mb-8 ml-20 -mr-20">
                                "Our team actively seeks ways to reduce our carbon footprint and minimize environmental impact in the design and development of our solutions."
                            </blockquote>

                            <cite className="text-2xl text-gray-600 font-light not-italic ml-20 -mr-20">
                                - Dave Smith, President
                            </cite>
                        </div>
                    </div>

                    <div className="w-12 h-2 bg-brand-blue-400 mt-32 mb-5"></div>
                    <h2 className="text-5xl font-bold text-gray-800  mb-10">
                        Our purpose
                    </h2>
                    <p className="text-2xl font-light text-gray-800 mb-14">
                        As a USA-based start-up, we at Smith Applied understand the unique challenges posed by climate change.
                        Our journey began with the simple yet profound idea of providing an eco-friendly solution to cool the safety
                        tank showers without electricity, especially in challenging environments like the Middle East's hot climate.
                        We draw inspiration from nature and apply ingenious engineering to deliver this greener alternatives.
                    </p>

                    <div className="w-12 h-2 bg-brand-blue-400 mt-32 mb-5"></div>
                    <h2 className="text-4xl font-bold text-gray-800  mb-10">
                        Our business areas
                    </h2>
                    
                    {/* Business Areas Grid - Using Data Array */}
                    <div className="grid grid-cols-4 gap-4 mb-16">
                        {businessAreas.map((area) => (
                            <div
                                key={area.id}
                                className="relative h-96 overflow-hidden cursor-pointer group shadow-lg"
                                onClick={() => handleCardClick(area.link)}
                            >
                                {/* Background Image */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-500"
                                    style={{
                                        backgroundImage: `url(${area.backgroundImage})`
                                    }}
                                />

                                {/* Dark Overlay */}
                                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-60 transition-all duration-300" />

                                {/* Content */}
                                <div className="absolute inset-0 flex flex-col justify-end p-3 text-white">
                                    <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
                                        
                                        {/* Title */}
                                        <h3 className="text-2xl font-semibold mb-2 align-bottom leading-tight">
                                            {area.title}
                                        </h3>

                                        {/* Discover More Link */}
                                        <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-200">
                                            <span className="inline-flex items-center text-sm font-medium text-white hover:text-blue-200 transition-colors">
                                                Discover more
                                                <svg 
                                                    className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" 
                                                    fill="none" 
                                                    stroke="currentColor" 
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                </svg>
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Optional: Subtle border on hover */}
                                <div className="absolute inset-0 border-2 border-transparent group-hover:border-white group-hover:border-opacity-20 transition-all duration-300 rounded-lg" />
                            </div>
                        ))}
                    </div>

                    {/* Two-Column Text and Image Sections */}
                    <div className="space-y-44 mt-32">
                        {twoColumnSections.map((section) => (
                            <div key={section.id} className="w-full mb-32">
                                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                                    section.layout === 'image-left' ? 'lg:grid-flow-col-dense' : ''
                                }`}>
                                    
                                    {/* Text Content */}
                                    <div className={`${section.layout === 'image-left' ? 'lg:col-start-2' : ''}`}>
                                        <div className="w-8 h-2 bg-brand-blue-400 mb-3"></div>
                                        
                                        <h3 className="text-3xl font-bold text-gray-800 mb-4">
                                            {section.title}
                                        </h3>
                                        
                                        
                                        <p className="text-md text-gray-600 font-light leading-relaxed mb-8">
                                            {section.description}
                                        </p>


                                        {/* CTA Button */}
                                        <button 
                                            onClick={() => handleCardClick(section.ctaLink)}
                                            className="bg-white hover:bg-gray-400 border-2 border-gray-300 text-gray-800 px-8 py-3 rounded-full text-base font-medium transition-colors duration-300"
                                        >
                                            {section.ctaText}
                                        </button>
                                    </div>

                                    {/* Image */}
                                    <div className={`${section.layout === 'image-left' ? 'lg:col-start-1' : ''}`}>
                                        <div className="relative overflow-hidden shadow-xl">
                                            <Image
                                                src={section.image}
                                                alt={section.imageAlt}
                                                width={600}
                                                height={400}
                                                className="w-full h-full object-cover transition-transform duration-500"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Follow Us Social Media Section */}
                    <div className="w-full text-center mt-32 mb-8">
                       
                        <div className="w-16 h-2 bg-brand-blue-400 mx-auto mb-4"></div>
                        
                        {/* Follow Us Title */}
                        <h2 className="text-5xl font-bold text-gray-800 mb-12">
                            Follow us
                        </h2>
                        
                        {/* Social Media Icons */}
                        <div className="flex justify-center items-center gap-6 md:gap-8">
                            {socialMediaLinks.map((social) => (
                                <button
                                    key={social.id}
                                    onClick={() => handleSocialClick(social.url)}
                                    className="w-16 h-16 md:w-20 md:h-20 bg-black rounded-full flex items-center justify-center text-white hover:bg-gray-800 transition-all duration-300 hover:scale-110 shadow-lg"
                                    aria-label={`Follow us on ${social.name}`}
                                >
                                    {social.icon}
                                </button>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default About;