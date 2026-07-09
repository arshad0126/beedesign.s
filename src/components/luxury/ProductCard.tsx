'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-luxury-beige mb-4">
        {/* Hover image overlay zoom */}
        <div className="absolute inset-0 z-0">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
          />
        </div>
        
        {/* Subtle glass overlay card badge if new */}
        {product.isNewArrival && (
          <div className="absolute top-4 left-4 z-10 bg-luxury-ivory/80 backdrop-blur-md px-3 py-1 text-[10px] tracking-widest uppercase text-luxury-charcoal border border-luxury-grey-light">
            New Arrival
          </div>
        )}

        {/* Tailored button fade-in on desktop hover */}
        <div className="absolute inset-0 bg-luxury-charcoal/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-end justify-center pb-6">
          <span className="bg-luxury-ivory text-luxury-charcoal text-xs font-medium tracking-widest uppercase px-6 py-3 border border-luxury-grey-light shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
            Tailor to Order
          </span>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex flex-col space-y-1">
        <h4 className="font-serif text-lg text-luxury-charcoal group-hover:text-luxury-gold transition-colors duration-300">
          {product.name}
        </h4>
        <p className="font-sans text-xs text-luxury-grey tracking-wider uppercase">
          {product.category.replace('-', ' ')}
        </p>
        <p className="font-sans text-sm font-medium text-luxury-charcoal-light mt-1">
          ${product.price.toLocaleString()}
        </p>
      </div>
    </Link>
  );
};
