'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Check, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="bg-luxury-charcoal text-luxury-ivory pt-20 pb-12 border-t border-luxury-charcoal-light">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
          
          {/* Brand Bio */}
          <div className="md:col-span-4 flex flex-col space-y-6">
            <Link href="/" className="flex flex-col">
              <span className="font-serif text-2xl tracking-widest text-luxury-ivory uppercase leading-none font-light">
                Bee Design
              </span>
              <span className="font-sans text-[8px] tracking-[0.25em] text-luxury-gold uppercase mt-1 font-semibold">
                Women&apos;s Fashion Studio
              </span>
            </Link>
            <p className="font-sans text-xs text-luxury-grey leading-relaxed max-w-sm">
              We are a dedicated Women&apos;s Fashion Studio. Our mission is to help women discover, customize, and create outfits that reflect their unique personality. We compete on craftsmanship, trust, and relationship.
            </p>
          </div>

          {/* Collections & Experience */}
          <div className="md:col-span-3 flex flex-col space-y-4">
            <h5 className="font-serif text-sm tracking-widest uppercase text-luxury-gold">The Studio</h5>
            <ul className="space-y-2 font-sans text-xs text-luxury-grey">
              <li>
                <Link href="/collections" className="hover:text-luxury-ivory transition-colors">All Collections</Link>
              </li>
              <li>
                <Link href="/products?category=ready-to-wear" className="hover:text-luxury-ivory transition-colors">Ready To Wear</Link>
              </li>
              <li>
                <Link href="/bridal" className="hover:text-luxury-ivory transition-colors">Bridal Studio</Link>
              </li>
              <li>
                <Link href="/customize" className="hover:text-luxury-ivory transition-colors">Custom Design Studio</Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="md:col-span-2 flex flex-col space-y-4">
            <h5 className="font-serif text-sm tracking-widest uppercase text-luxury-gold">Care & Trust</h5>
            <ul className="space-y-2 font-sans text-xs text-luxury-grey">
              <li>
                <Link href="/faq" className="hover:text-luxury-ivory transition-colors">Consultations & FAQ</Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-luxury-ivory transition-colors">Shipping Guidelines</Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-luxury-ivory transition-colors">Returns & Alterations</Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-luxury-ivory transition-colors">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter subscription */}
          <div className="md:col-span-3 flex flex-col space-y-4">
            <h5 className="font-serif text-sm tracking-widest uppercase text-luxury-gold font-medium">The Studio Letter</h5>
            <p className="font-sans text-xs text-luxury-grey leading-relaxed">
              Subscribe to receive private invitations to new seasonal collection releases and designer consultations.
            </p>
            <form onSubmit={handleSubmit} className="relative flex border-b border-luxury-grey/40 pb-2 pt-2">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent text-luxury-ivory text-xs w-full focus:outline-none placeholder:text-luxury-grey/60 pr-8"
                required
              />
              <button
                type="submit"
                className="text-luxury-gold hover:text-luxury-ivory transition-colors focus:outline-none"
                aria-label="Subscribe to newsletter"
              >
                {subscribed ? <Check className="w-4 h-4 text-green-400" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
            {subscribed && (
              <p className="font-sans text-[10px] text-green-400 animate-fade-in">
                Thank you. You have been added to our studio registry.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="border-t border-luxury-charcoal-light pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="font-sans text-[10px] text-luxury-grey tracking-wider">
            © {new Date().getFullYear()} Bee Design Women&apos;s Fashion Studio. All Rights Reserved.
          </p>
          <div className="flex space-x-6 font-sans text-[10px] text-luxury-grey">
            <span className="hover:text-luxury-gold transition-colors cursor-pointer">Instagram</span>
            <span className="hover:text-luxury-gold transition-colors cursor-pointer">Pinterest</span>
            <span className="hover:text-luxury-gold transition-colors cursor-pointer">WhatsApp</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
