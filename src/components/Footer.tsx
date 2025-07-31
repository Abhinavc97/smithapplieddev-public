'use client';
import Link from 'next/link';

import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  const footerSections = [
    {
      title: "Products & Systems",
      links: [
        { name: "Offerings A-Z", href: "/products" },
        { name: "Services", href: "/services" },
        { name: "Where to buy", href: "/locations" }
      ]
    },
    {
      title: "Industry Solutions",
      links: [
        { name: "Channel partners", href: "/business" },
        { name: "Buildings & infrastructure", href: "/enterprise" },
        { name: "Industrial automation", href: "/developers" },
        { name: "Marine & ports", href: "/partners" },
        { name: "Oil & gas", href: "/integrations" },
        { name: "Power generation", href: "/integrations" }
      ]
    },
    {
      title: "Investors",
      links: [
        { name: "Investor & shareholder resources", href: "/docs" },
        { name: "Quarterly results & annual reports", href: "/blog" },
        { name: "Corporate governance", href: "/case-studies" },
        { name: "Calendar, events and publications", href: "/resources" }
        
      ]
    },
    {
      title: "Company",
      links: [
        { name: "Customer events", href: "/about" },
        { name: "News & media", href: "/careers" },
        { name: "Who we are", href: "/news" },
        { name: "Innovation", href: "/contact" },
        { name: "Careers", href: "/events" },
        { name: "Sustainability", href: "/sustainability" },
        { name: "Our values", href: "/leadership" },
        { name: "Supplying", href: "/leadership" }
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
    <footer className="bg-white text-white">
     <div className="bg-white max-w-2xl w-full p-8 md:p-12 mb-10">
      <img src="/images/sa/logo_full.png" //"/images/abb/abb-logo-payoff.svg"
      className="absolute left-20 w-28 h-auto "
      alt=""/>
      </div>
      {/* Main Footer Content */}
      <div className="w-11/12 bg-gray-700 mx-auto py-12">

        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 max-w-5xl mx-auto">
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
        <div className="flex justify-center lg:justify-end mr-52">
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
      <div className= "bg-white">
        <div className="w-11/12 mx-auto px-6 py-4 bg-gray-700 border-t-2 border-white">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            {/*<div className="text-sm text-gray-400 tracking-wide">
              © {new Date().getFullYear()} Smith Applied Solutions. All rights reserved.
            </div>*/}
            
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