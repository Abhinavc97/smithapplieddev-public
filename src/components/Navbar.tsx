'use client';
import Image from "next/image";
import Link from 'next/link';
import { useEffect, useState } from "react";

export default function Navbar() {
  const [hovering, setHovering] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollDirection, setScrollDirection] = useState('up');
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Set scrolled state
      setScrolled(currentScrollY > 20);
      
      // Determine scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setScrollDirection('down');
      } else if (currentScrollY < lastScrollY) {
        setScrollDirection('up');
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { label: "Products", id: "products" },
    { label: "Industries", id: "industries" },
    { label: "Service", id: "technology" },
    { label: "Sustainability", id: "sustainability" },
    { label: "About us", id: "about" }
  ];

  const customFontStyle = {
    fontFamily: '"ABB Voith", "Helvetica Neue", Helvetica, Arial, sans-serif'
  };

  return (
    <nav
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      className="fixed top-0 left-0 w-full z-50"
      style={customFontStyle}
    >
      {/* Hidden top section - appears when scrolling up */}
      <div
        className={`w-full bg-gray-200 transition-all duration-300 overflow-hidden ${
          scrollDirection === 'up' && scrolled 
            ? 'h-10' 
            : 'h-0'
        }`}
      >
        <div className="max-w-7xl mx-auto px-2 py-2 flex items-center justify-end">
          
          {/* Top navigation links - Small Text: 14px, font-weight: 400 */}
          <div className="flex justify-end space-x-4 -mr-20 ">
            <Link href="/news-media" className="text-sm font-medium text-gray-700 hover:text-blue-900 transition-colors">
              News & Media
            </Link>
            <Link href="/careers" className="text-sm font-medium text-gray-700 hover:text-blue-900 transition-colors">
              Careers
            </Link>
            <Link href="/investors" className="text-sm font-medium text-gray-700 hover:text-blue-900 transition-colors">
              Investors
            </Link>
            <Link href="/contact-us" className="text-sm font-medium text-gray-700 hover:text-blue-900 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="w-full bg-white shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-6">
          
          {/* Logo */}
          <div className="flex-shrink-0 absolute left-0 pl-6">
            <Link href="/">
              <Image
                src="/images/abb/abb-logo.svg"
                alt="Smith Applied Solutions"
                width={80}
                height={25}
                className="object-contain"
              />
            </Link>
          </div>

          {/* Navigation - 16px, font-weight: 500 */}
          <ul className="hidden md:flex flex-1 justify-center items-center space-x-6 text-medium font-medium text-black">
            {navItems.map(({ label, id }) => (
              <li key={id}>
                <a
                  href={`/${id}`}
                  className="relative group px-4 py-2 hover:text-blue-900 transition-colors duration-200 text-center"
                >
                  <span>{label}</span>
                  <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-900 transition-all group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>

          {/* Right side icons */}
          <div className="flex items-center space-x-4 absolute right-0 pr-6">
            {/* Search Icon */}
            <Link href="/search" className="p-2 hover:bg-gray-100 rounded-full transition-colors group">
              <svg 
                className="w-7 h-7 text-gray-600 group-hover:text-blue-900 transition-colors" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
                />
              </svg>
            </Link>

            {/* Globe/Network Icon */}
            <Link href="/global" className="p-2 hover:bg-gray-100 rounded-full transition-colors group">
              <svg 
                className="w-7 h-7 text-gray-600 group-hover:text-blue-900 transition-colors" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" 
                />
              </svg>
            </Link>

            {/* User/Profile Icon */}
            <Link href="/profile" className="p-2 hover:bg-gray-100 rounded-full transition-colors group">
              <svg 
                className="w-7 h-7 text-gray-600 group-hover:text-blue-900 transition-colors" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}