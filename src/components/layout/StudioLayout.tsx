'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface StudioLayoutProps {
  children: React.ReactNode;
}

export const StudioLayout: React.FC<StudioLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-luxury-ivory text-luxury-charcoal">
      <Navbar />
      
      {/* Route Transition Fade & Slide */}
      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex-grow pt-[84px]" // Height matching the navbar size
      >
        {children}
      </motion.main>
      
      <Footer />
    </div>
  );
};
