'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/digital-solutions', label: 'Digital Solutions' },
    { href: '/edutech', label: 'EdTech' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-blue-50/70 backdrop-blur-md border-b border-blue-100/30 rounded-b-3xl shadow-sm'
          : 'bg-background border-b border-border'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          {/* Increased height to h-24 and width to w-56 to scale up the square logo image */}
          <div className="relative h-24 w-56 -my-6">
            <Image
              src="/intefind logo without back ground.png"
              alt="intefind logo"
              fill
              sizes="(max-width: 768px) 180px, 224px"
              className="object-contain object-left scale-125 origin-left"
              priority
            />
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors ${
                isScrolled
                  ? 'text-blue-900 hover:text-accent'
                  : 'text-foreground hover:text-accent'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden transition-colors ${
            isScrolled ? 'text-blue-900' : 'text-foreground'
          }`}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          className={`md:hidden border-b transition-colors ${
            isScrolled
              ? 'bg-blue-50/70 border-blue-100/30'
              : 'bg-background border-border'
          }`}
        >
          <div className="px-6 py-4 space-y-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block transition-colors ${
                  isScrolled
                    ? 'text-blue-900 hover:text-accent'
                    : 'text-foreground hover:text-accent'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}