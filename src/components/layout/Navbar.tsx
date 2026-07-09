'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { href: '/collections', label: 'Collections' },
  { href: '/products?category=ready-to-wear', label: 'Ready To Wear' },
  { href: '/products?category=designer-wear', label: 'Designer Collection' },
  { href: '/bridal', label: 'Bridal Studio' },
  { href: '/products?category=mother-daughter', label: 'Mother & Daughter' },
  { href: '/customize', label: 'Customize Outfit', highlight: true },
];

const SECONDARY_LINKS = [
  { href: '/about', label: 'Our Story' },
  { href: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-luxury-ivory/90 backdrop-blur-md border-b border-luxury-grey-light/50 py-4 shadow-sm'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden text-luxury-charcoal focus:outline-none p-1"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <Link href="/" className="flex flex-col items-center">
            <span className="font-serif text-2xl md:text-3xl tracking-widest text-luxury-charcoal uppercase leading-none font-light">
              Bee Design
            </span>
            <span className="font-sans text-[8px] md:text-[9px] tracking-[0.25em] text-luxury-gold uppercase mt-1 font-semibold">
              Women&apos;s Fashion Studio
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-sans text-xs tracking-widest uppercase transition-colors duration-300 ${
                  link.highlight
                    ? 'text-luxury-gold font-semibold hover:text-luxury-gold-dark flex items-center gap-1.5 border border-luxury-gold/30 px-3 py-1.5'
                    : pathname === link.href
                    ? 'text-luxury-gold font-semibold'
                    : 'text-luxury-charcoal hover:text-luxury-gold'
                }`}
              >
                {link.highlight && <Sparkles className="w-3.5 h-3.5" />}
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Action Menu */}
          <div className="hidden md:flex items-center space-x-6 border-l border-luxury-grey-light pl-6">
            {SECONDARY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-sans text-[11px] tracking-wider uppercase text-luxury-grey hover:text-luxury-charcoal transition-colors duration-300 ${
                  pathname === link.href ? 'text-luxury-charcoal font-medium' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Spacer/Placeholder for Mobile Right alignment */}
          <div className="md:hidden w-6" />
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-luxury-charcoal/30 backdrop-blur-sm"
            />

            {/* Content Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-0 bottom-0 left-0 w-[80vw] max-w-sm bg-luxury-ivory border-r border-luxury-grey-light p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-12">
                  <span className="font-serif text-xl tracking-widest text-luxury-charcoal uppercase leading-none font-light">
                    Bee Design
                  </span>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-luxury-charcoal focus:outline-none"
                    aria-label="Close menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <nav className="flex flex-col space-y-6">
                  {NAV_LINKS.map((link, idx) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`font-sans text-sm tracking-widest uppercase transition-colors flex items-center justify-between group ${
                        link.highlight
                          ? 'text-luxury-gold font-semibold border-b border-luxury-gold/30 pb-2'
                          : 'text-luxury-charcoal hover:text-luxury-gold'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {link.highlight && <Sparkles className="w-4 h-4 text-luxury-gold" />}
                        {link.label}
                      </span>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-luxury-gold" />
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="border-t border-luxury-grey-light pt-8">
                <nav className="flex flex-col space-y-4 mb-6">
                  {SECONDARY_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="font-sans text-xs tracking-wider uppercase text-luxury-grey hover:text-luxury-charcoal transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <p className="font-sans text-[10px] text-luxury-grey/60 tracking-wider">
                  © {new Date().getFullYear()} Bee Design Studio.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
