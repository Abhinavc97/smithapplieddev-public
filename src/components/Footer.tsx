'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  const footerSections = [
    {
      title: "Products & Services",
      links: [
        { name: "All Products", href: "/products" },
        { name: "Services", href: "/services" },
        { name: "Where to buy", href: "/locations" },
        { name: "Support", href: "/support" }
      ]
    },
    {
      title: "Solutions",
      links: [
        { name: "For Business", href: "/business" },
        { name: "For Enterprise", href: "/enterprise" },
        { name: "For Developers", href: "/developers" },
        { name: "Partnerships", href: "/partners" },
        { name: "Integrations", href: "/integrations" }
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "Documentation", href: "/docs" },
        { name: "Blog", href: "/blog" },
        { name: "Case Studies", href: "/case-studies" },
        { name: "White Papers", href: "/resources" },
        { name: "Events", href: "/events" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Careers", href: "/careers" },
        { name: "News", href: "/news" },
        { name: "Contact", href: "/contact" },
        { name: "Sustainability", href: "/sustainability" },
        { name: "Leadership", href: "/leadership" }
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Youtube, href: "https://youtube.com", label: "YouTube" }
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Settings", href: "/cookies" },
    { name: "Legal Notice", href: "/legal" }
  ];

  return (
    <footer className="bg-gray-600 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Company Logo/Branding */}
        <div className="mb-8">
          <div className="flex items-center space-x-2">
            <Link href="/">
              <Image
                src="/images/logo.png"
                alt="Smith Applied Solutions"
                width={120}
                height={50}
                className="object-contain brightness-0 invert"
              />
            </Link>
          </div>
          
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-lg font-semibold mb-4 tracking-wide">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors duration-200 text-sm tracking-wide"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Media Links */}
        <div className="flex justify-center lg:justify-end mb-8">
          <div className="flex space-x-4">
            {socialLinks.map((social) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <IconComponent size={20} />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-sm text-gray-400 tracking-wide">
              © {new Date().getFullYear()} Smith Applied Solutions. All rights reserved.
            </div>
            
            {/* Legal Links */}
            <div className="flex flex-wrap justify-center md:justify-end space-x-4 text-sm">
              {legalLinks.map((link, index) => (
                <div key={link.name} className="flex items-center">
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 tracking-wide"
                  >
                    {link.name}
                  </Link>
                  {index < legalLinks.length - 1 && (
                    <span className="text-gray-600 ml-4">|</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}