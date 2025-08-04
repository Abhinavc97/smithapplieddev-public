'use client';
import Image from "next/image";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from "react";

export default function Navbar() {
  
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [scrollDirection, setScrollDirection] = useState('up');
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isProductsOpen, setIsProductsOpen] = useState(false);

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

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (isProductsOpen && 
          !target?.closest('.products-dropdown-container') && 
          !target?.closest('.products-dropdown-menu')) {
        setIsProductsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isProductsOpen]);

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

  const productCategories = [
    {
      title: "Safety Showers",
      link: "showers"
    },
    {
      title: "Cooled Cabinets and Shelters", 
      link: "cabinets"
    }
  ];

  const handleProductsClick = () => {
    setIsProductsOpen(!isProductsOpen);
  };

  const handleLinkClick = (url: string) => {
    setIsProductsOpen(false); // Close dropdown when a link is clicked
    router.push(url);
  };

  return (
    <nav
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
            <Link href="/news-media" className="text-sm font-medium text-gray-700 hover:text-brand-blue-900 transition-colors">
              News & Media
            </Link>
            <Link href="/careers" className="text-sm font-medium text-gray-700 hover:text-brand-blue-900 transition-colors">
              Careers
            </Link>
            <Link href="/investors" className="text-sm font-medium text-gray-700 hover:text-brand-blue-900 transition-colors">
              Investors
            </Link>
            <Link href="/contact" className="text-sm font-medium text-gray-700 hover:text-brand-blue-900 transition-colors">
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
                src="/images/sa/logo.png"  //"/images/abb/abb-logo.svg"
                alt="Smith Applied Solutions"
                width={80}
                height={25}
                className="object-contain w-28 h-auto"
              />
            </Link>
          </div>

          {/* Navigation - 16px, font-weight: 500 */}
          <ul className="hidden md:flex flex-1 justify-center items-center space-x-6 text-medium font-medium text-black">
            {navItems.map(({ label, id }) => (
              <li key={id} className="products-dropdown-container">
                {id === 'products' ? (
                  <button
                    onClick={handleProductsClick}
                    className="relative group px-4 py-2 hover:text-brand-blue transition-colors duration-200 text-center flex items-center"
                  >
                    <span>{label}</span>
                    <svg 
                      className={`ml-1 w-4 h-4 transition-transform duration-200 ${isProductsOpen ? 'rotate-180' : ''}`}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-brand-blue transition-all group-hover:w-full"></span>
                  </button>
                ) : (
                  <a
                    href={`/${id}`}
                    className="relative group px-4 py-2 hover:text-brand-blue transition-colors duration-200 text-center"
                  >
                    <span>{label}</span>
                    <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-brand-blue transition-all group-hover:w-full"></span>
                  </a>
                )}
              </li>
            ))}
          </ul>

          {/* Right side icons */}
          <div className="flex items-center space-x-4 absolute right-0 pr-6">
            {/* Search Icon */}
            <Link href="/search" className="p-2 hover:bg-gray-100 rounded-full transition-colors group">
              <svg 
                className="w-7 h-7 text-gray-600 group-hover:text-brand-blue-900 transition-colors" 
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
                className="w-7 h-7 text-gray-600 group-hover:text-brand-blue-900 transition-colors" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" 
                />
              </svg>
            </Link>

            {/* User/Profile Icon */}
            <Link href="/profile" className="p-2 hover:bg-gray-100 rounded-full transition-colors group">
              <svg 
                className="w-7 h-7 text-gray-600 group-hover:text-brand-blue-900 transition-colors" 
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

      {/* Products Dropdown */}
      {isProductsOpen && (
        <div className="products-dropdown-menu absolute top-full left-1/2 transform -translate-x-1/2 w-3/4 bg-white shadow-xl border-t border-gray-200 z-40 mt-5">
          <div className="max-w-7xl mx-auto">
            <div className="flex">
              {/* Left side - Products overview */}
              <div className="w-1/4 p-8 bg-gray-100 border-r border-gray-200">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 flex items-center">
                    Products 
                    <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </h3>
                </div>
                
                {/* Product image placeholder */}
                <div className="mb-6">
                  <div className="w-auto h-32 bg-white rounded-lg flex items-center justify-center">
                    <img
                    src="/images/sa/portableshower.png"
                    alt="icon"
                    className="w-max-48 max-h-48 items-start transition-transform duration-300 group"
                  />
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-6">
                  Check out our wide-ranging portfolio of safety cooling products and systems for industrial and commercial customers.
                </p>

                <button 
                  onClick={() => handleLinkClick('/products')}
                  className="bg-brand-blue-400 text-white px-6 py-2 rounded-full font-medium hover:bg-brand-blue-500 transition-colors"
                >
                  Learn more
                </button>
              </div>

              {/* Right side - Product categories */}
              <div className="flex-1 p-8">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {productCategories.map((category, index) => (
                      <button 
                        key={index}
                        onClick={() => handleLinkClick(`/${category.link}`)}
                        className="block p-4 rounded-lg border border-gray-200 hover:border-brand-blue hover:bg-blue-50 transition-all duration-200 group text-left w-full"
                      >
                        <h5 className="font-medium text-gray-900 group-hover:text-brand-blue transition-colors">
                          {category.title}
                        </h5>
                        <svg className="w-4 h-4 mt-2 text-gray-400 group-hover:text-brand-blue transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Close button */}
              <button 
                onClick={() => setIsProductsOpen(false)}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}