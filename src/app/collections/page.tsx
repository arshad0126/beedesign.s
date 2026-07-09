'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { StudioLayout } from '@/components/layout/StudioLayout';

const COLLECTIONS = [
  {
    slug: 'ready-to-wear',
    name: 'Ready To Wear',
    description: 'Clean-cut luxury silhouettes crafted in soft linen, cashmere, and structural silks for everyday elegance.',
    image: 'https://images.unsplash.com/photo-1549064482-6779ba3292fe?q=80&w=800',
    count: '3 pieces',
  },
  {
    slug: 'designer-wear',
    name: 'Designer Collection',
    description: 'Bespoke, hand-tailored statement pieces featuring architectural lines and rare, premium fabric blends.',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800',
    count: '2 pieces',
  },
  {
    slug: 'bridal',
    name: 'Bridal Studio',
    description: 'An elite made-to-measure bridal experience. Structured silk mikados, flowing tulle, and hand-embroidered pearls.',
    image: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=800',
    count: '1 piece',
  },
  {
    slug: 'mother-daughter',
    name: 'Mother & Daughter',
    description: 'Elegant matching ensembles in breathable hand-painted organza and lightweight cotton satins.',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=800',
    count: '1 piece',
  },
  {
    slug: 'festive-wear',
    name: 'Festive Wear',
    description: 'Traditional heritage pieces featuring complex hand-carved gold zardozi embroidery and heavy silk velvets.',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800',
    count: '1 piece',
  },
  {
    slug: 'party-wear',
    name: 'Party Wear & Evening',
    description: 'Sleek asymmetric shapes, cowl-back silk satins, and dramatic flowing silhouettes designed for evening elegance.',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800',
    count: '1 piece',
  },
  {
    slug: 'limited-edition',
    name: 'Limited Edition',
    description: 'A selection of rare designs produced in quantities of ten or fewer, highlighting extreme craft complexity.',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800',
    count: '1 piece',
  },
];

export default function Collections() {
  return (
    <StudioLayout>
      <section className="py-16 md:py-24 bg-luxury-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Page Header */}
          <div className="max-w-3xl mb-20">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-luxury-gold" />
              <span className="font-sans text-xs tracking-widest uppercase text-luxury-gold font-semibold">
                Curated Chapters
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl text-luxury-charcoal tracking-wide mb-6">
              The Collections
            </h1>
            <p className="font-sans text-base text-luxury-grey-dark leading-relaxed font-light">
              Explore the houses of Bee Design. Each capsule represents a distinct dedication to specific silhouettes, fabric weights, and craftsmanship techniques. Explore and choose a base design to begin personalization.
            </p>
          </div>

          {/* Collections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {COLLECTIONS.map((collection, idx) => (
              <motion.div
                key={collection.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="flex flex-col space-y-6 group"
              >
                <Link href={`/products?category=${collection.slug}`} className="relative aspect-[16/10] overflow-hidden bg-luxury-beige block">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-luxury-charcoal/5 group-hover:bg-luxury-charcoal/10 transition-colors duration-500" />
                </Link>
                
                <div className="flex justify-between items-baseline">
                  <h3 className="font-serif text-2xl md:text-3xl text-luxury-charcoal group-hover:text-luxury-gold transition-colors duration-300">
                    <Link href={`/products?category=${collection.slug}`}>{collection.name}</Link>
                  </h3>
                  <span className="font-sans text-xs text-luxury-grey tracking-wider uppercase">
                    {collection.count}
                  </span>
                </div>

                <p className="font-sans text-sm text-luxury-grey-dark leading-relaxed font-light">
                  {collection.description}
                </p>

                <div className="pt-2">
                  <Link
                    href={`/products?category=${collection.slug}`}
                    className="inline-flex items-center gap-2 font-sans text-xs font-semibold tracking-widest uppercase text-luxury-charcoal hover:text-luxury-gold border-b border-luxury-charcoal hover:border-luxury-gold pb-1 transition-colors duration-300"
                  >
                    <span>Enter Atelier</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </StudioLayout>
  );
}
