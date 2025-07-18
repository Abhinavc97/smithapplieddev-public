'use client';
import Image from "next/image";
import Link from 'next/link';
import { useEffect, useState } from "react";

export default function Navbar() {
  const [hovering, setHovering] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isVisible = hovering || scrolled;

  const navItems = [
    { label: "Products", id: "products" },
    { label: "Technology", id: "technology" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <nav
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isVisible ? "bg-black  shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
        
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link href="/">
          <Image
            src="/images/logo.png"
            alt="Smith Applied Solutions"
            width={120}
            height={50}
            className="object-contain"
          />
          </Link>

        </div>

        {/* Full-width Nav */}
        <ul className="hidden md:flex flex-1 justify-around text-lg  text-white tracking-wide">
          {navItems.map(({ label, id }) => (
            <li key={id}>
              <a
                href={`/${id}`}
                className="relative group px-2 py-1 hover:text-blue-900"
              >
                <span>{label}</span>
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-900 transition-all group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}